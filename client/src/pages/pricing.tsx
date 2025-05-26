import { PricingCards } from "@/components/pricing-cards";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";

export default function Pricing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Prezzi e Tariffe</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Tariffe competitive per ogni stagione dell'anno
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <PricingCards />
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              * I prezzi includono colazione italiana e WiFi gratuito
            </p>
            <Link href="/preventivo">
              <Button size="lg">
                Richiedi Preventivo Personalizzato
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Cosa Include il Prezzo</h2>
            <p className="text-xl text-muted-foreground">
              Tutti i nostri prezzi includono servizi di qualità
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">Colazione Italiana</h3>
              </div>
              <p className="text-muted-foreground">
                Ricca colazione con prodotti freschi e locali, servita ogni mattina dalle 7:30 alle 10:00
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">WiFi Veloce</h3>
              </div>
              <p className="text-muted-foreground">
                Connessione internet gratuita ad alta velocità in tutte le aree comuni e nelle camere
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">Aria Condizionata</h3>
              </div>
              <p className="text-muted-foreground">
                Climatizzazione regolabile in ogni camera per il massimo comfort
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">Pulizia Giornaliera</h3>
              </div>
              <p className="text-muted-foreground">
                Servizio di pulizia quotidiano e cambio biancheria su richiesta
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">Accoglienza 24h</h3>
              </div>
              <p className="text-muted-foreground">
                Reception disponibile per qualsiasi necessità durante il vostro soggiorno
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">Informazioni Turistiche</h3>
              </div>
              <p className="text-muted-foreground">
                Consigli personalizzati su attrazioni, ristoranti e attività nella zona
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Servizi Aggiuntivi</h2>
            <p className="text-xl text-muted-foreground">
              Servizi extra disponibili su richiesta
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">🚐 Navetta Aeroportuale</h3>
              <p className="text-muted-foreground mb-4">
                Servizio transfer da/per l'aeroporto di Pescara
              </p>
              <div className="text-lg font-semibold text-primary">€15 a tratta</div>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">🚲 Noleggio Biciclette</h3>
              <p className="text-muted-foreground mb-4">
                Biciclette per esplorare la città e il lungomare
              </p>
              <div className="text-lg font-semibold text-primary">€10 al giorno</div>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">🧺 Pranzo al Sacco</h3>
              <p className="text-muted-foreground mb-4">
                Pranzo preparato per le vostre escursioni
              </p>
              <div className="text-lg font-semibold text-primary">€12 a persona</div>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">🧳 Deposito Bagagli</h3>
              <p className="text-muted-foreground mb-4">
                Custodia bagagli prima del check-in o dopo il check-out
              </p>
              <div className="text-lg font-semibold text-primary">Gratuito</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
