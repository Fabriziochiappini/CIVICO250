import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Eye, EyeOff, Code, Image, Monitor, Smartphone } from "lucide-react";

export default function SuperAdmin() {
  const [superAdminKey, setSuperAdminKey] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showKey, setShowKey] = useState(false);
  const { toast } = useToast();

  const { data: settings, isLoading } = useQuery({
    queryKey: ["/api/super-admin/settings"],
    enabled: isAuthenticated,
  });

  const updateSettingsMutation = useMutation({
    mutationFn: async (newSettings: any) => {
      return apiRequest("PUT", "/api/super-admin/settings", {
        ...newSettings,
        superAdminKey,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/super-admin/settings"] });
      toast({
        title: "Successo",
        description: "Impostazioni aggiornate con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante l'aggiornamento delle impostazioni",
        variant: "destructive",
      });
    },
  });

  const handleAuthentication = async () => {
    if (superAdminKey !== "SUPER_ADMIN_2024_CIVICO250") {
      toast({
        title: "Errore di accesso",
        description: "Chiave Super Admin non valida",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch("/api/super-admin/settings");
      if (response.ok) {
        setIsAuthenticated(true);
        toast({
          title: "Accesso autorizzato",
          description: "Benvenuto nel pannello Super Admin",
        });
      }
    } catch (error) {
      toast({
        title: "Errore di accesso",
        description: "Errore di connessione",
        variant: "destructive",
      });
    }
  };

  const handleUpdateSettings = (field: string, value: any) => {
    updateSettingsMutation.mutate({
      ...(settings || {}),
      [field]: value,
    });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="mx-auto mb-4 w-16 h-16 bg-red-600 rounded-full flex items-center justify-center">
              <Shield className="w-8 h-8 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-red-600">
              Super Admin Panel
            </CardTitle>
            <p className="text-muted-foreground">
              Accesso riservato - Solo Fabrizio
            </p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="superAdminKey">Chiave Super Admin</Label>
              <div className="relative">
                <Input
                  id="superAdminKey"
                  type={showKey ? "text" : "password"}
                  value={superAdminKey}
                  onChange={(e) => setSuperAdminKey(e.target.value)}
                  placeholder="Inserisci la chiave segreta..."
                  className="pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0"
                  onClick={() => setShowKey(!showKey)}
                >
                  {showKey ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            <Button 
              onClick={handleAuthentication}
              className="w-full bg-red-600 hover:bg-red-700"
              disabled={!superAdminKey}
            >
              Accedi al Pannello
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-lg">Caricamento pannello Super Admin...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="container mx-auto p-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">Super Admin Panel</h1>
              <p className="text-slate-300">Controllo totale del sito - Civico 250</p>
            </div>
          </div>
          <Button 
            onClick={() => setIsAuthenticated(false)}
            variant="outline"
            className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white"
          >
            Logout
          </Button>
        </div>

        <Tabs defaultValue="general" className="space-y-6">
          <TabsList className="bg-slate-800 border-slate-700">
            <TabsTrigger value="general" className="data-[state=active]:bg-red-600">
              Controllo Generale
            </TabsTrigger>
            <TabsTrigger value="tracking" className="data-[state=active]:bg-red-600">
              <Code className="w-4 h-4 mr-2" />
              Tracking
            </TabsTrigger>
            <TabsTrigger value="banners" className="data-[state=active]:bg-red-600">
              <Image className="w-4 h-4 mr-2" />
              Banner Pubblicitari
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-red-400">Controllo Sito</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between p-4 border border-slate-700 rounded-lg">
                  <div>
                    <Label className="text-lg font-medium text-white">
                      Stato del Sito
                    </Label>
                    <p className="text-slate-400 mt-1">
                      Metti il sito offline per manutenzione o aggiornamenti
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                      (settings as any)?.siteOffline 
                        ? "bg-red-900 text-red-200" 
                        : "bg-green-900 text-green-200"
                    }`}>
                      {(settings as any)?.siteOffline ? "OFFLINE" : "ONLINE"}
                    </span>
                    <Switch
                      checked={(settings as any)?.siteOffline || false}
                      onCheckedChange={(checked) => handleUpdateSettings("siteOffline", checked)}
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="tracking" className="space-y-6">
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-red-400">Codice di Tracciamento</CardTitle>
                <p className="text-slate-400">
                  Inserisci qui il codice JavaScript per analytics e tracciamento visite
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <Label className="text-white">Codice JavaScript (inserito nell'head)</Label>
                  <Textarea
                    value={(settings as any)?.trackingCode || ""}
                    onChange={(e) => handleUpdateSettings("trackingCode", e.target.value)}
                    placeholder="<!-- Inserisci qui il codice di tracciamento -->"
                    className="min-h-32 bg-slate-900 border-slate-600 text-white font-mono"
                    disabled={updateSettingsMutation.isPending}
                  />
                  <p className="text-sm text-slate-400">
                    Esempio: Google Analytics, Facebook Pixel, o il nostro sistema di tracking personalizzato
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="banners" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Desktop Banners */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-red-400 flex items-center">
                    <Monitor className="w-5 h-5 mr-2" />
                    Banner Desktop
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-white">Banner Footer (fondo pagina)</Label>
                    <Textarea
                      value={(settings as any)?.bannerFooter || ""}
                      onChange={(e) => handleUpdateSettings("bannerFooter", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                  
                  <div>
                    <Label className="text-white">Banner Metà Sito</Label>
                    <Textarea
                      value={(settings as any)?.bannerMidSite || ""}
                      onChange={(e) => handleUpdateSettings("bannerMidSite", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Mobile Banners */}
              <Card className="bg-slate-800 border-slate-700">
                <CardHeader>
                  <CardTitle className="text-red-400 flex items-center">
                    <Smartphone className="w-5 h-5 mr-2" />
                    Banner Mobile
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="text-white">Banner Top (cima pagina)</Label>
                    <Textarea
                      value={(settings as any)?.bannerMobileTop || ""}
                      onChange={(e) => handleUpdateSettings("bannerMobileTop", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                  
                  <div>
                    <Label className="text-white">Banner 2/4 Pagina</Label>
                    <Textarea
                      value={(settings as any)?.bannerMobileMid1 || ""}
                      onChange={(e) => handleUpdateSettings("bannerMobileMid1", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                  
                  <div>
                    <Label className="text-white">Banner 3/4 Pagina</Label>
                    <Textarea
                      value={(settings as any)?.bannerMobileMid2 || ""}
                      onChange={(e) => handleUpdateSettings("bannerMobileMid2", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                  
                  <div>
                    <Label className="text-white">Banner Bottom (fondo pagina)</Label>
                    <Textarea
                      value={(settings as any)?.bannerMobileBottom || ""}
                      onChange={(e) => handleUpdateSettings("bannerMobileBottom", e.target.value)}
                      placeholder='<a href="https://esempio.com"><img src="banner.jpg" alt="Pubblicità" /></a>'
                      className="mt-2 bg-slate-900 border-slate-600 text-white font-mono"
                      disabled={updateSettingsMutation.isPending}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card className="bg-slate-800 border-slate-700">
              <CardContent className="pt-6">
                <div className="text-center space-y-2">
                  <p className="text-slate-300">
                    <strong>Formato Banner:</strong> Inserisci codice HTML con immagini e link
                  </p>
                  <p className="text-sm text-slate-400">
                    I banner vengono mostrati solo se compilati. Il sito rimane pulito se non configurati.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}