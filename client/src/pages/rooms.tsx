import { RoomsGrid } from "@/components/rooms-grid";

export default function Rooms() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Le Nostre Camere</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Quattro camere uniche, ognuna progettata con cura per offrire comfort e stile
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
            <h2 className="text-3xl font-bold text-foreground mb-4">Incluso in tutte le camere</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🛏️</span>
              </div>
              <h3 className="font-semibold mb-2">Biancheria di qualità</h3>
              <p className="text-sm text-muted-foreground">Lenzuola e asciugamani premium</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📺</span>
              </div>
              <h3 className="font-semibold mb-2">TV con streaming</h3>
              <p className="text-sm text-muted-foreground">Servizi streaming inclusi</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">❄️</span>
              </div>
              <h3 className="font-semibold mb-2">Aria condizionata</h3>
              <p className="text-sm text-muted-foreground">Controllo climatico individuale</p>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📶</span>
              </div>
              <h3 className="font-semibold mb-2">WiFi gratuito</h3>
              <p className="text-sm text-muted-foreground">Connessione veloce in tutta la struttura</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
