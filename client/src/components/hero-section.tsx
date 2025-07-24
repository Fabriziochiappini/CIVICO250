import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@assets/WhatsApp Image 2025-05-30 at 19.12.05.jpeg";

export function HeroSection() {
  const { t, language } = useLanguage();
  
  return (
    <>
      {/* Hero Image Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt={language === 'it' ? "Camera B&B Pescara" : "B&B Room Pescara"} 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 flex items-center justify-center h-full text-center text-white px-4 max-w-4xl mx-auto">
          <div>
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              {t('hero.title')}
            </h1>
            <p className="text-xl md:text-2xl font-light">
              {t('hero.subtitle')}
            </p>
          </div>
        </div>
        
        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto text-center px-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={language === 'it' ? "/camere" : "/rooms"}>
              <Button size="lg" className="text-lg">
                {t('hero.viewRooms')}
              </Button>
            </Link>
            <Link href={language === 'it' ? "/preventivo" : "/quote"}>
              <Button variant="outline" size="lg" className="text-lg">
                {t('hero.bookNow')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
