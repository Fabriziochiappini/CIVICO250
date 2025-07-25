import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { usePricingMap } from "@/hooks/use-pricing";
import { useLanguage } from "@/contexts/LanguageContext";

export function PricingCards() {
  const pricingMap = usePricingMap();
  const { t, language } = useLanguage();

  const formatPrice = (roomSlug: string, season: string) => {
    const price = pricingMap[`${roomSlug}-${season}`];
    const suffix = language === 'de' ? '/Nacht' : 
                   language === 'es' ? '/noche' :
                   language === 'it' ? '/notte' : '/night';
    return price ? `${price}${suffix}` : `€--${suffix}`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {/* Alta Stagione */}
      <Card className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-2 rounded-bl-xl font-semibold">
          {t('pricing.popular')}
        </div>
        <CardHeader>
          <CardTitle className="text-2xl">{t('pricing.highSeason')}</CardTitle>
          <p className="text-lg opacity-90">{t('pricing.highSeasonPeriod')}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Uno' : 
                     language === 'es' ? 'Habitación Uno' :
                     language === 'it' ? 'Camera Uno' : 'Room One'}</span>
              <span className="font-bold">{formatPrice("uno", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Due' : 
                     language === 'es' ? 'Habitación Due' :
                     language === 'it' ? 'Camera Due' : 'Room Two'}</span>
              <span className="font-bold">{formatPrice("due", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Tre' : 
                     language === 'es' ? 'Habitación Tre' :
                     language === 'it' ? 'Camera Tre' : 'Room Three'}</span>
              <span className="font-bold">{formatPrice("tre", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Quattro' : 
                     language === 'es' ? 'Habitación Quattro' :
                     language === 'it' ? 'Camera Quattro' : 'Room Four'}</span>
              <span className="font-bold">{formatPrice("quattro", "high")}</span>
            </div>
          </div>
          
          <ul className="space-y-2 text-sm opacity-90">
            <li className="flex items-center">
              <Check size={16} className="mr-2" />
              {t('pricing.breakfast')}
            </li>
            <li className="flex items-center">
              <Check size={16} className="mr-2" />
              {t('pricing.wifi')}
            </li>
            <li className="flex items-center">
              <Check size={16} className="mr-2" />
              {t('pricing.cleaning')}
            </li>
          </ul>
        </CardContent>
      </Card>
      
      {/* Bassa Stagione */}
      <Card className="bg-muted border-2 border-border">
        <CardHeader>
          <CardTitle className="text-2xl text-foreground">{t('pricing.lowSeason')}</CardTitle>
          <p className="text-lg text-muted-foreground">{t('pricing.lowSeasonPeriod')}</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Uno' : 
                     language === 'es' ? 'Habitación Uno' :
                     language === 'it' ? 'Camera Uno' : 'Room One'}</span>
              <span className="font-bold text-primary">{formatPrice("uno", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Due' : 
                     language === 'es' ? 'Habitación Due' :
                     language === 'it' ? 'Camera Due' : 'Room Two'}</span>
              <span className="font-bold text-primary">{formatPrice("due", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Tre' : 
                     language === 'es' ? 'Habitación Tre' :
                     language === 'it' ? 'Camera Tre' : 'Room Three'}</span>
              <span className="font-bold text-primary">{formatPrice("tre", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>{language === 'de' ? 'Zimmer Quattro' : 
                     language === 'es' ? 'Habitación Quattro' :
                     language === 'it' ? 'Camera Quattro' : 'Room Four'}</span>
              <span className="font-bold text-primary">{formatPrice("quattro", "low")}</span>
            </div>
          </div>
          
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center">
              <Check size={16} className="mr-2 text-primary" />
              {t('pricing.breakfast')}
            </li>
            <li className="flex items-center">
              <Check size={16} className="mr-2 text-primary" />
              {t('pricing.wifi')}
            </li>
            <li className="flex items-center">
              <Check size={16} className="mr-2 text-primary" />
              {t('pricing.cleaning')}
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
