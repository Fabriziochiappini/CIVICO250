import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { CONTACT_INFO } from "@/lib/constants";

export function Navbar() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const isActive = (path: string) => location === path;

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/camere", label: "Camere" },
    { path: "/colazione", label: "Colazione" },
    { path: "/prezzi", label: "Prezzi" },
    { path: "/chi-siamo", label: "Chi Siamo" },
    { path: "/contatti", label: "Contatti" },
  ];

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto container-padding">
        <div className="flex justify-between items-center h-16">
          <Link href="/">
            <div className="flex items-center cursor-pointer">
              <h1 className="text-2xl font-bold text-primary">{CONTACT_INFO.name}</h1>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link key={item.path} href={item.path}>
                <span className={`transition-colors duration-200 cursor-pointer ${
                  isActive(item.path) 
                    ? "text-primary font-medium" 
                    : "text-foreground hover:text-primary"
                }`}>
                  {item.label}
                </span>
              </Link>
            ))}
            <Link href="/preventivo">
              <Button>Preventivo</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-2">
              {navItems.map((item) => (
                <Link key={item.path} href={item.path}>
                  <span 
                    className={`block py-2 transition-colors cursor-pointer ${
                      isActive(item.path) 
                        ? "text-primary font-medium" 
                        : "text-foreground hover:text-primary"
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </span>
                </Link>
              ))}
              <Link href="/preventivo">
                <Button 
                  className="w-full mt-2" 
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Richiedi Preventivo
                </Button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
