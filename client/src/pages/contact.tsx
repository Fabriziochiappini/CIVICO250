import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT_INFO, BUSINESS_HOURS } from "@/lib/constants";
import { BookingButtons } from "@/components/booking-buttons";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">Contatti</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Siamo qui per aiutarti a pianificare il tuo soggiorno perfetto
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info & Map */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 text-primary" />
                    Indirizzo
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    {CONTACT_INFO.address}<br />
                    {CONTACT_INFO.postalCode} {CONTACT_INFO.city}<br />
                    {CONTACT_INFO.country}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="mr-2 text-primary" />
                    Telefono
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Disponibili tutti i giorni dalle 8:00 alle 22:00
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="mr-2 text-primary" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    Ti risponderemo entro 24 ore
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="mr-2 text-primary" />
                    Orari
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>Reception:</span>
                      <span className="font-medium">{BUSINESS_HOURS.reception}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Check-in:</span>
                      <span className="font-medium">{BUSINESS_HOURS.checkin}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Check-out:</span>
                      <span className="font-medium">{BUSINESS_HOURS.checkout}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>Come Raggiungerci</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.5873!2d${CONTACT_INFO.coordinates.lng}!3d${CONTACT_INFO.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1331876ca5c0e93d%3A0x742dd19294b0c5b!2s${encodeURIComponent(CONTACT_INFO.address)}%2C%20${CONTACT_INFO.postalCode}%20${CONTACT_INFO.city}%20${CONTACT_INFO.country}!5e0!3m2!1sit!2sit!4v1635123456789!5m2!1sit!2sit`}
                    width="100%"
                    height="500"
                    style={{ border: 0, borderRadius: "0.75rem" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Transportation */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Come Arrivare</h2>
            <p className="text-xl text-muted-foreground">
              Pescara è facilmente raggiungibile con tutti i mezzi di trasporto
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center">✈️ In Aereo</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  Aeroporto di Pescara "Liberi"
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Distanza: 3,5 km dal B&B</li>
                  <li>• Tempo: 10 minuti in auto</li>
                  <li>• Navetta disponibile a pagamento</li>
                  <li>• Taxi sempre disponibili</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">🚂 In Treno</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  Stazione Pescara San Marco
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Distanza: 750 metri dal B&B</li>
                  <li>• Tempo: 8 minuti a piedi</li>
                  <li>• Collegamenti diretti con Roma</li>
                  <li>• Collegamenti con Milano e Bologna</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center">🚗 In Auto</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  Autostrada A14
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• Uscita: Pescara Ovest-Chieti</li>
                  <li>• Tempo: 10 minuti dal casello</li>
                  <li>• Parcheggio pubblico nelle vicinanze</li>
                  <li>• ZTL: accesso permesso per carico/scarico</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Section */}
      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-foreground mb-4">Prenota il tuo soggiorno</h2>
            <p className="text-xl text-muted-foreground">
              Scegli il modo che preferisci per prenotare la tua camera
            </p>
          </div>
          
          <div className="bg-muted p-8 rounded-lg">
            <BookingButtons className="justify-center" variant="stacked" />
          </div>
        </div>
      </section>
    </div>
  );
}
