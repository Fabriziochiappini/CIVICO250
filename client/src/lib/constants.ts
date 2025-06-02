export const CONTACT_INFO = {
  name: "B&B Civico 250",
  address: "250 Via Tiburtina Valeria",
  city: "Pescara",
  postalCode: "65128",
  country: "Italia",
  phone: "+39 325 784 5965",
  email: "info@civico250.it",
  coordinates: {
    lat: 42.4568,
    lng: 14.2158
  }
} as const;

export const BUSINESS_HOURS = {
  reception: "8:00 - 22:00",
  checkin: "15:00 - 23:30",
  checkout: "06:00 - 10:00"
} as const;

export const SERVICES = [
  {
    icon: "wifi",
    title: "WiFi Gratuito",
    description: "Connessione internet veloce disponibile in tutta la struttura"
  },
  {
    icon: "coffee",
    title: "Colazione a Buffet",
    description: "Colazione italiana, senza glutine e a buffet ogni mattina"
  },
  {
    icon: "car",
    title: "Parcheggio Gratuito",
    description: "Parcheggio pubblico gratuito disponibile in loco"
  },
  {
    icon: "plane",
    title: "Navetta Aeroportuale",
    description: "Servizio navetta per l'aeroporto a pagamento"
  },
  {
    icon: "tv",
    title: "Netflix Incluso",
    description: "TV a schermo piatto con servizio streaming Netflix"
  },
  {
    icon: "umbrella-beach",
    title: "Vicino al Mare",
    description: "Spiaggia di Pescara a soli 3,3 km dalla struttura"
  }
] as const;

export const ADDITIONAL_SERVICES = [
  { id: "navetta", label: "Navetta aeroporto" },
  { id: "colazione-tardiva", label: "Colazione tardiva" },
  { id: "pranzo-sacco", label: "Pranzo al sacco" },
  { id: "biciclette", label: "Noleggio bici" }
] as const;
