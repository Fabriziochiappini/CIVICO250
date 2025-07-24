import { HeroSection } from "@/components/hero-section";
import { IntroSection } from "@/components/intro-section";
import { ServicesSection } from "@/components/services-section";
import { RoomsGrid } from "@/components/rooms-grid";
import { BreakfastSection } from "@/components/breakfast-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { BannerDisplay } from "@/components/banner-display";
import { BookingButtons } from "@/components/booking-buttons";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Award, Heart } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const { data: showReviewsSetting } = useQuery({
    queryKey: ["/api/settings/show_reviews_section"],
  });
  const { t, language } = useLanguage();

  const showReviews = showReviewsSetting?.value === 'true';

  return (
    <div>
      <HeroSection />
      <IntroSection />
      
      {/* Rooms Preview Section */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">{t('rooms.title')}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('rooms.subtitle')}
            </p>
          </div>
          
          <RoomsGrid />
          
          <div className="text-center mt-12">
            <Link href={language === 'it' ? "/camere" : "/rooms"}>
              <Button size="lg">{language === 'it' ? 'Vedi tutte le camere' : 'View all rooms'}</Button>
            </Link>
          </div>
        </div>
      </section>

      <BreakfastSection />
      
      {/* Banner metà sito */}
      <BannerDisplay position="mid-site" />
      
      {showReviews && <TestimonialsSection />}

      {/* About Preview Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">
                {t('aboutPreview.title')}
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                {language === 'de' 
                  ? 'Unser familiengeführtes B&B entstand aus Catias Leidenschaft für Gastfreundschaft. In einem privaten Gebäude in der Via Tiburtina Valeria gelegen, bieten wir eine authentische Erfahrung mit bis ins Detail gepflegten Zimmern.'
                  : language === 'it' 
                  ? 'Il nostro B&B a gestione familiare nasce dalla passione per l\'ospitalità di Catia. Situato in una palazzina privata in Via Tiburtina Valeria, offriamo un\'esperienza autentica con camere curate nei minimi particolari.'
                  : 'Our family-run B&B was born from Catia\'s passion for hospitality. Located in a private building on Via Tiburtina Valeria, we offer an authentic experience with rooms carefully designed in every detail.'
                }
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                {language === 'de'
                  ? 'Ultramoderne und leicht erreichbare Struktur mit 4 Zimmern mit privatem Bad, Flachbildfernseher mit Netflix und kostenlosem WLAN. Buffetfrühstück auch auf der Terrasse verfügbar.'
                  : language === 'it'
                  ? 'Struttura ultra moderna e facilmente raggiungibile, con 4 camere con bagno privato, TV a schermo piatto con Netflix e WiFi gratuito. Colazione a buffet servibile anche in terrazza.'
                  : 'Ultra-modern and easily accessible structure, with 4 rooms with private bathroom, flat screen TV with Netflix and free WiFi. Buffet breakfast also available on the terrace.'
                }
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">9.6</div>
                  <div className="text-sm text-muted-foreground">
                    {t('aboutPreview.rating')}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">123</div>
                  <div className="text-sm text-muted-foreground">
                    {t('aboutPreview.reviews')}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={20} />
                  <span className="text-sm font-medium">{t('aboutPreview.scoreLabel')}</span>
                </div>
                <div className="flex items-center">
                  <Heart className="text-red-500 mr-2" size={20} />
                  <span className="text-sm font-medium">{t('aboutPreview.familyManaged')}</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1504113888839-1c8eb50233d3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Colazione italiana" 
                className="rounded-xl shadow-lg w-full"
              />
              <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-lg">
                <h4 className="font-semibold mb-2">{t('aboutPreview.breakfastQuality')}</h4>
                <p className="text-sm opacity-90">{t('aboutPreview.breakfastTypes')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">{t('location.title')}</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              {t('location.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="/attached_assets/pescara-panorama.jpeg" 
                alt={language === 'de' ? "Pescara Panorama" : language === 'it' ? "Panorama di Pescara" : "Pescara panorama"} 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{t('location.strategic')}</h3>
              <p className="text-lg text-muted-foreground mb-6">
                {t('location.description')}
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span>{t('location.distances.airport')}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span>{t('location.distances.center')}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span>{t('location.distances.sea')}</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span>{t('location.distances.station')}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner footer */}
      <BannerDisplay position="footer" />
    </div>
  );
}
