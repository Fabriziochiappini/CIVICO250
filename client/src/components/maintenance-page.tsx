export function MaintenancePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white flex items-center justify-center">
      <div className="max-w-2xl mx-auto p-8 text-center">
        <div className="w-20 h-20 bg-red-600 rounded-full mx-auto mb-8 flex items-center justify-center text-2xl font-bold">
          250
        </div>
        
        <h1 className="text-4xl font-bold mb-6 text-red-400">
          🔧 Sito in Manutenzione
        </h1>
        
        <p className="text-xl mb-6 opacity-90">
          Il nostro sito è temporaneamente offline per aggiornamenti e miglioramenti.
        </p>
        
        <p className="text-lg mb-8 opacity-80">
          Ci scusiamo per l'inconveniente e torneremo presto online!
        </p>
        
        <div className="bg-white bg-opacity-10 backdrop-blur-md rounded-2xl p-6 border border-white border-opacity-20">
          <h3 className="text-xl font-semibold mb-4 text-yellow-400">
            📞 Contattaci direttamente
          </h3>
          <div className="space-y-2">
            <p className="font-semibold">B&B Civico 250</p>
            <p className="opacity-90">Via Tiburtina Valeria, 65128 Pescara</p>
            <p>
              Tel: <a href="tel:3257845965" className="text-blue-400 hover:text-blue-300 underline">
                325 784 5965
              </a>
            </p>
          </div>
        </div>
        
        <div className="mt-8 text-sm opacity-60">
          Gestito da Catia - La tua casa lontano da casa
        </div>
      </div>
    </div>
  );
}