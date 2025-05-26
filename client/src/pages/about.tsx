import { Award, Heart, Users, Clock } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Chi Siamo</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              La storia della nostra famiglia e la passione per l'ospitalità italiana
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">La Nostra Storia</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Casa Adriatica nasce dalla passione di una famiglia per l'ospitalità e dall'amore per la nostra bella Pescara. 
                Situato in Via Adriatica 24, il nostro B&B rappresenta il perfetto equilibrio tra tradizione italiana e comfort moderno.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Ogni camera è stata progettata con cura per offrire un'esperienza unica, combinando design elegante 
                e atmosfera familiare. La nostra posizione privilegiata vi permetterà di godere sia della vivacità 
                del centro città che della tranquillità del mare.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Dal 2009 accogliamo ospiti da tutto il mondo, offrendo loro non solo un posto dove dormire, 
                ma una casa lontano da casa, dove ogni dettaglio è pensato per il vostro benessere.
              </p>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={24} />
                  <span className="font-medium">Certificato di Eccellenza</span>
                </div>
                <div className="flex items-center">
                  <Heart className="text-red-500 mr-2" size={24} />
                  <span className="font-medium">Gestione Familiare</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1552832230-c0197dd311b5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Lungomare di Pescara" 
                className="rounded-lg shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Colazione italiana" 
                className="rounded-lg shadow-lg"
              />
              <img 
                src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Reception accogliente" 
                className="rounded-lg shadow-lg col-span-2"
              />
            </div>
          </div>

          {/* Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="text-primary" size={32} />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">2500+</div>
              <div className="text-sm text-muted-foreground">Ospiti accolti</div>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Clock className="text-secondary" size={32} />
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">15</div>
              <div className="text-sm text-muted-foreground">Anni di esperienza</div>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Award className="text-accent" size={32} />
              </div>
              <div className="text-3xl font-bold text-accent mb-2">98%</div>
              <div className="text-sm text-muted-foreground">Soddisfazione clienti</div>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-red-500" size={32} />
              </div>
              <div className="text-3xl font-bold text-red-500 mb-2">4</div>
              <div className="text-sm text-muted-foreground">Camere uniche</div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-muted rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">I Nostri Valori</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-4">Ospitalità Autentica</h4>
                <p className="text-muted-foreground">
                  Crediamo che ogni ospite sia parte della nostra famiglia. Vi accogliamo con calore e dedizione, 
                  condividendo con voi la bellezza della nostra terra.
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-4">Qualità e Comfort</h4>
                <p className="text-muted-foreground">
                  Manteniamo gli standard più elevati in ogni dettaglio, dall'arredamento alla pulizia, 
                  per garantirvi un soggiorno indimenticabile.
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-4">Tradizione Locale</h4>
                <p className="text-muted-foreground">
                  Promuoviamo la cultura abruzzese attraverso la nostra cucina, i nostri consigli e 
                  l'amore per il territorio che chiamiamo casa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
