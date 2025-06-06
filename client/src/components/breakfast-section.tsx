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
                Prodotti di qualità
              </h3>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Dolce e salato
              </h3>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Frutta fresca e secca
              </h3>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="aspect-square rounded-lg overflow-hidden">
              <img 
                src={breakfastImage}
                alt="Colazione B&B Civico 250"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center mt-4">
              <div className="text-sm text-gray-600 mb-3">
                Orario: 07:30 - 09:00
              </div>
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