export const CONTACT_INFO = {
  name: "B&B Casa Adriatica",
  address: "Via Adriatica 24",
  city: "Pescara",
  postalCode: "65121",
  country: "Italia",
  phone: "+39 325 784 5965",
  email: "info@casaadriatica.it",
  coordinates: {
    lat: 42.4568,
    lng: 14.2158
  }
} as const;

export const BUSINESS_HOURS = {
  reception: "8:00 - 22:00",
  checkin: "15:00 - 20:00",
  checkout: "8:00 - 11:00"
} as const;

export const SERVICES = [
  {
    icon: "wifi",
    title: "WiFi Gratuito",
    description: "Connessione internet veloce in tutte le camere"
  },
  {
    icon: "coffee",
    title: "Colazione Inclusa",
    description: "Colazione italiana tradizionale ogni mattina"
  },
  {
    icon: "shuttle-van",
    title: "Navetta Aeroportuale",
    description: "Servizio transfer da/per l'aeroporto"
  },
  {
    icon: "umbrella-beach",
    title: "Vicino al Mare",
    description: "A soli 5 minuti a piedi dalla spiaggia"
  }
] as const;

export const ADDITIONAL_SERVICES = [
  { id: "navetta", label: "Navetta aeroporto" },
  { id: "colazione-tardiva", label: "Colazione tardiva" },
  { id: "pranzo-sacco", label: "Pranzo al sacco" },
  { id: "biciclette", label: "Noleggio bici" }
] as const;
