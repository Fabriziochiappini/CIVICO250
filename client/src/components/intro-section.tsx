import { useLanguage } from "@/contexts/LanguageContext";

export function IntroSection() {
  const { t } = useLanguage();
  
  return (
    <section className="py-16 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          {t('intro.title')}
        </h2>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          {t('intro.description')}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">📍</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('intro.features.location.title')}</h3>
            <p className="text-gray-600">{t('intro.features.location.description')}</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🛏️</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('intro.features.comfort.title')}</h3>
            <p className="text-gray-600">{t('intro.features.comfort.description')}</p>
          </div>
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-white text-2xl">🥐</span>
            </div>
            <h3 className="text-xl font-semibold mb-2">{t('intro.features.breakfast.title')}</h3>
            <p className="text-gray-600">{t('intro.features.breakfast.description')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}