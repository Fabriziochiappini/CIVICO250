import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { ADDITIONAL_SERVICES } from "@/lib/constants";

const quoteSchema = z.object({
  firstName: z.string().min(1, "Nome richiesto"),
  lastName: z.string().min(1, "Cognome richiesto"),
  email: z.string().email("Email non valida"),
  phone: z.string().optional(),
  checkIn: z.string().min(1, "Data di arrivo richiesta"),
  checkOut: z.string().min(1, "Data di partenza richiesta"),
  guests: z.number().min(1, "Numero ospiti richiesto").max(4),
  preferredRoom: z.string().optional(),
  specialRequests: z.string().optional(),
  additionalServices: z.array(z.string()).default([]),
});

type QuoteFormData = z.infer<typeof quoteSchema>;

interface Room {
  id: number;
  name: string;
  slug: string;
}

export default function Quote() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const { toast } = useToast();

  const { data: rooms } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const { register, handleSubmit, formState: { errors }, setValue, watch } = useForm<QuoteFormData>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      additionalServices: [],
    },
  });

  const createQuoteMutation = useMutation({
    mutationFn: async (data: QuoteFormData) => {
      const payload = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone || null,
        checkIn: new Date(data.checkIn).toISOString(),
        checkOut: new Date(data.checkOut).toISOString(),
        guests: data.guests,
        preferredRoom: data.preferredRoom === "none" ? null : data.preferredRoom,
        specialRequests: data.specialRequests || null,
        additionalServices: selectedServices,
      };
      const response = await apiRequest("POST", "/api/quotes", payload);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Richiesta inviata!",
        description: "Ti contatteremo presto con un preventivo personalizzato.",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Si è verificato un errore nell'invio della richiesta.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: QuoteFormData) => {
    createQuoteMutation.mutate(data);
  };

  const handleServiceChange = (serviceId: string, checked: boolean) => {
    const newServices = checked
      ? [...selectedServices, serviceId]
      : selectedServices.filter(id => id !== serviceId);
    
    setSelectedServices(newServices);
    setValue("additionalServices", newServices);
  };

  const checkInDate = watch("checkIn");
  const checkOutDate = watch("checkOut");

  // Calculate minimum checkout date (day after checkin)
  const minCheckoutDate = checkInDate 
    ? new Date(new Date(checkInDate).getTime() + 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    : "";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Richiedi Preventivo</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Compila il form per ricevere un preventivo personalizzato per il tuo soggiorno
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding">
          <Card>
            <CardHeader>
              <CardTitle>Informazioni per il Preventivo</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">Nome *</Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      placeholder="Il tuo nome"
                      className={errors.firstName ? "border-destructive" : ""}
                    />
                    {errors.firstName && (
                      <p className="text-sm text-destructive mt-1">{errors.firstName.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="lastName">Cognome *</Label>
                    <Input
                      id="lastName"
                      {...register("lastName")}
                      placeholder="Il tuo cognome"
                      className={errors.lastName ? "border-destructive" : ""}
                    />
                    {errors.lastName && (
                      <p className="text-sm text-destructive mt-1">{errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder="la-tua-email@esempio.com"
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">Telefono</Label>
                    <Input
                      id="phone"
                      type="tel"
                      {...register("phone")}
                      placeholder="+39 123 456 7890"
                    />
                  </div>
                </div>

                {/* Stay Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <Label htmlFor="checkIn">Data Arrivo *</Label>
                    <Input
                      id="checkIn"
                      type="date"
                      {...register("checkIn")}
                      min={new Date().toISOString().split('T')[0]}
                      className={errors.checkIn ? "border-destructive" : ""}
                    />
                    {errors.checkIn && (
                      <p className="text-sm text-destructive mt-1">{errors.checkIn.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="checkOut">Data Partenza *</Label>
                    <Input
                      id="checkOut"
                      type="date"
                      {...register("checkOut")}
                      min={minCheckoutDate}
                      className={errors.checkOut ? "border-destructive" : ""}
                    />
                    {errors.checkOut && (
                      <p className="text-sm text-destructive mt-1">{errors.checkOut.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="guests">Numero Ospiti *</Label>
                    <Select onValueChange={(value) => setValue("guests", parseInt(value))}>
                      <SelectTrigger className={errors.guests ? "border-destructive" : ""}>
                        <SelectValue placeholder="Seleziona" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 persona</SelectItem>
                        <SelectItem value="2">2 persone</SelectItem>
                        <SelectItem value="3">3 persone</SelectItem>
                        <SelectItem value="4">4 persone</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.guests && (
                      <p className="text-sm text-destructive mt-1">{errors.guests.message}</p>
                    )}
                  </div>
                </div>

                {/* Room Preference */}
                <div>
                  <Label htmlFor="preferredRoom">Preferenza Camera</Label>
                  <Select onValueChange={(value) => setValue("preferredRoom", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Nessuna preferenza" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Nessuna preferenza</SelectItem>
                      {rooms?.map((room) => (
                        <SelectItem key={room.id} value={room.slug}>
                          Camera {room.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Services */}
                <div>
                  <Label className="text-base font-medium mb-4 block">Servizi Aggiuntivi</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {ADDITIONAL_SERVICES.map((service) => (
                      <div key={service.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={service.id}
                          checked={selectedServices.includes(service.id)}
                          onCheckedChange={(checked) => 
                            handleServiceChange(service.id, checked as boolean)
                          }
                        />
                        <Label htmlFor={service.id} className="text-sm">
                          {service.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <Label htmlFor="specialRequests">Richieste Speciali</Label>
                  <Textarea
                    id="specialRequests"
                    {...register("specialRequests")}
                    rows={4}
                    placeholder="Eventuali richieste particolari o informazioni aggiuntive..."
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={createQuoteMutation.isPending}
                  >
                    {createQuoteMutation.isPending ? "Invio in corso..." : "Invia Richiesta Preventivo"}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Hai bisogno di aiuto?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Se hai domande o preferisci parlare direttamente con noi, non esitare a contattarci.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" asChild>
                  <a href="tel:+393257845965">📞 Chiama ora</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:info@casaadriatica.it">✉️ Invia email</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
