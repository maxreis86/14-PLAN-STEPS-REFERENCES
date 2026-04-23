export type PhotoUsage =
  | 'hero'
  | 'historia'
  | 'pre-wedding'
  | 'couple-subject-anywhere';

export interface CouplePhoto {
  url: string;
  allowedUses: PhotoUsage[];
}

export interface Vendor {
  name: string;
  instagram: string;
  role: string;
}

export interface Padrinho {
  name: string;
}

export interface NavItem {
  anchor: string;
  label: string;
  mobileOnly?: boolean;
  desktopOnly?: boolean;
  primary?: boolean;
}

export type CarouselProgressMode = 'named' | 'dots' | 'numbers';
export type CarouselPeek = 'sm' | 'md' | 'lg';
