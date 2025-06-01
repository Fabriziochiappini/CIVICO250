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
            <div className="aspect-square bg-gradient-to-br from-orange-100 to-yellow-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4">🥐</div>
                <p className="text-gray-600 italic">
                  Le foto della colazione<br />
                  saranno aggiunte presto
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}