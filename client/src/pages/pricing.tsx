import { PricingCards } from "@/components/pricing-cards";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Pricing() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="bg-primary text-primary-foreground py-20">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">{t('pricing.title')}</h1>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              {t('pricing.subtitle')}
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto container-padding">
          <PricingCards />
          
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              {t('pricing.priceIncludes')}
            </p>
            <Link href="/preventivo">
              <Button size="lg">
                {t('pricing.requestQuote')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="section-padding bg-muted">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('pricing.whatsIncluded.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('pricing.whatsIncluded.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.italianBreakfast.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.italianBreakfast.description')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.fastWifi.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.fastWifi.description')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.airConditioning.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.airConditioning.description')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.dailyCleaning.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.dailyCleaning.description')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.reception24h.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.reception24h.description')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <Check className="text-green-600 mr-3" size={24} />
                <h3 className="text-lg font-semibold">{t('pricing.includedServices.touristInfo.title')}</h3>
              </div>
              <p className="text-muted-foreground">
                {t('pricing.includedServices.touristInfo.description')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">{t('pricing.additionalServices.title')}</h2>
            <p className="text-xl text-muted-foreground">
              {t('pricing.additionalServices.subtitle')}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">{t('pricing.additionalServices.airportShuttle.title')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('pricing.additionalServices.airportShuttle.description')}
              </p>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">{t('pricing.additionalServices.bikeRental.title')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('pricing.additionalServices.bikeRental.description')}
              </p>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">{t('pricing.additionalServices.packedLunch.title')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('pricing.additionalServices.packedLunch.description')}
              </p>
            </div>

            <div className="border border-border rounded-xl p-6">
              <h3 className="text-xl font-semibold mb-4">{t('pricing.additionalServices.luggageStorage.title')}</h3>
              <p className="text-muted-foreground mb-4">
                {t('pricing.additionalServices.luggageStorage.description')}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
