import { useQuery } from "@tanstack/react-query";

interface SuperAdminSettings {
  siteOffline: boolean;
  trackingCode?: string;
  bannerFooter?: string;
  bannerMidSite?: string;
  bannerMobileTop?: string;
  bannerMobileMid1?: string;
  bannerMobileMid2?: string;
  bannerMobileBottom?: string;
}

export function useOfflineStatus() {
  const { data: settings } = useQuery<SuperAdminSettings>({
    queryKey: ["/api/super-admin/settings"],
    refetchInterval: 30000, // Check every 30 seconds
  });

  return {
    isOffline: settings?.siteOffline || false,
    settings,
  };
}