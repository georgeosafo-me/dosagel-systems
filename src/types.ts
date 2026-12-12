export type ProductCategory =
  | 'All'
  | 'EdTech & Schools'
  | 'Ministry & Community'
  | 'Productivity & Mobile'
  | 'Retail & Commerce'
  | 'STEM Publishing & Media'
  | 'AI Innovations';

export type ProductStatus =
  | 'Production'
  | 'Live Platform'
  | 'Native Android'
  | 'Enterprise Ready';

export interface ProductFeature {
  title: string;
  detail: string;
}

export interface ProductScreenshot {
  src: string;
  caption: string;
}

export interface ProductItem {
  id: string;
  name: string;
  tagline: string;
  category: Exclude<ProductCategory, 'All'>;
  platforms: string[];
  status: ProductStatus;
  accentColor: string;
  gradientClass: string;
  badgeText: string;
  iconUrl?: string;
  screenshots?: ProductScreenshot[];
  summary: string;
  problemSolved: string;
  keyFeatures: ProductFeature[];
  techHighlights: string[];
  metrics: string[];
  liveUrl?: string;
  privacyUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  iconName: 'smartphone' | 'sparkles' | 'building' | 'shoppingBag' | 'bookOpen';
  accentClass: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface TrainingTrack {
  id: string;
  title: string;
  audience: string;
  duration: string;
  outcomes: string[];
}

export interface InquiryPreset {
  inquiryType:
    | 'Deploy Existing Product'
    | 'Custom Software Development'
    | 'AI Innovation & Training'
    | 'STEM Publishing & Animation';
  targetName: string;
}
