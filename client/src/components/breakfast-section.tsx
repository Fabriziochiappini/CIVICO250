export function BreakfastSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            La nostra fantastica colazione
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Inizia la giornata con una colazione ricca e genuina, preparata con prodotti locali 
            e ingredienti freschi selezionati per offrirti un'esperienza culinaria autentica.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Prodotti locali e freschi
              </h3>
              <p className="text-gray-600">
                Ogni mattina selezioniamo i migliori prodotti del territorio abruzzese 
                per garantirti una colazione ricca di sapori autentici.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Dolce e salato
              </h3>
              <p className="text-gray-600">
                Dalla tradizione italiana al buffet internazionale: cornetti freschi, 
                marmellate fatte in casa, formaggi locali e molto altro.
              </p>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Servita con amore
              </h3>
              <p className="text-gray-600">
                Ogni colazione è preparata con cura e attenzione per iniziare 
                al meglio la tua giornata a Pescara.
              </p>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="aspect-square bg-black rounded-lg overflow-hidden">
              <video 
                controls 
                className="w-full h-full object-cover"
                poster=""
              >
                <source src="/attached_assets/WhatsApp Video 2025-05-30 at 19.52.33.mp4" type="video/mp4" />
                Il tuo browser non supporta la riproduzione video.
              </video>
            </div>
            <div className="text-center mt-4">
              <a 
                href="/colazione" 
                className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                Scopri di più sulla colazione
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}