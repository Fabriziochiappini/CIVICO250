import breakfastImage from "@assets/WhatsApp Image 2025-05-30 at 19.52.05.jpeg";
import { useLanguage } from "@/contexts/LanguageContext";

export function BreakfastSection() {
  const { t, language } = useLanguage();
  
  return (
    <section className="py-16 bg-gradient-to-br from-orange-50 to-yellow-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            {t('breakfast.title')}
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            {t('breakfast.description')}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('breakfast.features.local')}
              </h3>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('breakfast.features.variety')}
              </h3>
            </div>
            
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {t('breakfast.features.fresh')}
              </h3>
            </div>
          </div>
          
          <div className="bg-white rounded-lg p-8 shadow-sm">
            <div className="aspect-square rounded-lg overflow-hidden">
              <img 
                src={breakfastImage}
                alt={language === 'it' ? "Colazione B&B Civico 250" : "Breakfast B&B Civico 250"}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="text-center mt-4">
              <div className="text-sm text-gray-600 mb-3">
                {language === 'it' ? 'Orario: 07:30 - 09:00' : 'Hours: 07:30 - 09:00'}
              </div>
              <a 
                href={language === 'it' ? "/colazione" : "/breakfast"} 
                className="inline-flex items-center px-6 py-3 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
              >
                {language === 'it' ? 'Scopri di più sulla colazione' : 'Learn more about breakfast'}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}