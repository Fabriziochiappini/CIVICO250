import { useQuery } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { ImageGallery } from "@/components/image-gallery";
import { useLanguage } from "@/contexts/LanguageContext";

interface Room {
  id: number;
  name: string;
  slug: string;
  shortDescription: string;
  shortDescriptionEn?: string;
  shortDescriptionDe?: string;
  shortDescriptionEs?: string;
  maxGuests: number;
  amenities: string[];
  images: string[];
}

export function RoomsGrid() {
  const { data: rooms, isLoading } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });
  const { t, language } = useLanguage();

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="overflow-hidden">
            <div className="w-full h-64 bg-muted animate-pulse"></div>
            <CardContent className="p-6">
              <div className="h-6 bg-muted rounded mb-2 animate-pulse"></div>
              <div className="h-4 bg-muted rounded mb-4 animate-pulse"></div>
              <div className="flex gap-2 mb-4">
                <div className="h-6 w-16 bg-muted rounded animate-pulse"></div>
                <div className="h-6 w-16 bg-muted rounded animate-pulse"></div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {rooms?.map((room) => (
        <Card key={room.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-200 group cursor-pointer h-full" onClick={() => window.location.href = `${language === 'de' ? '/zimmer' : language === 'es' ? '/habitaciones' : language === 'it' ? '/camere' : '/rooms'}/${room.slug}`}>
          <div className="overflow-hidden">
            <img 
              src={room.images[0]} 
              alt={language === 'de' ? `Zimmer ${room.name}` : 
                   language === 'es' ? `Habitación ${room.name}` :
                   language === 'it' ? `Camera ${room.name}` : 
                   `Room ${room.name}`}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-200 filter saturate-110 brightness-105"
            />
          </div>
          <CardContent className="p-6 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                {language === 'de' ? `Zimmer ${room.name}` : 
                 language === 'es' ? `Habitación ${room.name}` :
                 language === 'it' ? `Camera ${room.name}` : 
                 `Room ${room.name}`}
              </h3>
              <p className="text-muted-foreground mb-4">
                {language === 'de' && room.shortDescriptionDe ? room.shortDescriptionDe : 
                 language === 'en' && room.shortDescriptionEn ? room.shortDescriptionEn : 
                 language === 'es' && room.shortDescriptionEs ? room.shortDescriptionEs :
                 room.shortDescription}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {room.amenities.slice(0, 3).map((amenity, index) => (
                  <Badge key={index} variant="secondary">
                    {t(`rooms.amenitiesTranslations.${amenity}`) || amenity}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <span className="text-sm text-muted-foreground">
                {t('rooms.maxGuests').replace('{count}', room.maxGuests.toString())}
              </span>
              <div className="flex items-center text-primary text-sm font-medium">
                {t('rooms.viewDetails')} <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
