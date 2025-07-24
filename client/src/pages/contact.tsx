import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock, Plane, Train, Car } from "lucide-react";
import { CONTACT_INFO, BUSINESS_HOURS } from "@/lib/constants";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">{t('contact.title')}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t('contact.subtitle')}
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
                    {t('contact.address')}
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
                    {t('contact.phone')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    <a href={`tel:${CONTACT_INFO.phone}`} className="hover:text-primary transition-colors">
                      {CONTACT_INFO.phone}
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t('contact.phoneAvailability')}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="mr-2 text-primary" />
                    {t('contact.email')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg">
                    <a href={`mailto:${CONTACT_INFO.email}`} className="hover:text-primary transition-colors">
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {t('contact.emailResponse')}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Clock className="mr-2 text-primary" />
                    {t('contact.hours')}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span>{t('contact.reception')}</span>
                      <span className="font-medium">{t('contact.businessHours.reception')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('contact.checkin')}</span>
                      <span className="font-medium">{t('contact.businessHours.checkin')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t('contact.checkout')}</span>
                      <span className="font-medium">{t('contact.businessHours.checkout')}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Map */}
            <div>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle>{t('contact.howToReachUs')}</CardTitle>
                </CardHeader>
                <CardContent className="p-2">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2968.5873!2d14.2020336!3d42.4482111!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1331a7ea4094e6a1%3A0x75646ba5c954218e!2sB%26B%20Civico%20250!5e0!3m2!1sit!2sit!4v1635123456789!5m2!1sit!2sit"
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
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('contact.howToGetHere')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('contact.howToGetHereSubtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <CardTitle className="text-center flex items-center justify-center">
                  <Plane className="mr-2" /> {t('contact.transportation.byPlane.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  {t('contact.transportation.byPlane.airport')}
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• {t('contact.transportation.byPlane.distance')}</li>
                  <li>• {t('contact.transportation.byPlane.time')}</li>
                  <li>• {t('contact.transportation.byPlane.shuttle')}</li>
                  <li>• {t('contact.transportation.byPlane.taxi')} <a href="tel:08535155" className="text-primary hover:underline font-semibold">08535155</a></li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center flex items-center justify-center">
                  <Train className="mr-2" /> {t('contact.transportation.byTrain.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  {t('contact.transportation.byTrain.station')}
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• {t('contact.transportation.byTrain.distance')}</li>
                  <li>• {t('contact.transportation.byTrain.time')}</li>
                  <li>• {t('contact.transportation.byTrain.exit')}</li>
                  <li>• {t('contact.transportation.byTrain.connections')}</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-center flex items-center justify-center">
                  <Car className="mr-2" /> {t('contact.transportation.byCar.title')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-center text-muted-foreground mb-4">
                  {t('contact.transportation.byCar.highway')}
                </p>
                <ul className="space-y-2 text-sm">
                  <li>• {t('contact.transportation.byCar.exit')}</li>
                  <li>• {t('contact.transportation.byCar.time')}</li>
                  <li>• {t('contact.transportation.byCar.parking')}</li>
                  <li>• {t('contact.transportation.byCar.access')}</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>


    </div>
  );
}
