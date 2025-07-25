import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const flagEmojis = {
  it: '🇮🇹',
  en: '🇬🇧',
  de: '🇩🇪',
  es: '🇪🇸'
};

const languageNames = {
  it: 'Italiano',
  en: 'English',
  de: 'Deutsch',
  es: 'Español'
};

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    if (language === 'it') {
      setLanguage('en');
    } else if (language === 'en') {
      setLanguage('de');
    } else if (language === 'de') {
      setLanguage('es');
    } else {
      setLanguage('it');
    }
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      title={`Switch language`}
    >
      <span className="text-lg">{flagEmojis[language]}</span>
      <span className="text-sm font-medium hidden sm:inline">
        {languageNames[language]}
      </span>
    </Button>
  );
}