import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

const FlagIcon = ({ country, className = "" }: { country: string; className?: string }) => {
  const flagComponents: Record<string, JSX.Element> = {
    it: (
      <div className={`w-6 h-4 rounded-sm border border-gray-300 flex ${className}`}>
        <div className="w-1/3 bg-green-600"></div>
        <div className="w-1/3 bg-white"></div>
        <div className="w-1/3 bg-red-600"></div>
      </div>
    ),
    en: (
      <div className={`w-6 h-4 rounded-sm border border-gray-300 bg-blue-700 relative ${className}`}>
        <div className="absolute inset-0 bg-blue-700">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-full h-px bg-white"></div>
          </div>
          <div className="absolute inset-0 flex justify-center items-center">
            <div className="w-px h-full bg-white"></div>
          </div>
          <div className="absolute top-0 left-0 w-full h-1/2 flex items-end justify-end">
            <div className="w-1/2 h-px bg-red-600"></div>
          </div>
          <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-red-600"></div>
        </div>
      </div>
    ),
    de: (
      <div className={`w-6 h-4 rounded-sm border border-gray-300 ${className}`}>
        <div className="w-full h-1/3 bg-black"></div>
        <div className="w-full h-1/3 bg-red-600"></div>
        <div className="w-full h-1/3 bg-yellow-400"></div>
      </div>
    ),
    es: (
      <div className={`w-6 h-4 rounded-sm border border-gray-300 ${className}`}>
        <div className="w-full h-1/4 bg-red-600"></div>
        <div className="w-full h-1/2 bg-yellow-400"></div>
        <div className="w-full h-1/4 bg-red-600"></div>
      </div>
    )
  };

  return flagComponents[country] || flagComponents.it;
};

const languages = [
  { code: 'it', name: 'Italiano' },
  { code: 'en', name: 'English' },
  { code: 'de', name: 'Deutsch' },
  { code: 'es', name: 'Español' }
];

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  
  const currentLanguage = languages.find(lang => lang.code === language) || languages[0];

  return (
    <div className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        title="Seleziona lingua / Select language"
      >
        <FlagIcon country={currentLanguage.code} />
        <span className="text-sm font-medium hidden sm:inline">
          {currentLanguage.name}
        </span>
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </Button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-lg z-50 min-w-[150px]">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setLanguage(lang.code as 'it' | 'en' | 'de' | 'es');
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors first:rounded-t-lg last:rounded-b-lg ${
                language === lang.code ? 'bg-primary/10 text-primary font-medium' : 'text-gray-700 dark:text-gray-300'
              }`}
            >
              <FlagIcon country={lang.code} />
              <span className="text-sm">{lang.name}</span>
            </button>
          ))}
        </div>
      )}

      {isOpen && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  );
}