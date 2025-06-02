import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { usePricing, useUpdatePricing } from "@/hooks/use-pricing";
import { Upload, Trash2, Image as ImageIcon, Star, Check, X, ChevronUp, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { it } from "date-fns/locale";
import type { Review } from "@shared/schema";

interface LoginFormData {
  username: string;
  password: string;
}

interface Quote {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  preferredRoom?: string;
  specialRequests?: string;
  additionalServices: string[];
  status: string;
  createdAt: string;
}

interface BreakfastImage {
  id: number;
  filename: string;
  originalName: string;
  description?: string;
  isActive: boolean;
  uploadedAt: string;
}

interface BookingLinks {
  id: number;
  bookingUrl?: string;
  airbnbUrl?: string;
  showBookingButton: boolean;
  showAirbnbButton: boolean;
  showQuoteButton: boolean;
  updatedAt: string;
}

export default function Admin() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [editingPrices, setEditingPrices] = useState<Record<string, string>>({});
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [imageDescription, setImageDescription] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();

  const { data: pricing, isLoading: pricingLoading } = usePricing();
  const { data: quotes, isLoading: quotesLoading } = useQuery<Quote[]>({
    queryKey: ["/api/quotes"],
    enabled: isLoggedIn,
  });

  const { data: breakfastImages, isLoading: imagesLoading } = useQuery<BreakfastImage[]>({
    queryKey: ["/api/breakfast-images"],
    enabled: isLoggedIn,
  });

  const { data: rooms, isLoading: roomsLoading } = useQuery({
    queryKey: ["/api/rooms"],
    enabled: isLoggedIn,
  });

  const updatePricingMutation = useUpdatePricing();

  const updateRoomImagesMutation = useMutation({
    mutationFn: async ({ roomId, images }: { roomId: number; images: string[] }) => {
      return apiRequest("PUT", `/api/rooms/${roomId}/images`, { images });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rooms"] });
      toast({
        title: "Successo",
        description: "Galleria aggiornata con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante l'aggiornamento della galleria",
        variant: "destructive",
      });
    },
  });

  const uploadRoomImageMutation = useMutation({
    mutationFn: async ({ roomId, file }: { roomId: number; file: File }) => {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await fetch(`/api/rooms/${roomId}/upload`, {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rooms"] });
      toast({
        title: "Successo",
        description: "Foto caricata con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante il caricamento della foto",
        variant: "destructive",
      });
    },
  });

  const { data: showReviewsSetting } = useQuery({
    queryKey: ["/api/settings/show_reviews_section"],
    enabled: isLoggedIn,
  });

  const updateSettingMutation = useMutation({
    mutationFn: async ({ key, value }: { key: string; value: string }) => {
      return apiRequest("PUT", `/api/settings/${key}`, { value });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/settings/show_reviews_section"] });
      toast({
        title: "Successo",
        description: "Impostazione aggiornata con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante l'aggiornamento dell'impostazione",
        variant: "destructive",
      });
    },
  });

  // Booking links query and mutation
  const { data: bookingLinks } = useQuery<BookingLinks>({
    queryKey: ["/api/booking-links"],
    enabled: isLoggedIn,
  });

  const updateBookingLinksMutation = useMutation({
    mutationFn: async (data: Partial<BookingLinks>) => {
      return apiRequest("PUT", "/api/booking-links", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/booking-links"] });
      toast({
        title: "Successo",
        description: "Link di prenotazione aggiornati con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante l'aggiornamento dei link",
        variant: "destructive",
      });
    },
  });

  const uploadImageMutation = useMutation({
    mutationFn: async (data: { file: File; description: string }) => {
      const formData = new FormData();
      formData.append('image', data.file);
      formData.append('description', data.description);
      
      const response = await fetch("/api/breakfast-images", {
        method: "POST",
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error('Upload failed');
      }
      
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/breakfast-images"] });
      setSelectedFile(null);
      setImageDescription("");
      toast({
        title: "Successo",
        description: "Foto caricata con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante il caricamento della foto",
        variant: "destructive",
      });
    },
  });

  const deleteImageMutation = useMutation({
    mutationFn: async (imageId: number) => {
      const response = await apiRequest("DELETE", `/api/breakfast-images/${imageId}`);
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/breakfast-images"] });
      toast({
        title: "Successo",
        description: "Foto eliminata con successo!",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore durante l'eliminazione della foto",
        variant: "destructive",
      });
    },
  });

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const response = await apiRequest("POST", "/api/auth/login", data);
      return response.json();
    },
    onSuccess: () => {
      setIsLoggedIn(true);
      toast({
        title: "Login effettuato",
        description: "Benvenuto nel pannello amministratore",
      });
    },
    onError: () => {
      toast({
        title: "Errore di login",
        description: "Credenziali non valide",
        variant: "destructive",
      });
    },
  });

  const initializeMutation = useMutation({
    mutationFn: async () => {
      const response = await apiRequest("POST", "/api/init", {});
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rooms"] });
      queryClient.invalidateQueries({ queryKey: ["/api/pricing"] });
      toast({
        title: "Inizializzazione completata",
        description: "Dati di base caricati con successo",
      });
    },
  });

  const onLogin = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  const handlePriceUpdate = (roomId: number, season: string, currentPrice: string) => {
    const key = `${roomId}-${season}`;
    const newPrice = editingPrices[key] || currentPrice;
    
    updatePricingMutation.mutate({
      roomId,
      season,
      pricePerNight: parseFloat(newPrice),
    }, {
      onSuccess: () => {
        setEditingPrices(prev => {
          const updated = { ...prev };
          delete updated[key];
          return updated;
        });
        toast({
          title: "Prezzo aggiornato",
          description: "Il prezzo è stato aggiornato con successo",
        });
      },
    });
  };

  const handlePriceChange = (roomId: number, season: string, value: string) => {
    const key = `${roomId}-${season}`;
    setEditingPrices(prev => ({
      ...prev,
      [key]: value,
    }));
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('it-IT');
  };

  const formatDateTime = (dateString: string) => {
    return new Date(dateString).toLocaleString('it-IT');
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUploadImage = () => {
    if (!selectedFile) {
      toast({
        title: "Errore",
        description: "Seleziona prima una foto",
        variant: "destructive",
      });
      return;
    }

    uploadImageMutation.mutate({
      file: selectedFile,
      description: imageDescription,
    });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle>Accesso Amministratore</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onLogin)} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  {...register("username", { required: "Username richiesto" })}
                  className={errors.username ? "border-destructive" : ""}
                />
                {errors.username && (
                  <p className="text-sm text-destructive mt-1">{errors.username.message}</p>
                )}
              </div>
              
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...register("password", { required: "Password richiesta" })}
                  className={errors.password ? "border-destructive" : ""}
                />
                {errors.password && (
                  <p className="text-sm text-destructive mt-1">{errors.password.message}</p>
                )}
              </div>
              
              <Button 
                type="submit" 
                className="w-full" 
                disabled={loginMutation.isPending}
              >
                {loginMutation.isPending ? "Accesso in corso..." : "Accedi"}
              </Button>
            </form>

            <div className="mt-6 pt-6 border-t">
              <Button 
                variant="outline" 
                className="w-full"
                onClick={() => initializeMutation.mutate()}
                disabled={initializeMutation.isPending}
              >
                {initializeMutation.isPending ? "Inizializzazione..." : "Inizializza Dati"}
              </Button>
              <p className="text-xs text-muted-foreground mt-2 text-center">
                Clicca per creare l'admin e i dati di base
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto container-padding py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Pannello Amministratore</h1>
          <Button variant="outline" onClick={() => setIsLoggedIn(false)}>
            Logout
          </Button>
        </div>

        <Tabs defaultValue="pricing" className="space-y-6">
          <TabsList>
            <TabsTrigger value="pricing">Gestione Prezzi</TabsTrigger>
            <TabsTrigger value="galleries">Gallerie Camere</TabsTrigger>
            <TabsTrigger value="quotes">Richieste Preventivo</TabsTrigger>
            <TabsTrigger value="breakfast">Foto Colazione</TabsTrigger>
            <TabsTrigger value="reviews">Recensioni</TabsTrigger>
            <TabsTrigger value="booking">Link Prenotazione</TabsTrigger>
            <TabsTrigger value="settings">Impostazioni</TabsTrigger>
          </TabsList>

          <TabsContent value="pricing" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestione Prezzi</CardTitle>
              </CardHeader>
              <CardContent>
                {pricingLoading ? (
                  <div>Caricamento prezzi...</div>
                ) : (
                  <div className="space-y-6">
                    {pricing?.reduce((acc, item) => {
                      const roomName = item.room.name;
                      if (!acc[roomName]) {
                        acc[roomName] = [];
                      }
                      acc[roomName].push(item);
                      return acc;
                    }, {} as Record<string, typeof pricing>)
                    && Object.entries(
                      pricing.reduce((acc, item) => {
                        const roomName = item.room.name;
                        if (!acc[roomName]) {
                          acc[roomName] = [];
                        }
                        acc[roomName].push(item);
                        return acc;
                      }, {} as Record<string, typeof pricing>)
                    ).map(([roomName, roomPricing]) => (
                      <div key={roomName} className="border rounded-lg p-4">
                        <h3 className="text-lg font-semibold mb-4">Camera {roomName}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {roomPricing.map((price) => {
                            const key = `${price.roomId}-${price.season}`;
                            const isEditing = key in editingPrices;
                            const currentValue = isEditing 
                              ? editingPrices[key] 
                              : price.pricePerNight;

                            return (
                              <div key={key} className="flex items-center space-x-2">
                                <Label className="w-24">
                                  {price.season === 'high' ? 'Alta' : 'Bassa'}:
                                </Label>
                                <Input
                                  type="number"
                                  value={currentValue}
                                  onChange={(e) => handlePriceChange(price.roomId, price.season, e.target.value)}
                                  className="w-20"
                                />
                                <span>€/notte</span>
                                <Button
                                  size="sm"
                                  onClick={() => handlePriceUpdate(price.roomId, price.season, price.pricePerNight)}
                                  disabled={updatePricingMutation.isPending || !isEditing}
                                >
                                  Aggiorna
                                </Button>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="galleries" className="space-y-6">
            <GalleryManagement 
              rooms={rooms} 
              isLoading={roomsLoading}
              onUpdateImages={(roomId, images) => updateRoomImagesMutation.mutate({ roomId, images })}
              onUploadImage={(roomId, file) => uploadRoomImageMutation.mutate({ roomId, file })}
            />
          </TabsContent>

          <TabsContent value="quotes" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Richieste Preventivo</CardTitle>
              </CardHeader>
              <CardContent>
                {quotesLoading ? (
                  <div>Caricamento richieste...</div>
                ) : quotes && quotes.length > 0 ? (
                  <div className="space-y-4">
                    {quotes.map((quote) => (
                      <div key={quote.id} className="border rounded-lg p-4">
                        <div className="grid md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold">
                              {quote.firstName} {quote.lastName}
                            </h4>
                            <p className="text-sm text-muted-foreground">{quote.email}</p>
                            {quote.phone && (
                              <p className="text-sm text-muted-foreground">{quote.phone}</p>
                            )}
                          </div>
                          <div>
                            <p className="text-sm">
                              <strong>Periodo:</strong> {formatDate(quote.checkIn)} - {formatDate(quote.checkOut)}
                            </p>
                            <p className="text-sm">
                              <strong>Ospiti:</strong> {quote.guests}
                            </p>
                            {quote.preferredRoom && (
                              <p className="text-sm">
                                <strong>Camera preferita:</strong> {quote.preferredRoom}
                              </p>
                            )}
                            <p className="text-sm">
                              <strong>Richiesta il:</strong> {formatDateTime(quote.createdAt)}
                            </p>
                          </div>
                        </div>
                        
                        {quote.specialRequests && (
                          <div className="mt-4">
                            <strong className="text-sm">Richieste speciali:</strong>
                            <p className="text-sm text-muted-foreground">{quote.specialRequests}</p>
                          </div>
                        )}
                        
                        {quote.additionalServices.length > 0 && (
                          <div className="mt-4">
                            <strong className="text-sm">Servizi aggiuntivi:</strong>
                            <p className="text-sm text-muted-foreground">
                              {quote.additionalServices.join(", ")}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground">Nessuna richiesta di preventivo ancora ricevuta.</p>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="breakfast" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestione Foto Colazione</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Upload Section */}
                <div className="border-2 border-dashed border-border rounded-lg p-6">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <Upload className="h-8 w-8 text-muted-foreground" />
                      <div>
                        <h3 className="font-semibold">Carica nuova foto</h3>
                        <p className="text-sm text-muted-foreground">
                          Seleziona un'immagine per la galleria della colazione
                        </p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="image-file">Seleziona foto</Label>
                        <Input
                          id="image-file"
                          type="file"
                          accept="image/*"
                          onChange={handleFileSelect}
                          className="mt-1"
                        />
                      </div>
                      
                      <div>
                        <Label htmlFor="image-description">Descrizione (opzionale)</Label>
                        <Input
                          id="image-description"
                          value={imageDescription}
                          onChange={(e) => setImageDescription(e.target.value)}
                          placeholder="Descrizione della foto..."
                          className="mt-1"
                        />
                      </div>
                      
                      <Button 
                        onClick={handleUploadImage}
                        disabled={!selectedFile || uploadImageMutation.isPending}
                        className="w-full"
                      >
                        {uploadImageMutation.isPending ? "Caricamento..." : "Carica Foto"}
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Images Grid */}
                <div>
                  <h3 className="font-semibold mb-4">Foto Caricate ({breakfastImages?.length || 0})</h3>
                  {imagesLoading ? (
                    <div className="text-center py-8">
                      <p>Caricamento foto...</p>
                    </div>
                  ) : breakfastImages && breakfastImages.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                      {breakfastImages.map((image) => (
                        <div key={image.id} className="relative group">
                          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
                            <img
                              src={`/uploads/breakfast/${image.filename}`}
                              alt={image.description || image.originalName}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors rounded-lg">
                            <Button
                              variant="destructive"
                              size="sm"
                              className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                              onClick={() => deleteImageMutation.mutate(image.id)}
                              disabled={deleteImageMutation.isPending}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                          {image.description && (
                            <p className="mt-2 text-xs text-muted-foreground truncate">
                              {image.description}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
                      <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground">Nessuna foto caricata ancora</p>
                      <p className="text-sm text-muted-foreground">
                        Le foto caricate appariranno automaticamente nella galleria della colazione
                      </p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="reviews" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestione Recensioni</CardTitle>
              </CardHeader>
              <CardContent>
                <ReviewsManagement />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Impostazioni Sito</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border rounded-lg">
                    <div>
                      <Label htmlFor="show-reviews" className="text-base font-medium">
                        Mostra sezione recensioni in homepage
                      </Label>
                      <p className="text-sm text-muted-foreground mt-1">
                        Attiva o disattiva la visualizzazione dell'intera sezione recensioni nella homepage
                      </p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="show-reviews"
                        checked={showReviewsSetting?.value === 'true'}
                        onChange={(e) => {
                          updateSettingMutation.mutate({
                            key: 'show_reviews_section',
                            value: e.target.checked ? 'true' : 'false'
                          });
                        }}
                        className="h-4 w-4"
                        disabled={updateSettingMutation.isPending}
                      />
                      <Label htmlFor="show-reviews" className="font-medium">
                        {showReviewsSetting?.value === 'true' ? 'Attivo' : 'Disattivo'}
                      </Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="booking" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Gestione Link di Prenotazione</CardTitle>
                <p className="text-muted-foreground">
                  Configura i link per Booking.com, Airbnb e il modulo di richiesta preventivo
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="booking-url">Link Booking.com</Label>
                    <Input
                      id="booking-url"
                      placeholder="https://www.booking.com/hotel/it/..."
                      value={bookingLinks?.bookingUrl || ''}
                      onChange={(e) => {
                        updateBookingLinksMutation.mutate({
                          bookingUrl: e.target.value
                        });
                      }}
                      disabled={updateBookingLinksMutation.isPending}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="airbnb-url">Link Airbnb</Label>
                    <Input
                      id="airbnb-url"
                      placeholder="https://www.airbnb.it/rooms/..."
                      value={bookingLinks?.airbnbUrl || ''}
                      onChange={(e) => {
                        updateBookingLinksMutation.mutate({
                          airbnbUrl: e.target.value
                        });
                      }}
                      disabled={updateBookingLinksMutation.isPending}
                    />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Visibilità Pulsanti</h3>
                    
                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label className="font-medium">Pulsante Booking.com</Label>
                        <p className="text-sm text-muted-foreground">Mostra il pulsante per prenotare su Booking.com</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={bookingLinks?.showBookingButton || false}
                        onChange={(e) => {
                          updateBookingLinksMutation.mutate({
                            showBookingButton: e.target.checked
                          });
                        }}
                        disabled={updateBookingLinksMutation.isPending}
                        className="h-4 w-4"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label className="font-medium">Pulsante Airbnb</Label>
                        <p className="text-sm text-muted-foreground">Mostra il pulsante per prenotare su Airbnb</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={bookingLinks?.showAirbnbButton || false}
                        onChange={(e) => {
                          updateBookingLinksMutation.mutate({
                            showAirbnbButton: e.target.checked
                          });
                        }}
                        disabled={updateBookingLinksMutation.isPending}
                        className="h-4 w-4"
                      />
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <Label className="font-medium">Pulsante Richiedi Preventivo</Label>
                        <p className="text-sm text-muted-foreground">Mostra il pulsante per richiedere un preventivo diretto</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={bookingLinks?.showQuoteButton || false}
                        onChange={(e) => {
                          updateBookingLinksMutation.mutate({
                            showQuoteButton: e.target.checked
                          });
                        }}
                        disabled={updateBookingLinksMutation.isPending}
                        className="h-4 w-4"
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function ReviewsManagement() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: reviews = [], isLoading } = useQuery<Review[]>({
    queryKey: ["/api/reviews/all"],
    queryFn: async () => {
      const response = await fetch("/api/reviews/all");
      if (!response.ok) throw new Error("Failed to fetch reviews");
      return response.json();
    },
  });

  const approveMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/reviews/${id}/approve`, {
        method: "PATCH",
      });
      if (!response.ok) throw new Error("Failed to approve review");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Recensione approvata",
        description: "La recensione è ora visibile pubblicamente",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore nell'approvazione della recensione",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      const response = await fetch(`/api/reviews/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) throw new Error("Failed to delete review");
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/reviews/all"] });
      queryClient.invalidateQueries({ queryKey: ["/api/reviews"] });
      toast({
        title: "Recensione eliminata",
        description: "La recensione è stata rimossa",
      });
    },
    onError: () => {
      toast({
        title: "Errore",
        description: "Errore nell'eliminazione della recensione",
        variant: "destructive",
      });
    },
  });

  if (isLoading) {
    return <div>Caricamento recensioni...</div>;
  }

  if (!reviews.length) {
    return (
      <div className="text-center py-8 border-2 border-dashed border-border rounded-lg">
        <Star className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground mb-2">Nessuna recensione ancora</p>
        <p className="text-sm text-muted-foreground">
          Le recensioni degli ospiti appariranno qui per la moderazione
        </p>
        <p className="text-sm text-muted-foreground mt-4">
          Link per lasciare recensione: <span className="font-mono text-primary">tuosito.com/recensione</span>
        </p>
      </div>
    );
  }

  const pendingReviews = reviews.filter(review => !review.isApproved);
  const approvedReviews = reviews.filter(review => review.isApproved);

  return (
    <div className="space-y-6">
      {pendingReviews.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-2">
              {pendingReviews.length}
            </span>
            In attesa di approvazione
          </h3>
          <div className="space-y-4">
            {pendingReviews.map((review) => (
              <Card key={review.id} className="border-yellow-200">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{review.title}</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{review.guestName}</span>
                        <span>•</span>
                        <span>{review.email}</span>
                        <span>•</span>
                        <span>{format(new Date(review.createdAt), "dd MMM yyyy", { locale: it })}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">"{review.comment}"</p>
                  <div className="flex justify-end space-x-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteMutation.mutate(review.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <X className="w-4 h-4 mr-1" />
                      Rifiuta
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => approveMutation.mutate(review.id)}
                      disabled={approveMutation.isPending}
                    >
                      <Check className="w-4 h-4 mr-1" />
                      Approva
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {approvedReviews.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full mr-2">
              {approvedReviews.length}
            </span>
            Pubblicate
          </h3>
          <div className="space-y-4">
            {approvedReviews.map((review) => (
              <Card key={review.id} className="border-green-200">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="font-semibold">{review.title}</h4>
                      <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                        <span>{review.guestName}</span>
                        <span>•</span>
                        <span>{format(new Date(review.createdAt), "dd MMM yyyy", { locale: it })}</span>
                      </div>
                    </div>
                    <div className="flex items-center space-x-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-gray-200"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">"{review.comment}"</p>
                  <div className="flex justify-end">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => deleteMutation.mutate(review.id)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Elimina
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function GalleryManagement({ rooms, isLoading, onUpdateImages, onUploadImage }: {
  rooms: any[];
  isLoading: boolean;
  onUpdateImages: (roomId: number, images: string[]) => void;
  onUploadImage: (roomId: number, file: File) => void;
}) {
  const [editingRoom, setEditingRoom] = useState<number | null>(null);
  const [tempImages, setTempImages] = useState<string[]>([]);
  const [uploadingRoom, setUploadingRoom] = useState<number | null>(null);

  const startEditing = (room: any) => {
    setEditingRoom(room.id);
    setTempImages([...room.images]);
  };

  const cancelEditing = () => {
    setEditingRoom(null);
    setTempImages([]);
  };

  const saveChanges = () => {
    if (editingRoom) {
      onUpdateImages(editingRoom, tempImages);
      setEditingRoom(null);
      setTempImages([]);
    }
  };

  const moveImage = (fromIndex: number, toIndex: number) => {
    const newImages = [...tempImages];
    const [movedImage] = newImages.splice(fromIndex, 1);
    newImages.splice(toIndex, 0, movedImage);
    setTempImages(newImages);
  };

  const removeImage = (index: number) => {
    const newImages = tempImages.filter((_, i) => i !== index);
    setTempImages(newImages);
  };

  const setCoverImage = (index: number) => {
    if (index === 0) return; // Already cover
    const newImages = [...tempImages];
    const [coverImage] = newImages.splice(index, 1);
    newImages.unshift(coverImage);
    setTempImages(newImages);
  };

  const handleFileUpload = (roomId: number, event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUploadImage(roomId, file);
      // Reset input
      event.target.value = '';
    }
  };

  if (isLoading) {
    return <div>Caricamento camere...</div>;
  }

  return (
    <div className="space-y-6">
      {rooms?.map((room) => (
        <Card key={room.id}>
          <CardHeader>
            <div className="flex justify-between items-center">
              <CardTitle>Camera {room.name}</CardTitle>
              <div className="flex gap-2">
                {editingRoom === room.id ? (
                  <>
                    <Button size="sm" onClick={saveChanges}>Salva</Button>
                    <Button size="sm" variant="outline" onClick={cancelEditing}>Annulla</Button>
                  </>
                ) : (
                  <>
                    <div className="relative">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(room.id, e)}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        id={`upload-${room.id}`}
                      />
                      <Button size="sm" variant="outline" asChild>
                        <label htmlFor={`upload-${room.id}`} className="cursor-pointer">
                          <Upload className="h-4 w-4 mr-1" />
                          Carica Foto
                        </label>
                      </Button>
                    </div>
                    <Button size="sm" onClick={() => startEditing(room)}>Modifica</Button>
                  </>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {(editingRoom === room.id ? tempImages : room.images)?.map((image: string, index: number) => (
                <div key={index} className="relative group">
                  <img 
                    src={image} 
                    alt={`Camera ${room.name} - Foto ${index + 1}`}
                    className="w-full h-32 object-cover rounded-lg"
                  />
                  
                  {index === 0 && (
                    <div className="absolute top-2 left-2">
                      <span className="bg-yellow-500 text-white px-2 py-1 rounded text-xs font-medium">
                        Copertina
                      </span>
                    </div>
                  )}
                  
                  {editingRoom === room.id && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                      <div className="absolute top-2 right-2 flex flex-col gap-1">
                        {index > 0 && (
                          <Button
                            size="sm"
                            variant="secondary"
                            className="h-8 w-8 p-0"
                            onClick={() => moveImage(index, index - 1)}
                          >
                            <ChevronUp className="h-4 w-4" />
                          </Button>
                        )}
                        {index < tempImages.length - 1 && (
                          <Button
                            size="sm"
                            variant="secondary"
                            className="h-8 w-8 p-0"
                            onClick={() => moveImage(index, index + 1)}
                          >
                            <ChevronDown className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                      
                      <div className="absolute bottom-2 left-2 right-2 flex gap-1">
                        {index > 0 && (
                          <Button
                            size="sm"
                            variant="secondary"
                            className="flex-1"
                            onClick={() => setCoverImage(index)}
                          >
                            <Star className="h-4 w-4 mr-1" />
                            Copertina
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-8 w-8 p-0"
                          onClick={() => removeImage(index)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            {editingRoom === room.id && (
              <div className="mt-4 p-4 bg-muted rounded-lg">
                <h4 className="font-medium mb-2">Istruzioni:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• La prima foto è sempre quella di copertina</li>
                  <li>• Usa le frecce per riordinare le foto</li>
                  <li>• Clicca "Copertina" per impostare una foto come principale</li>
                  <li>• Usa la X per rimuovere foto indesiderate</li>
                </ul>
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
