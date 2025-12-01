import { Switch, Route, useLocation } from "wouter";
import { useEffect } from "react";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { LicenseCodes } from "@/components/license-codes";
import { CookieBanner } from "@/components/cookie-banner";
import { MaintenancePage } from "@/components/maintenance-page";
import { BannerDisplay } from "@/components/banner-display";
import { useOfflineStatus } from "@/hooks/use-offline-status";
import { VisitCounter } from "@/components/visit-counter";
import { LanguageProvider } from "@/contexts/LanguageContext";

// Pages
import Home from "@/pages/home";
import Rooms from "@/pages/rooms";
import RoomDetails from "@/pages/room-details";
import About from "@/pages/about";
import Contact from "@/pages/contact";
import Pricing from "@/pages/pricing";
import Quote from "@/pages/quote";
import Admin from "@/pages/admin";
import SuperAdmin from "@/pages/super-admin";
import Privacy from "@/pages/privacy";
import Breakfast from "@/pages/breakfast";
import Recensione from "@/pages/recensione";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/super-admin" component={SuperAdmin} />
      <Route path="*" component={MainRouter} />
    </Switch>
  );
}

function MainRouter() {
  const { isOffline } = useOfflineStatus();
  const [location] = useLocation();

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  // Show maintenance page if site is offline (but not for Super Admin)
  if (isOffline) {
    return <MaintenancePage />;
  }

  return (
    <Switch>
      <Route path="/" component={Home} />
      {/* Italian routes */}
      <Route path="/camere" component={Rooms} />
      <Route path="/camere/:slug" component={RoomDetails} />
      <Route path="/chi-siamo" component={About} />
      <Route path="/contatti" component={Contact} />
      <Route path="/prezzi" component={Pricing} />
      <Route path="/tariffe" component={Pricing} />
      <Route path="/preventivo" component={Quote} />
      <Route path="/colazione" component={Breakfast} />
      <Route path="/recensione" component={Recensione} />
      {/* English routes */}
      <Route path="/rooms" component={Rooms} />
      <Route path="/rooms/:slug" component={RoomDetails} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/rates" component={Pricing} />
      <Route path="/quote" component={Quote} />
      <Route path="/breakfast" component={Breakfast} />
      <Route path="/reviews" component={Recensione} />
      {/* German routes */}
      <Route path="/zimmer" component={Rooms} />
      <Route path="/zimmer/:slug" component={RoomDetails} />
      <Route path="/uber-uns" component={About} />
      <Route path="/kontakt" component={Contact} />
      <Route path="/preise" component={Pricing} />
      <Route path="/angebot" component={Quote} />
      <Route path="/fruhstuck" component={Breakfast} />
      <Route path="/bewertungen" component={Recensione} />
      {/* Spanish routes */}
      <Route path="/habitaciones" component={Rooms} />
      <Route path="/habitaciones/:slug" component={RoomDetails} />
      <Route path="/sobre-nosotros" component={About} />
      <Route path="/contacto" component={Contact} />
      <Route path="/tarifas" component={Pricing} />
      <Route path="/presupuesto" component={Quote} />
      <Route path="/desayuno" component={Breakfast} />
      <Route path="/resenas" component={Recensione} />
      {/* Common routes */}
      <Route path="/admin" component={Admin} />
      <Route path="/privacy" component={Privacy} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <TooltipProvider>
          <div className="min-h-screen flex flex-col">
            <BannerDisplay position="mobile-top" />
            <Navbar />
            <main className="flex-1">
              <Router />
            </main>
            <LicenseCodes />
            <Footer />
            <BannerDisplay position="mobile-bottom" />
          </div>
          <Toaster />
          <CookieBanner />
          <VisitCounter />
        </TooltipProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
