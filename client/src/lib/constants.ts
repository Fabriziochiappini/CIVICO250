export const CONTACT_INFO = {
  name: "B&B Civico 250",
  address: "250 Via Tiburtina Valeria",
  city: "Pescara",
  postalCode: "65128",
  country: "Italia",
  phone: "3716614341",
  email: "Info@bbcivico250pescara.it",
  coordinates: {
    lat: 42.4481871,
    lng: 14.2023971
  }
} as const;

export const BUSINESS_HOURS = {
  reception: "8:00 - 22:00 su appuntamento",
  checkin: "15:00 - 23:30",
  checkout: "06:00 - 10:00",
  breakfast: "07:30 - 09:00"
} as const;

export const SERVICES = [
  {
    icon: "wifi",
    title: "WiFi Gratuito",
    description: "Connessione internet veloce disponibile in tutta la struttura"
  },
  {
    icon: "coffee",
    title: "Colazione Ricca e Genuina",
    description: "Prodotti di qualità, dolce e salato, frutta fresca e secca"
  },
  {
    icon: "car",
    title: "Parcheggio Gratuito",
    description: "Parcheggio pubblico gratuito nelle immediate vicinanze"
  },
  {
    icon: "plane",
    title: "Navetta Gratuita",
    description: "Navetta gratuita da/per aeroporto/terminal bus/stazione ferroviaria"
  },
  {
    icon: "tv",
    title: "Netflix Incluso",
    description: "TV a schermo piatto con servizio streaming Netflix in tutte le camere"
  },
  {
    icon: "umbrella-beach",
    title: "Vicino al Mare",
    description: "Spiaggia raggiungibile in 5 minuti in auto"
  }
] as const;

export const ADDITIONAL_SERVICES = [
  { id: "navetta", label: "Navetta gratuita aeroporto" },
  { id: "check-in-personalizzato", label: "Check-in personalizzato" },
  { id: "culla", label: "Culla gratuita (camere 1, 2, 3)" },
  { id: "taxi", label: "Taxi (sempre disponibili 08535155)" }
] as const;
