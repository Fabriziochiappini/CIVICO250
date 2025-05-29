import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Cookie, Settings, X } from "lucide-react";

interface CookiePreferences {
  necessary: boolean;
  analytics: boolean;
  marketing: boolean;
}

export function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      setShowBanner(true);
    }
  }, []);

  const handleAcceptAll = () => {
    const allPreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    setPreferences(allPreferences);
    saveCookiePreferences(allPreferences);
    setShowBanner(false);
  };

  const handleAcceptSelected = () => {
    saveCookiePreferences(preferences);
    setShowBanner(false);
  };

  const handleRejectAll = () => {
    const minimalPreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    setPreferences(minimalPreferences);
    saveCookiePreferences(minimalPreferences);
    setShowBanner(false);
  };

  const saveCookiePreferences = (prefs: CookiePreferences) => {
    localStorage.setItem("cookie-consent", JSON.stringify({
      preferences: prefs,
      timestamp: new Date().toISOString(),
    }));
    
    // Qui potresti aggiungere logica per abilitare/disabilitare script di tracciamento
    if (prefs.analytics) {
      // Abilita Google Analytics, ecc.
      console.log("Analytics cookies enabled");
    }
    if (prefs.marketing) {
      // Abilita cookie di marketing
      console.log("Marketing cookies enabled");
    }
  };

  if (!showBanner) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-4">
      <Card className="w-full max-w-2xl bg-white shadow-2xl">
        <div className="p-6">
          <div className="flex items-start gap-4 mb-4">
            <Cookie className="h-6 w-6 text-blue-600 mt-1 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-lg font-semibold mb-2">
                Utilizziamo i cookie per migliorare la tua esperienza
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                Utilizziamo cookie tecnici necessari per il funzionamento del sito e cookie di terze parti per analisi e marketing. 
                Puoi scegliere quali accettare o rifiutare tutti i cookie non necessari.
              </p>
            </div>
          </div>

          {showSettings && (
            <div className="mb-6">
              <Separator className="mb-4" />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="necessary" className="font-medium">
                      Cookie necessari
                    </Label>
                    <p className="text-xs text-gray-500">
                      Essenziali per il funzionamento del sito
                    </p>
                  </div>
                  <Switch
                    id="necessary"
                    checked={preferences.necessary}
                    disabled
                    className="data-[state=checked]:bg-green-600"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="analytics" className="font-medium">
                      Cookie di analisi
                    </Label>
                    <p className="text-xs text-gray-500">
                      Ci aiutano a capire come viene utilizzato il sito
                    </p>
                  </div>
                  <Switch
                    id="analytics"
                    checked={preferences.analytics}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, analytics: checked })
                    }
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label htmlFor="marketing" className="font-medium">
                      Cookie di marketing
                    </Label>
                    <p className="text-xs text-gray-500">
                      Per mostrare pubblicità personalizzate
                    </p>
                  </div>
                  <Switch
                    id="marketing"
                    checked={preferences.marketing}
                    onCheckedChange={(checked) =>
                      setPreferences({ ...preferences, marketing: checked })
                    }
                  />
                </div>
              </div>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={handleAcceptAll}
              className="flex-1 bg-blue-600 hover:bg-blue-700"
            >
              Accetta tutti
            </Button>
            
            {showSettings ? (
              <Button
                onClick={handleAcceptSelected}
                variant="outline"
                className="flex-1"
              >
                Salva preferenze
              </Button>
            ) : (
              <Button
                onClick={() => setShowSettings(true)}
                variant="outline"
                className="flex-1"
              >
                <Settings className="h-4 w-4 mr-2" />
                Personalizza
              </Button>
            )}
            
            <Button
              onClick={handleRejectAll}
              variant="ghost"
              className="flex-1 text-gray-600"
            >
              Rifiuta tutto
            </Button>
          </div>

          <p className="text-xs text-gray-500 mt-4 text-center">
            Consulta la nostra{" "}
            <a href="/privacy" className="underline hover:text-gray-700">
              Privacy Policy
            </a>{" "}
            per maggiori informazioni sul trattamento dei dati.
          </p>
        </div>
      </Card>
    </div>
  );
}