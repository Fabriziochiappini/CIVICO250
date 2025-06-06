import { useQuery } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Link } from "wouter";
import { ArrowLeft, Users, MapPin, Train, Plane, Car } from "lucide-react";
import { usePricingMap } from "@/hooks/use-pricing";
import { ImageGallery } from "@/components/image-gallery";
import { BookingButtons } from "@/components/booking-buttons";

interface Room {
  id: number;
  name: string;
  slug: string;
  description: string;
  maxGuests: number;
  amenities: string[];
  images: string[];
  bookingUrl?: string;
  airbnbUrl?: string;
}

export default function RoomDetails() {
  const [, params] = useRoute("/camere/:slug");
  const slug = params?.slug;
  const pricingMap = usePricingMap();

  const { data: room, isLoading, error } = useQuery<Room>({
    queryKey: [`/api/rooms/${slug}`],
    enabled: !!slug,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto container-padding py-20">
          <div className="animate-pulse">
            <div className="h-8 bg-muted rounded mb-8 w-64"></div>
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div className="h-96 bg-muted rounded"></div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded"></div>
                <div className="h-24 bg-muted rounded"></div>
                <div className="h-40 bg-muted rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error || !room) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">Camera non trovata</h1>
          <Link href="/camere">
            <Button>Torna alle camere</Button>
          </Link>
        </div>
      </div>
    );
  }

  const highSeasonPrice = pricingMap[`${room.slug}-high`];
  const lowSeasonPrice = pricingMap[`${room.slug}-low`];

  return (
    <div className="min-h-screen bg-background">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto container-padding py-8">
        <Link href="/camere">
          <Button variant="ghost" size="sm">
            <ArrowLeft size={16} className="mr-2" />
            Torna alle camere
          </Button>
        </Link>
      </div>

      {/* Room Details */}
      <div className="max-w-7xl mx-auto container-padding pb-20">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Images Gallery */}
          <div>
            <ImageGallery images={room.images} />
          </div>

          {/* Room Info */}
          <div>
            <h1 className="text-4xl font-bold text-foreground mb-4">Camera {room.name}</h1>
            <div className="flex items-center mb-6">
              <Users size={20} className="mr-2 text-muted-foreground" />
              <span className="text-muted-foreground">Fino a {room.maxGuests} ospiti</span>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {room.description}
            </p>

            {/* Pricing */}
            {(highSeasonPrice || lowSeasonPrice) && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>Prezzi per notte</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {highSeasonPrice && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Alta Stagione</div>
                        <div className="text-2xl font-bold text-primary">€{highSeasonPrice}</div>
                        <div className="text-xs text-muted-foreground">Giugno - Settembre</div>
                      </div>
                    )}
                    {lowSeasonPrice && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">Bassa Stagione</div>
                        <div className="text-2xl font-bold text-secondary">€{lowSeasonPrice}</div>
                        <div className="text-xs text-muted-foreground">Ottobre - Maggio</div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Amenities */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">Comfort & Servizi</h3>
              <div className="flex flex-wrap gap-2">
                {room.amenities.map((amenity, index) => (
                  <Badge key={index} variant="secondary">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <Link href="/preventivo">
                <Button size="lg" className="w-full">
                  Richiedi Preventivo per questa Camera
                </Button>
              </Link>
              <Link href="/contatti">
                <Button variant="outline" size="lg" className="w-full">
                  Contattaci per Informazioni
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Location & Services */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <Card>
            <CardHeader>
              <CardTitle>Servizi nelle Vicinanze</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Plane size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">Aeroporto</div>
                    <div className="text-sm text-muted-foreground">2 km - 5 minuti</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Train size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">Stazione e centro città</div>
                    <div className="text-sm text-muted-foreground">2 km - 5 minuti in auto</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">Spiaggia</div>
                    <div className="text-sm text-muted-foreground">5 minuti in auto</div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">Navetta gratuita</div>
                    <div className="text-sm text-muted-foreground">aeroporto/terminal bus/stazione</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Servizi Aggiuntivi</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Navetta aeroportuale su richiesta
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Colazione italiana inclusa
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Servizio lavanderia
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Noleggio biciclette
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Informazioni turistiche
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  Deposito bagagli
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Booking Section */}
      <div className="section-padding bg-muted">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Prenota questa camera</h2>
            <p className="text-xl text-muted-foreground">
              Scegli il modo che preferisci per prenotare
            </p>
          </div>
          
          <div className="bg-white p-8 rounded-lg shadow-lg">
            <BookingButtons room={room} className="justify-center" variant="stacked" />
          </div>
        </div>
      </div>
    </div>
  );
}
