import { RoomsGrid } from "@/components/rooms-grid";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Rooms() {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">{t('rooms.title')}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t('rooms.heroSubtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Rooms Grid */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <RoomsGrid />
        </div>
      </section>

      {/* Services Info */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('rooms.includedServices.title')}</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛏️</span>
              </div>
              <h3 className="font-semibold mb-2">{t('rooms.includedServices.qualityLinens.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('rooms.includedServices.qualityLinens.description')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📺</span>
              </div>
              <h3 className="font-semibold mb-2">{t('rooms.includedServices.streaming.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('rooms.includedServices.streaming.description')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❄️</span>
              </div>
              <h3 className="font-semibold mb-2">{t('rooms.includedServices.airConditioning.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('rooms.includedServices.airConditioning.description')}</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📶</span>
              </div>
              <h3 className="font-semibold mb-2">{t('rooms.includedServices.wifi.title')}</h3>
              <p className="text-sm text-muted-foreground">{t('rooms.includedServices.wifi.description')}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
