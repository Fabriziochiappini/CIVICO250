import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { usePricingMap } from "@/hooks/use-pricing";

const inclusions = [
  "Colazione inclusa",
  "WiFi gratuito",
  "Aria condizionata",
];

export function PricingCards() {
  const pricingMap = usePricingMap();

  const formatPrice = (roomSlug: string, season: string) => {
    const price = pricingMap[`${roomSlug}-${season}`];
    return price ? `€${price}/notte` : "€--/notte";
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
      {/* Alta Stagione */}
      <Card className="bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute top-0 right-0 bg-accent text-accent-foreground px-4 py-2 rounded-bl-xl font-semibold">
          Popolare
        </div>
        <CardHeader>
          <CardTitle className="text-2xl">Alta Stagione</CardTitle>
          <p className="text-lg opacity-90">Giugno - Settembre</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span>Camera Maria</span>
              <span className="font-bold">{formatPrice("maria", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Noemi</span>
              <span className="font-bold">{formatPrice("noemi", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Elisa</span>
              <span className="font-bold">{formatPrice("elisa", "high")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Monika</span>
              <span className="font-bold">{formatPrice("monika", "high")}</span>
            </div>
          </div>
          
          <ul className="space-y-2 text-sm opacity-90">
            {inclusions.map((item, index) => (
              <li key={index} className="flex items-center">
                <Check size={16} className="mr-2" />
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
      
      {/* Bassa Stagione */}
      <Card className="bg-muted border-2 border-border">
        <CardHeader>
          <CardTitle className="text-2xl text-foreground">Bassa Stagione</CardTitle>
          <p className="text-lg text-muted-foreground">Ottobre - Maggio</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between items-center">
              <span>Camera Maria</span>
              <span className="font-bold text-primary">{formatPrice("maria", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Noemi</span>
              <span className="font-bold text-primary">{formatPrice("noemi", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Elisa</span>
              <span className="font-bold text-primary">{formatPrice("elisa", "low")}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Camera Monika</span>
              <span className="font-bold text-primary">{formatPrice("monika", "low")}</span>
            </div>
          </div>
          
          <ul className="space-y-2 text-sm text-muted-foreground">
            {inclusions.map((item, index) => (
              <li key={index} className="flex items-center">
                <Check size={16} className="mr-2 text-primary" />
                {item}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
