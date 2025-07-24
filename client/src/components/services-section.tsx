import { Wifi, Coffee, Car, Umbrella } from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";

const iconMap = {
  wifi: Wifi,
  coffee: Coffee,
  "shuttle-van": Car,
  "umbrella-beach": Umbrella,
};

export function ServicesSection() {
  const { t } = useLanguage();
  
  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">{t('services.title')}</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            {t('services.subtitle') || (t('language') === 'it' ? 'Tutto ciò di cui hai bisogno per un soggiorno perfetto nel cuore di Pescara' : 'Everything you need for a perfect stay in the heart of Pescara')}
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div key={index} className="text-center group">
                <div className="bg-accent/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-all duration-200">
                  <Icon size={32} className="text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
