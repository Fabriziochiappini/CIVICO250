import { useQuery } from "@tanstack/react-query";
import { useIsMobile } from "@/hooks/use-mobile";

interface SuperAdminSettings {
  bannerFooter?: string;
  bannerMidSite?: string;
  bannerMobileTop?: string;
  bannerMobileMid1?: string;
  bannerMobileMid2?: string;
  bannerMobileBottom?: string;
}

interface BannerDisplayProps {
  position: 'footer' | 'mid-site' | 'mobile-top' | 'mobile-mid1' | 'mobile-mid2' | 'mobile-bottom';
}

export function BannerDisplay({ position }: BannerDisplayProps) {
  const isMobile = useIsMobile();
  
  const { data: settings } = useQuery<SuperAdminSettings>({
    queryKey: ["/api/super-admin/settings"],
  });

  if (!settings) return null;

  let bannerContent = '';

  // Determina quale banner mostrare basato su posizione e device
  switch (position) {
    case 'footer':
      bannerContent = isMobile ? (settings.bannerMobileBottom || settings.bannerFooter || '') : (settings.bannerFooter || '');
      break;
    case 'mid-site':
      bannerContent = isMobile ? (settings.bannerMobileMid1 || settings.bannerMidSite || '') : (settings.bannerMidSite || '');
      break;
    case 'mobile-top':
      bannerContent = settings.bannerMobileTop || '';
      break;
    case 'mobile-mid1':
      bannerContent = settings.bannerMobileMid1 || '';
      break;
    case 'mobile-mid2':
      bannerContent = settings.bannerMobileMid2 || '';
      break;
    case 'mobile-bottom':
      bannerContent = settings.bannerMobileBottom || '';
      break;
  }

  // Non mostrare nulla se il banner non è configurato
  if (!bannerContent) return null;

  return (
    <div 
      className="banner-container"
      dangerouslySetInnerHTML={{ __html: bannerContent }}
    />
  );
}