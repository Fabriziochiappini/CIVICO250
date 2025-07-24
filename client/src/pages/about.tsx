import { Award, Heart, Users, Clock } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function About() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">{t('about.title')}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t('about.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h2 className="text-3xl font-bold text-foreground mb-6">{t('about.story.title')}</h2>
              <p className="text-lg text-muted-foreground mb-6">
                {t('about.story.paragraph1')}
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                {t('about.story.paragraph2')}
              </p>
              <p className="text-lg text-muted-foreground mb-6">
                {t('about.story.paragraph3')}
              </p>
              
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-4 mb-8">
                <p className="text-lg text-gray-700">
                  <strong>{t('about.taxiService.label')}</strong> {t('about.taxiService.description')}{" "}
                  <a href="tel:08535155" className="text-orange-600 hover:text-orange-800 font-bold underline">
                    08535155
                  </a>
                </p>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <Award className="text-secondary mr-2" size={24} />
                  <span className="font-medium">{t('about.achievements.rating')}</span>
                </div>
                <div className="flex items-center">
                  <Heart className="text-red-500 mr-2" size={24} />
                  <span className="font-medium">{t('about.achievements.familyManaged')}</span>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/attached_assets/20180418111932883.jpg" 
                alt={t('about.imageAlts.bridgeOfTheSea')}
                className="rounded-lg shadow-lg"
              />
              <img 
                src="/attached_assets/porto_pescara.jpg" 
                alt={t('about.imageAlts.pescaraPort')}
                className="rounded-lg shadow-lg"
              />
              <img 
                src="/attached_assets/nave di cascella.jpg" 
                alt={t('about.imageAlts.cascellasShip')}
                className="rounded-lg shadow-lg"
              />
              <img 
                src="/attached_assets/Arrosticini-abruzzesi-14082024-buttalapasta.it_.jpg" 
                alt={t('about.imageAlts.abruzzeseArrosticini')}
                className="rounded-lg shadow-lg"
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
              <div className="text-sm text-muted-foreground">{t('about.statistics.averageRating')}</div>
            </div>
            
            <div className="text-center">
              <div className="bg-secondary/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Users className="text-secondary" size={32} />
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">123</div>
              <div className="text-sm text-muted-foreground">{t('about.statistics.reviews')}</div>
            </div>
            
            <div className="text-center">
              <div className="bg-accent/20 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Heart className="text-accent" size={32} />
              </div>
              <div className="text-3xl font-bold text-accent mb-2">4</div>
              <div className="text-sm text-muted-foreground">{t('about.statistics.roomsWithBathroom')}</div>
            </div>
            
            <div className="text-center">
              <div className="bg-primary/10 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <Clock className="text-red-500" size={32} />
              </div>
              <div className="text-3xl font-bold text-red-500 mb-2">750m</div>
              <div className="text-sm text-muted-foreground">{t('about.statistics.fromStation')}</div>
            </div>
          </div>

          {/* Values */}
          <div className="bg-muted rounded-xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">{t('about.values.title')}</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-4">{t('about.values.authenticHospitality.title')}</h4>
                <p className="text-muted-foreground">
                  {t('about.values.authenticHospitality.description')}
                </p>
              </div>
              
              <div className="text-center">
                <h4 className="text-xl font-semibold mb-4">{t('about.values.qualityAndComfort.title')}</h4>
                <p className="text-muted-foreground">
                  {t('about.values.qualityAndComfort.description')}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
