import { HeroSection } from "@/components/hero-section";
import { IntroSection } from "@/components/intro-section";
import { ServicesSection } from "@/components/services-section";
import { RoomsGrid } from "@/components/rooms-grid";
import { BreakfastSection } from "@/components/breakfast-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Award, Heart } from "lucide-react";

export default function Home() {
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
          
          <div className="text-center mt-12">
            <Link href="/camere">
              <Button size="lg">Vedi tutte le camere</Button>
            </Link>
          </div>
        </div>
      </section>

      <BreakfastSection />
      
      <TestimonialsSection />

      {/* About Preview Section */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-foreground mb-6">Perché scegliere Civico 250</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Il nostro Bed & Breakfast nasce dalla passione per l'ospitalità e dall'amore per la nostra bellissima Pescara. 
                Situato in una posizione strategica in Via Adriatica, offriamo ai nostri ospiti l'opportunità di vivere 
                un'esperienza autentica nel cuore dell'Abruzzo.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                La nostra struttura è stata completamente rinnovata nel 2022, combinando il comfort moderno con 
                l'accoglienza tradizionale italiana.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">15+</div>
                  <div className="text-sm text-muted-foreground">Anni di esperienza</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2">500+</div>
                  <div className="text-sm text-muted-foreground">Ospiti soddisfatti</div>
                </div>
              </div>
              <div className="flex items-center space-x-4 mt-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={20} />
                  <span className="text-sm font-medium">Certificato di Eccellenza</span>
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
                <p className="text-sm opacity-90">Prodotti freschi e locali ogni mattina</p>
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
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
                alt="Costa di Pescara" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-4">Scopri Pescara</h3>
              <p className="text-lg text-muted-foreground mb-6">
                Pescara è una vivace città costiera che offre il perfetto equilibrio tra relax marino 
                e vita urbana. Le nostre spiagge sabbiose si estendono per chilometri lungo la costa adriatica, 
                mentre il centro città pulsa di vita con ristoranti, negozi e attrazioni culturali.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Centro città:</strong> 10 minuti a piedi</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Spiaggia:</strong> 5 minuti a piedi</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Aeroporto:</strong> 15 minuti in auto</span>
                </div>
                <div className="flex items-center">
                  <span className="font-semibold text-primary mr-3">•</span>
                  <span><strong>Stazione:</strong> 8 minuti a piedi</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
