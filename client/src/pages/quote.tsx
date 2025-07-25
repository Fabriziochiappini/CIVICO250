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
import { useLanguage } from "@/contexts/LanguageContext";

const createQuoteSchema = (t: any) => z.object({
  firstName: z.string().min(1, t('quote.form.validation.firstName')),
  lastName: z.string().min(1, t('quote.form.validation.lastName')),
  email: z.string().email(t('quote.form.validation.email')),
  phone: z.string().optional(),
  checkIn: z.string().min(1, t('quote.form.validation.checkIn')),
  checkOut: z.string().min(1, t('quote.form.validation.checkOut')),
  guests: z.number().min(1, t('quote.form.validation.guests')).max(4),
  preferredRoom: z.string().optional(),
  specialRequests: z.string().optional(),
  additionalServices: z.array(z.string()).default([]),
});

type QuoteFormData = z.infer<ReturnType<typeof createQuoteSchema>>;

interface Room {
  id: number;
  name: string;
  slug: string;
}

export default function Quote() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const { toast } = useToast();
  const { t, language } = useLanguage();

  const { data: rooms } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const quoteSchema = createQuoteSchema(t);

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
        checkIn: data.checkIn,
        checkOut: data.checkOut,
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
        title: t('quote.form.success'),
        description: t('quote.form.successDescription'),
      });
    },
    onError: () => {
      toast({
        title: t('quote.form.error'),
        description: t('quote.form.errorDescription'),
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
            <h1 className="text-5xl font-bold mb-6">{t('quote.title')}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t('quote.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Quote Form */}
      <section className="section-padding">
        <div className="max-w-4xl mx-auto container-padding">
          <Card>
            <CardHeader>
              <CardTitle>{t('quote.form.personalInfo')}</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Personal Information */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="firstName">{t('quote.form.firstName')} *</Label>
                    <Input
                      id="firstName"
                      {...register("firstName")}
                      placeholder={t('quote.form.firstNamePlaceholder')}
                      className={errors.firstName ? "border-destructive" : ""}
                    />
                    {errors.firstName && (
                      <p className="text-sm text-destructive mt-1">{errors.firstName.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="lastName">{t('quote.form.lastName')} *</Label>
                    <Input
                      id="lastName"
                      {...register("lastName")}
                      placeholder={t('quote.form.lastNamePlaceholder')}
                      className={errors.lastName ? "border-destructive" : ""}
                    />
                    {errors.lastName && (
                      <p className="text-sm text-destructive mt-1">{errors.lastName.message}</p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">{t('quote.form.email')} *</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email")}
                      placeholder={language === 'de' ? "ihre-email@beispiel.com" : language === 'en' ? "your-email@example.com" : language === 'es' ? "tu-email@ejemplo.com" : "la-tua-email@esempio.com"}
                      className={errors.email ? "border-destructive" : ""}
                    />
                    {errors.email && (
                      <p className="text-sm text-destructive mt-1">{errors.email.message}</p>
                    )}
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t('quote.form.phone')}</Label>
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
                    <Label htmlFor="checkIn">{t('quote.form.checkIn')} *</Label>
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
                    <Label htmlFor="checkOut">{t('quote.form.checkOut')} *</Label>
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
                    <Label htmlFor="guests">{t('quote.form.guests')} *</Label>
                    <Select onValueChange={(value) => setValue("guests", parseInt(value))}>
                      <SelectTrigger className={errors.guests ? "border-destructive" : ""}>
                        <SelectValue placeholder={language === 'de' ? "Auswählen" : language === 'en' ? "Select" : language === 'es' ? "Seleccionar" : "Seleziona"} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">{language === 'de' ? "1 Person" : language === 'en' ? "1 person" : language === 'es' ? "1 persona" : "1 persona"}</SelectItem>
                        <SelectItem value="2">{language === 'de' ? "2 Personen" : language === 'en' ? "2 people" : language === 'es' ? "2 personas" : "2 persone"}</SelectItem>
                        <SelectItem value="3">{language === 'de' ? "3 Personen" : language === 'en' ? "3 people" : language === 'es' ? "3 personas" : "3 persone"}</SelectItem>
                        <SelectItem value="4">{language === 'de' ? "4 Personen" : language === 'en' ? "4 people" : language === 'es' ? "4 personas" : "4 persone"}</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.guests && (
                      <p className="text-sm text-destructive mt-1">{errors.guests.message}</p>
                    )}
                  </div>
                </div>

                {/* Room Preference */}
                <div>
                  <Label htmlFor="preferredRoom">{t('quote.form.preferredRoom')}</Label>
                  <Select onValueChange={(value) => setValue("preferredRoom", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder={language === 'de' ? "Keine Präferenz" : language === 'en' ? "No preference" : language === 'es' ? "Sin preferencia" : "Nessuna preferenza"} />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">{language === 'de' ? "Keine Präferenz" : language === 'en' ? "No preference" : language === 'es' ? "Sin preferencia" : "Nessuna preferenza"}</SelectItem>
                      {rooms?.map((room) => (
                        <SelectItem key={room.id} value={room.slug}>
                          {language === 'de' ? "Zimmer" : language === 'en' ? "Room" : language === 'es' ? "Habitación" : "Camera"} {room.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Additional Services */}
                <div>
                  <Label className="text-base font-medium mb-4 block">{t('quote.form.additionalServices')}</Label>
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
                          {language === 'de' 
                            ? t(`quote.form.services.${service.id}`)
                            : language === 'en'
                            ? (service.id === 'navetta' ? 'Free Airport Shuttle' : 
                               service.id === 'check-in-personalizzato' ? 'Personalized Check-in' :
                               service.id === 'culla' ? 'Free Baby Crib (Rooms 1, 2, 3)' :
                               service.id === 'taxi' ? 'Taxi (always available)' : service.label)
                            : language === 'es'
                            ? (service.id === 'navetta' ? 'Shuttle Aeropuerto Gratuito' :
                               service.id === 'check-in-personalizzato' ? 'Check-in Personalizado' :
                               service.id === 'culla' ? 'Cuna Gratuita (Habitaciones 1, 2, 3)' :
                               service.id === 'taxi' ? 'Taxi (siempre disponible)' : service.label)
                            : service.label}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Special Requests */}
                <div>
                  <Label htmlFor="specialRequests">{t('quote.form.specialRequests')}</Label>
                  <Textarea
                    id="specialRequests"
                    {...register("specialRequests")}
                    rows={4}
                    placeholder={language === 'de' ? "Besondere Wünsche oder zusätzliche Informationen..." : language === 'en' ? "Special requests or additional information..." : language === 'es' ? "Peticiones especiales o información adicional..." : "Eventuali richieste particolari o informazioni aggiuntive..."}
                  />
                </div>

                {/* Submit Button */}
                <div className="text-center">
                  <Button 
                    type="submit" 
                    size="lg" 
                    disabled={createQuoteMutation.isPending}
                  >
                    {createQuoteMutation.isPending 
                      ? (language === 'de' ? "Wird gesendet..." : language === 'en' ? "Sending..." : language === 'es' ? "Enviando..." : "Invio in corso...") 
                      : t('quote.form.submit')}
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>{language === 'de' ? "Benötigen Sie Hilfe?" : language === 'en' ? "Need help?" : language === 'es' ? "¿Necesitas ayuda?" : "Hai bisogno di aiuto?"}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                {language === 'de' 
                  ? "Wenn Sie Fragen haben oder lieber direkt mit uns sprechen möchten, zögern Sie nicht, uns zu kontaktieren."
                  : language === 'en' 
                  ? "If you have questions or prefer to speak directly with us, don't hesitate to contact us."
                  : language === 'es'
                  ? "Si tienes preguntas o prefieres hablar directamente con nosotros, no dudes en contactarnos."
                  : "Se hai domande o preferisci parlare direttamente con noi, non esitare a contattarci."}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button variant="outline" asChild>
                  <a href="tel:3716614341">📞 {language === 'de' ? "Jetzt anrufen" : language === 'en' ? "Call now" : language === 'es' ? "Llamar ahora" : "Chiama ora"}</a>
                </Button>
                <Button variant="outline" asChild>
                  <a href="mailto:Info@bbcivico250pescara.it">✉️ {language === 'de' ? "E-Mail senden" : language === 'en' ? "Send email" : language === 'es' ? "Enviar email" : "Invia email"}</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
