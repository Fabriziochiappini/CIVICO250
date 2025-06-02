import { Button } from "./ui/button";
import { Calendar, Home } from "lucide-react";

interface Room {
  bookingUrl?: string;
  airbnbUrl?: string;
}

interface BookingButtonsProps {
  room: Room;
  className?: string;
  variant?: "default" | "compact" | "stacked";
}

export function BookingButtons({ 
  room,
  className = "", 
  variant = "default" 
}: BookingButtonsProps) {
  if (!room) {
    return null;
  }

  const buttons = [];

  // Booking.com button
  if (room.bookingUrl) {
    buttons.push(
      <Button 
        key="booking"
        asChild
        className="bg-blue-600 hover:bg-blue-700 text-white"
      >
        <a 
          href={room.bookingUrl} 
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
  if (room.airbnbUrl) {
    buttons.push(
      <Button 
        key="airbnb"
        asChild
        className="bg-pink-500 hover:bg-pink-600 text-white"
      >
        <a 
          href={room.airbnbUrl} 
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

  if (buttons.length === 0) {
    return (
      <div className={`text-center p-4 bg-muted rounded-lg ${className}`}>
        <p className="text-muted-foreground">
          I link di prenotazione per questa camera saranno disponibili a breve.
        </p>
      </div>
    );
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