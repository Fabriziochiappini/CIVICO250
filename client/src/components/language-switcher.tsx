import React from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const flagEmojis = {
  it: '🇮🇹',
  en: '🇬🇧'
};

const languageNames = {
  it: 'Italiano',
  en: 'English'
};

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'it' ? 'en' : 'it');
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
      title={`Switch to ${language === 'it' ? 'English' : 'Italian'}`}
    >
      <span className="text-lg">{flagEmojis[language]}</span>
      <span className="text-sm font-medium hidden sm:inline">
        {languageNames[language]}
      </span>
    </Button>
  );
}