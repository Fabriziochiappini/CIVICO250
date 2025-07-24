import { useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";

interface ImageGalleryProps {
  images: string[];
  className?: string;
}

export function ImageGallery({ images, className = "" }: ImageGalleryProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { t, language } = useLanguage();

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
  };

  const previousImage = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  if (!images.length) return null;

  return (
    <>
      {/* Gallery Grid */}
      <div className={`space-y-4 ${className}`}>
        {/* Main Image */}
        <div className="relative group cursor-pointer" onClick={() => openModal(0)}>
          <img
            src={images[0]}
            alt={t('rooms.imageGallery.mainImage')}
            className="w-full h-96 object-cover rounded-xl shadow-lg filter saturate-110 brightness-105"
          />
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-xl flex items-center justify-center">
            <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-medium">
              {t('rooms.imageGallery.clickToEnlarge')}
            </span>
          </div>
        </div>

        {/* Thumbnail Grid */}
        {images.length > 1 && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.slice(1, 5).map((image, index) => (
              <div
                key={index + 1}
                className="relative group cursor-pointer"
                onClick={() => openModal(index + 1)}
              >
                <img
                  src={image}
                  alt={t('rooms.imageGallery.imageCounter').replace('{current}', (index + 2).toString()).replace('{total}', images.length.toString())}
                  className="w-full h-24 md:h-32 object-cover rounded-lg shadow-md filter saturate-110 brightness-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 rounded-lg" />
              </div>
            ))}
          </div>
        )}

        {/* Show more indicator */}
        {images.length > 5 && (
          <div className="text-center">
            <Button
              variant="outline"
              onClick={() => openModal(0)}
              className="text-sm"
            >
              {t('rooms.imageGallery.viewAllPhotos').replace('{count}', images.length.toString())}
            </Button>
          </div>
        )}
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-90">
          <div className="relative w-full h-full flex items-center justify-center p-4">
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-4 right-4 z-10 bg-black bg-opacity-50 text-white hover:bg-opacity-70"
              onClick={closeModal}
            >
              <X className="h-6 w-6" />
            </Button>

            {/* Previous Button */}
            {images.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute left-4 z-10 bg-black bg-opacity-50 text-white hover:bg-opacity-70"
                onClick={previousImage}
              >
                <ChevronLeft className="h-8 w-8" />
              </Button>
            )}

            {/* Main Image */}
            <img
              src={images[currentIndex]}
              alt={t('rooms.imageGallery.imageCounter').replace('{current}', (currentIndex + 1).toString()).replace('{total}', images.length.toString())}
              className="max-w-full max-h-full object-contain filter saturate-110 brightness-105"
            />

            {/* Next Button */}
            {images.length > 1 && (
              <Button
                variant="ghost"
                size="icon"
                className="absolute right-4 z-10 bg-black bg-opacity-50 text-white hover:bg-opacity-70"
                onClick={nextImage}
              >
                <ChevronRight className="h-8 w-8" />
              </Button>
            )}

            {/* Image Counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
              {currentIndex + 1} / {images.length}
            </div>

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 flex space-x-2 max-w-xs overflow-x-auto">
                {images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`flex-shrink-0 w-12 h-12 rounded overflow-hidden border-2 transition-all ${
                      index === currentIndex
                        ? "border-white"
                        : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`Miniatura ${index + 1}`}
                      className="w-full h-full object-cover filter saturate-110 brightness-105"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}