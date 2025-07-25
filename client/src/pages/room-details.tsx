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
import { useLanguage } from "@/contexts/LanguageContext";

interface Room {
  id: number;
  name: string;
  slug: string;
  description: string;
  descriptionEn?: string;
  descriptionDe?: string;
  descriptionEs?: string;
  shortDescription: string;
  shortDescriptionEn?: string;
  shortDescriptionDe?: string;
  shortDescriptionEs?: string;
  maxGuests: number;
  amenities: string[];
  images: string[];
  bookingUrl?: string;
  airbnbUrl?: string;
}

export default function RoomDetails() {
  const [, paramsIt] = useRoute("/camere/:slug");
  const [, paramsEn] = useRoute("/rooms/:slug");
  const [, paramsDe] = useRoute("/zimmer/:slug");
  const [, paramsEs] = useRoute("/habitaciones/:slug");
  const slug = paramsIt?.slug || paramsEn?.slug || paramsDe?.slug || paramsEs?.slug;
  const pricingMap = usePricingMap();
  const { t, language } = useLanguage();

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
          <h1 className="text-3xl font-bold text-foreground mb-4">{t('rooms.details.roomNotFound')}</h1>
          <Link href={language === 'de' ? "/zimmer" : language === 'es' ? "/habitaciones" : language === 'it' ? "/camere" : "/rooms"}>
            <Button>{t('rooms.details.backToRooms')}</Button>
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
        <Link href={language === 'de' ? "/zimmer" : language === 'es' ? "/habitaciones" : language === 'it' ? "/camere" : "/rooms"}>
          <Button variant="ghost" size="sm">
            <ArrowLeft size={16} className="mr-2" />
            {t('rooms.details.backToRooms')}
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
            <h1 className="text-4xl font-bold text-foreground mb-4">
              {language === 'de' ? `Zimmer ${room.name}` : 
               language === 'es' ? `Habitación ${room.name}` :
               language === 'it' ? `Camera ${room.name}` : 
               `Room ${room.name}`}
            </h1>
            <div className="flex items-center mb-6">
              <Users size={20} className="mr-2 text-muted-foreground" />
              <span className="text-muted-foreground">
                {t('rooms.maxGuests').replace('{count}', room.maxGuests.toString())}
              </span>
            </div>
            
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {language === 'de' && room.descriptionDe ? room.descriptionDe : 
               language === 'en' && room.descriptionEn ? room.descriptionEn : 
               language === 'es' && room.descriptionEs ? room.descriptionEs :
               room.description}
            </p>

            {/* Pricing */}
            {(highSeasonPrice || lowSeasonPrice) && (
              <Card className="mb-8">
                <CardHeader>
                  <CardTitle>{t('rooms.details.pricePerNight')}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4">
                    {highSeasonPrice && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">{t('rooms.details.highSeason')}</div>
                        <div className="text-2xl font-bold text-primary">{highSeasonPrice}</div>
                        <div className="text-xs text-muted-foreground">
                          {language === 'it' ? 'Giugno - Settembre' : 'June - September'}
                        </div>
                      </div>
                    )}
                    {lowSeasonPrice && (
                      <div>
                        <div className="text-sm text-muted-foreground mb-1">{t('rooms.details.lowSeason')}</div>
                        <div className="text-2xl font-bold text-secondary">{lowSeasonPrice}</div>
                        <div className="text-xs text-muted-foreground">
                          {language === 'it' ? 'Ottobre - Maggio' : 'October - May'}
                        </div>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Amenities */}
            <div className="mb-8">
              <h3 className="text-xl font-semibold mb-4">{t('rooms.details.comfortServices')}</h3>
              <div className="flex flex-wrap gap-2">
                {room.amenities.map((amenity, index) => (
                  <Badge key={index} variant="secondary">
                    {language === 'it' ? amenity : (t(`rooms.amenitiesTranslations.${amenity}`) || amenity)}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="space-y-4">
              <Link href={language === 'it' ? "/preventivo" : "/quote"}>
                <Button size="lg" className="w-full">
                  {t('rooms.details.requestQuote')}
                </Button>
              </Link>
              <Link href={language === 'it' ? "/contatti" : "/contact"}>
                <Button variant="outline" size="lg" className="w-full">
                  {t('rooms.details.contactForInfo')}
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Location & Services */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <Card>
            <CardHeader>
              <CardTitle>{t('rooms.details.nearbyServices')}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center">
                  <Plane size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">{t('rooms.details.airport')}</div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'it' ? '2 km - 5 minuti' : '2 km - 5 minutes'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <Train size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">{t('rooms.details.station')}</div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'it' ? '2 km - 5 minuti in auto' : '2 km - 5 minutes by car'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">{t('rooms.details.beach')}</div>
                    <div className="text-sm text-muted-foreground">
                      {language === 'it' ? '5 minuti in auto' : '5 minutes by car'}
                    </div>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin size={20} className="mr-3 text-primary" />
                  <div>
                    <div className="font-medium">{t('rooms.details.freeShuttle')}</div>
                    <div className="text-sm text-muted-foreground">{t('rooms.details.shuttleDescription')}</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('rooms.details.additionalServices')}</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.shuttleService')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.breakfastIncluded')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.laundryService')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.roomCleaning')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.bikeRental')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.touristInfo')}
                </li>
                <li className="flex items-center">
                  <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                  {t('rooms.details.luggageStorage')}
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
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('rooms.details.bookThisRoom')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('rooms.details.choosePreferredWay')}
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
