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

export default function Home() {
  const { data: showReviewsSetting } = useQuery({
    queryKey: ["/api/settings/show_reviews_section"],
  });

  const showReviews = showReviewsSetting?.value === 'true';

  return (
    <div>
      <HeroSection />
      <IntroSection />
      
      {/* Rooms Preview Section */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">Le nostre camere</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Quattro camere uniche, ognuna con il proprio carattere e comfort moderni
            </p>
          </div>
          
          <RoomsGrid />
          
          <div className="text-center mt-12 space-y-6">
            <Link href="/camere">
              <Button size="lg">Vedi tutte le camere</Button>
            </Link>
            
            {/* Pulsanti di prenotazione */}
            <div className="pt-8 border-t">
              <h3 className="text-xl font-semibold mb-4">Prenota ora il tuo soggiorno</h3>
              <BookingButtons className="justify-center" />
            </div>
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
              <h2 className="text-4xl font-bold text-foreground mb-6">Perché scegliere Civico 250</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Il nostro B&B a gestione familiare nasce dalla passione per l'ospitalità di Catia. 
                Situato in una palazzina privata in Via Tiburtina Valeria, offriamo un'esperienza autentica 
                con camere curate nei minimi particolari.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Struttura ultra moderna e facilmente raggiungibile, con 4 camere con bagno privato, 
                TV a schermo piatto con Netflix e WiFi gratuito. Colazione a buffet servibile anche in terrazza.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">9.6</div>
                  <div className="text-sm text-muted-foreground">Valutazione Eccezionale</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">123</div>
                  <div className="text-sm text-muted-foreground">Recensioni positive</div>
                </div>
              </div>
              <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={20} />
                  <span className="text-sm font-medium">Punteggio 9.6/10</span>
                </div>
                <div className="flex items-center">
                  <Heart className="text-red-500 mr-2" size={20} />
                  <span className="text-sm font-medium">Gestione Familiare</span>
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
                <h4 className="font-semibold mb-2">Colazione di qualità</h4>
                <p className="text-sm opacity-90">Italiana, senza glutine, a buffet</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-foreground mb-4">La nostra posizione</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Nel cuore di Pescara, vicino alle principali attrazioni e al bellissimo mare Adriatico
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="https://images.unsplash.com/photo-1564594985645-4427056e22e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Ponte del Mare - Pescara" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Posizione Strategica</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Civico 250 si trova in Via Tiburtina Valeria, in una posizione comoda per raggiungere 
                sia il centro città che l'aeroporto. Nelle immediate vicinanze troverai farmacia, 
                autonoleggio, noleggio bici e monopattini, tabaccheria, estetista e bar.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Stazione San Marco:</strong> 750 metri</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Spiaggia di Pescara:</strong> 3,3 km</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Aeroporto:</strong> 3,5 km</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Casa D'Annunzio:</strong> 1,9 km</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Centro città:</strong> 2 km</span>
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
