export type ProductCategory =
  | 'All'
  | 'EdTech & Schools'
  | 'Ministry & Community'
  | 'Productivity & Mobile'
  | 'Retail & Commerce'
  | 'STEM Publishing & Media'
  | 'AI & Automation';

export type ProductStatus =
  | 'Production'
  | 'Live Cloud'
  | 'Native Android'
  | 'Enterprise Suite'
  | 'For Sale / Licensing';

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
  monogram: string;
  monogramTone: string;
  iconUrl?: string;
  screenshots?: ProductScreenshot[];
  summary: string;
  problemSolved: string;
  keyFeatures: ProductFeature[];
  techHighlights: string[];
  metrics: string[];
  liveUrl?: string;
  privacyUrl?: string;
  featuredOnHome?: boolean;
  ctaLabel?: string;
}

export interface ServiceItem {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  idealFor: string;
}

export interface TrainingModule {
  title: string;
  summary: string;
}

export interface TrainingTrack {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  audience: string;
  format: string;
  overview: string;
  modules: TrainingModule[];
  outcomes: string[];
}

export interface InquiryPreset {
  inquiryType:
    | 'Deploy Existing Product'
    | 'Custom Software Engineering'
    | 'Dosagel Training & Enablement'
    | 'STEM Publishing & Media';
  targetName: string;
}
