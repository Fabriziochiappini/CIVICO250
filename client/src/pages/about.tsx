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
              <h2 className="text-3xl font-bold text-foreground mb-6">Civico 250 - La Nostra Storia</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Il nostro B&B a conduzione familiare nasce dalla passione di Catia per l'ospitalità e dall'amore per Pescara. 
                Situato in una palazzina privata in Via Tiburtina Valeria 250, il nostro B&B è stato ideato e curato nei minimi particolari.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                Struttura ultra moderna e facilmente raggiungibile, con 4 camere spaziose e pulite, tutte con bagno privato, 
                TV a schermo piatto con servizio streaming Netflix incluso e connessione WiFi gratuita. La colazione può essere servita anche in terrazza.
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                La nostra posizione strategica ci permette di essere vicini all'aeroporto, alle principali stazioni ferroviarie 
                e all'ospedale civile. Nelle immediate vicinanze si trovano farmacia, autonoleggio, noleggio bici e monopattini.
              </p>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-8">
                <p className="text-lg text-gray-700">
                  <strong>Servizio Taxi:</strong> Per i vostri spostamenti, taxi sempre disponibili al numero{" "}
                  <a href="tel:08535155" className="text-orange-600 hover:text-orange-800 font-bold underline">
                    08535155
                  </a>
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={24} />
                  <span className="font-medium">Punteggio 9.6/10</span>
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
                <Award className="text-primary" size={32} />
              </div>
              <div className="text-3xl font-bold text-primary mb-2">9.6</div>
              <div className="text-sm text-muted-foreground">Valutazione media</div>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="text-secondary" size={32} />
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">123</div>
              <div className="text-sm text-muted-foreground">Recensioni</div>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-accent" size={32} />
              </div>
              <div className="text-3xl font-bold text-accent mb-2">4</div>
              <div className="text-sm text-muted-foreground">Camere con bagno privato</div>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Clock className="text-red-500" size={32} />
              </div>
              <div className="text-3xl font-bold text-red-500 mb-2">750m</div>
              <div className="text-sm text-muted-foreground">Dalla stazione</div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-muted rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">I Nostri Valori</h3>
            <div className="grid md:grid-cols-2 gap-8">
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
              

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
