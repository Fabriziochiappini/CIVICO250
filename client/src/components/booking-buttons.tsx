import { useQuery } from "@tanstack/react-query";
import { Button } from "./ui/button";
import { Calendar, Home, Send } from "lucide-react";
import { Link } from "wouter";

interface BookingLinks {
  id: number;
  bookingUrl?: string;
  airbnbUrl?: string;
  showBookingButton: boolean;
  showAirbnbButton: boolean;
  showQuoteButton: boolean;
  updatedAt: string;
}

interface BookingButtonsProps {
  className?: string;
  variant?: "default" | "compact" | "stacked";
  showQuoteButton?: boolean;
}

export function BookingButtons({ 
  className = "", 
  variant = "default",
  showQuoteButton = true 
}: BookingButtonsProps) {
  const { data: links, isLoading } = useQuery<BookingLinks>({
    queryKey: ["/api/booking-links"],
  });

  if (isLoading || !links) {
    return null;
  }

  const buttons = [];

  // Booking.com button
  if (links.showBookingButton && links.bookingUrl) {
    buttons.push(
      <Button 
        key="booking"
        asChild
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        <a 
          href={links.bookingUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2"
        >
          <Calendar className="w-4 h-4" />
          Prenota su Booking.com
        </a>
      </Button>
    );
  }

  // Airbnb button
  if (links.showAirbnbButton && links.airbnbUrl) {
    buttons.push(
      <Button 
        key="airbnb"
        asChild
        className="bg-pink-500 hover:bg-pink-600 text-white"
      >
        <a 
          href={links.airbnbUrl} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-2"
        >
          <Home className="w-4 h-4" />
          Prenota su Airbnb
        </a>
      </Button>
    );
  }

  // Quote button
  if (links.showQuoteButton && showQuoteButton) {
    buttons.push(
      <Button 
        key="quote"
        asChild
        variant="outline"
        className="border-green-500 text-green-600 hover:bg-green-50"
      >
        <Link href="/quote" className="flex items-center gap-2">
          <Send className="w-4 h-4" />
          Richiedi Preventivo
        </Link>
      </Button>
    );
  }

  if (buttons.length === 0) {
    return null;
  }

  const containerClasses = {
    default: `flex flex-wrap gap-3 ${className}`,
    compact: `flex gap-2 ${className}`,
    stacked: `flex flex-col gap-2 ${className}`
  };

  return (
    <div className={containerClasses[variant]}>
      {buttons}
    </div>
  );
}