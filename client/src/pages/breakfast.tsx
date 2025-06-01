import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import breakfast1 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33.jpeg";
import breakfast2 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (2).jpeg";
import breakfast3 from "@assets/WhatsApp Image 2025-05-30 at 19.52.05.jpeg";
import breakfast4 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34.jpeg";
import breakfast5 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (1).jpeg";
import breakfast6 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33 (1).jpeg";
import breakfast7 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (3).jpeg";
import breakfast8 from "@assets/WhatsApp Image 2025-05-30 at 19.52.06.jpeg";
import breakfast9 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (4).jpeg";
import breakfast10 from "@assets/WhatsApp Image 2025-05-30 at 19.52.33 (2).jpeg";
import breakfast11 from "@assets/WhatsApp Image 2025-05-30 at 19.52.35.jpeg";
import breakfast12 from "@assets/WhatsApp Image 2025-05-30 at 19.52.34 (5).jpeg";

interface BreakfastImage {
  id: number;
  filename: string;
  originalName: string;
  description?: string;
  isActive: boolean;
  uploadedAt: string;
}

const staticImages = [
  { src: breakfast1, alt: "Colazione B&B Civico 250" },
  { src: breakfast2, alt: "Prodotti freschi colazione" },
  { src: breakfast3, alt: "Buffet colazione" },
  { src: breakfast4, alt: "Tavolo colazione preparato" },
  { src: breakfast5, alt: "Dolci freschi" },
  { src: breakfast6, alt: "Caffè e cornetti" },
  { src: breakfast7, alt: "Frutta fresca" },
  { src: breakfast8, alt: "Marmellate fatte in casa" },
  { src: breakfast9, alt: "Pane e prodotti da forno" },
  { src: breakfast10, alt: "Succhi e bevande" },
  { src: breakfast11, alt: "Sala colazione" },
  { src: breakfast12, alt: "Dettagli colazione" }
];

export default function Breakfast() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Fetch uploaded images from database
  const { data: uploadedImages } = useQuery<BreakfastImage[]>({
    queryKey: ["/api/breakfast-images"],
  });

  // Combine static images with uploaded images
  const allImages = [
    ...staticImages,
    ...(uploadedImages?.map(img => ({
      src: `/uploads/breakfast/${img.filename}`,
      alt: img.description || img.originalName
    })) || [])
  ];

  const openLightbox = (index: number) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % allImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + allImages.length) % allImages.length);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Hero Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            La nostra fantastica colazione
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Inizia la giornata con una colazione ricca e genuina, preparata con amore 
            usando i migliori prodotti locali e ingredienti freschi selezionati.
          </p>
        </div>
      </section>

      {/* Video Section */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg p-8 shadow-sm mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
              Scopri la nostra colazione
            </h2>
            <div className="aspect-video bg-black rounded-lg overflow-hidden">
              <video 
                controls 
                className="w-full h-full object-cover"
                poster=""
              >
                <source src="/attached_assets/WhatsApp Video 2025-05-30 at 19.52.33.mp4" type="video/mp4" />
                Il tuo browser non supporta la riproduzione video.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Gallery */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
            Galleria fotografica della colazione
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {allImages.map((image, index) => {
              const isWide = index === 4 || index === 11; // foto più larghe
              return (
                <div 
                  key={index}
                  className={`${
                    isWide 
                      ? index === 4 
                        ? "md:col-span-2 lg:col-span-2 aspect-video" 
                        : "md:col-start-2 lg:col-start-2 lg:col-span-2 aspect-video"
                      : "aspect-square"
                  } cursor-pointer group relative overflow-hidden rounded-lg`}
                  onClick={() => openLightbox(index)}
                >
                  <img 
                    src={image.src} 
                    alt={image.alt} 
                    className="w-full h-full object-cover shadow-sm group-hover:shadow-lg transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-sm font-medium">
                      Clicca per ingrandire
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Lightbox */}
          {lightboxOpen && (
            <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
              <div className="relative max-w-4xl max-h-full">
                <button
                  onClick={closeLightbox}
                  className="absolute top-4 right-4 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <X size={24} />
                </button>
                
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronLeft size={24} />
                </button>
                
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-10 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 transition-colors"
                >
                  <ChevronRight size={24} />
                </button>
                
                <img
                  src={allImages[currentImageIndex].src}
                  alt={allImages[currentImageIndex].alt}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
                
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full">
                  {currentImageIndex + 1} / {allImages.length}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Details Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Cosa offriamo
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">1</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Prodotti locali freschi</h3>
                    <p className="text-gray-600">Ingredienti selezionati dal territorio abruzzese ogni mattina</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">2</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Dolce e salato</h3>
                    <p className="text-gray-600">Ampia varietà per soddisfare tutti i gusti e le preferenze</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-bold">3</span>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900">Preparazione artigianale</h3>
                    <p className="text-gray-600">Ogni elemento è preparato con cura e passione dalla nostra cucina</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Orari e informazioni
              </h2>
              <div className="bg-orange-50 rounded-lg p-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="font-semibold text-gray-900">Orario colazione</h3>
                    <p className="text-gray-600">Dalle 7:30 alle 10:00</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Servizio</h3>
                    <p className="text-gray-600">Buffet self-service con assistenza del personale</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Diete speciali</h3>
                    <p className="text-gray-600">Opzioni vegetariane e per intolleranze alimentari disponibili su richiesta</p>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-gray-900">Prenotazione</h3>
                    <p className="text-gray-600">Inclusa nel soggiorno, non è necessaria prenotazione</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}