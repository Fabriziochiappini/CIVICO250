import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ChevronDown } from "lucide-react";
import heroImage from "@assets/WhatsApp Image 2025-05-30 at 19.12.05.jpeg";

export function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Camera B&B Pescara" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      
      <div className="relative z-10 text-center text-white px-4 max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Benvenuti al nostro B&B
        </h1>
        <p className="text-xl md:text-2xl mb-8 font-light">
          Nel cuore di Pescara, a due passi dal mare Adriatico
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/camere">
            <Button size="lg" className="text-lg">
              Scopri le nostre camere
            </Button>
          </Link>
          <Link href="/preventivo">
            <Button variant="outline" size="lg" className="text-lg border-white text-white hover:bg-white hover:text-foreground">
              Richiedi preventivo
            </Button>
          </Link>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
        <ChevronDown size={32} />
      </div>
    </section>
  );
}
