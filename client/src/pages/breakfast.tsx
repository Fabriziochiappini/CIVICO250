import breakfast1 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33.jpeg";
import breakfast2 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (2).jpeg";
import breakfast3 from "@assets/WhatsApp Image 2025-05-30 at 19.52.05.jpeg";
import breakfast4 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34.jpeg";
import breakfast5 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (1).jpeg";
import breakfast6 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33 (1).jpeg";
import breakfast7 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (3).jpeg";
import breakfast8 from "@assets/WhatsApp Image 2025-05-30 at 19.52.06.jpeg";
import breakfast9 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (4).jpeg";
import breakfast10 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33 (2).jpeg";
import breakfast11 from "@assets/WhatsApp Image 2025-05-30 at 19.52.35.jpeg";
import breakfast12 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (5).jpeg";

export default function Breakfast() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            La nostra fantastica colazione
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Inizia la giornata con una colazione ricca e genuina, preparata con amore 
            usando i migliori prodotti locali e ingredienti freschi selezionati.
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg p-8 shadow-sm mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Scopri la nostra colazione
            </h2>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <video 
                controls 
                className="w-full h-full object-cover"
                poster=""
              >
                <source src="/attached_assets/WhatsApp Video 2025-05-30 at 19.52.33.mp4" type="video/mp4" />
                Il tuo browser non supporta la riproduzione video.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Galleria fotografica della colazione
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Prima riga - 4 foto */}
            <div className="aspect-square">
              <img 
                src={breakfast1} 
                alt="Colazione B&B Civico 250" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast2} 
                alt="Prodotti freschi colazione" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast3} 
                alt="Buffet colazione" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast4} 
                alt="Tavolo colazione preparato" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>

            {/* Seconda riga - foto più grande + 2 normali */}
            <div className="md:col-span-2 lg:col-span-2 aspect-video">
              <img 
                src={breakfast5} 
                alt="Dolci freschi" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast6} 
                alt="Caffè e cornetti" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast7} 
                alt="Frutta fresca" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>

            {/* Terza riga - 4 foto normali */}
            <div className="aspect-square">
              <img 
                src={breakfast8} 
                alt="Marmellate fatte in casa" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast9} 
                alt="Pane e prodotti da forno" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast10} 
                alt="Succhi e bevande" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
            <div className="aspect-square">
              <img 
                src={breakfast11} 
                alt="Sala colazione" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>

            {/* Ultima foto centrata */}
            <div className="md:col-start-2 lg:col-start-2 lg:col-span-2 aspect-video">
              <img 
                src={breakfast12} 
                alt="Dettagli colazione" 
                className="w-full h-full object-cover rounded-lg shadow-sm hover:shadow-md transition-shadow"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Cosa offriamo
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Prodotti locali freschi</h3>
                    <p className="text-gray-600">Ingredienti selezionati dal territorio abruzzese ogni mattina</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Dolce e salato</h3>
                    <p className="text-gray-600">Ampia varietà per soddisfare tutti i gusti e le preferenze</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Preparazione artigianale</h3>
                    <p className="text-gray-600">Ogni elemento è preparato con cura e passione dalla nostra cucina</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Orari e informazioni
              </h2>
              <div className="bg-orange-50 rounded-lg p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">Orario colazione</h3>
                    <p className="text-gray-600">Dalle 7:30 alle 10:00</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Servizio</h3>
                    <p className="text-gray-600">Buffet self-service con assistenza del personale</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Diete speciali</h3>
                    <p className="text-gray-600">Opzioni vegetariane e per intolleranze alimentari disponibili su richiesta</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Prenotazione</h3>
                    <p className="text-gray-600">Inclusa nel soggiorno, non è necessaria prenotazione</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}