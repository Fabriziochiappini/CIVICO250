import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export interface PricingData {
  id: number;
  roomId: number;
  season: string;
  pricePerNight: string;
  updatedAt: string;
  room: {
    id: number;
    name: string;
    slug: string;
  };
}

export function usePricing() {
  return useQuery<PricingData[]>({
    queryKey: ["/api/pricing"],
  });
}

export function useUpdatePricing() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ roomId, season, pricePerNight }: { 
      roomId: number; 
      season: string; 
      pricePerNight: string; 
    }) => {
      const response = await apiRequest(
        "PATCH",
        `/api/pricing/${roomId}/${season}`,
        { pricePerNight }
      );
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/pricing"] });
    },
  });
}

export function usePricingMap() {
  const { data: pricing } = usePricing();
  
  if (!pricing) return {};
  
  return pricing.reduce((acc, item) => {
    const key = `${item.room.slug}-${item.season}`;
    acc[key] = item.pricePerNight; // Keep as string to preserve range format
    return acc;
  }, {} as Record<string, string>);
}
