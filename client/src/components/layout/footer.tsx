import { Link } from "wouter";
import { MapPin, Phone, Mail, Facebook, Instagram } from "lucide-react";
import { CONTACT_INFO, BUSINESS_HOURS } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto container-padding section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{CONTACT_INFO.name}</h3>
            <p className="text-gray-300 mb-4">
              Il vostro rifugio accogliente sul mare di Pescara, dove comfort e tradizione si incontrano.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-background transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-300 hover:text-background transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Collegamenti Rapidi</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-gray-300 hover:text-background transition-colors">Home</a>
                </Link>
              </li>
              <li>
                <Link href="/camere">
                  <a className="text-gray-300 hover:text-background transition-colors">Camere</a>
                </Link>
              </li>
              <li>
                <Link href="/chi-siamo">
                  <a className="text-gray-300 hover:text-background transition-colors">Chi Siamo</a>
                </Link>
              </li>
              <li>
                <Link href="/prezzi">
                  <a className="text-gray-300 hover:text-background transition-colors">Prezzi</a>
                </Link>
              </li>
              <li>
                <Link href="/preventivo">
                  <a className="text-gray-300 hover:text-background transition-colors">Preventivo</a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contatti</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center">
                <MapPin size={16} className="mr-2" />
                <span>
                  {CONTACT_INFO.address}, {CONTACT_INFO.city}
                </span>
              </div>
              <div className="flex items-center">
                <Phone size={16} className="mr-2" />
                <span>{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center">
                <Mail size={16} className="mr-2" />
                <span>{CONTACT_INFO.email}</span>
              </div>
            </div>
            <div className="mt-4">
              <h5 className="font-medium mb-2">Orari Reception</h5>
              <p className="text-gray-300 text-sm">{BUSINESS_HOURS.reception}</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-600 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 {CONTACT_INFO.name}. Tutti i diritti riservati.</p>
          <div className="mt-2">
            <Link href="/admin">
              <a className="text-xs hover:text-background transition-colors">Admin</a>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
