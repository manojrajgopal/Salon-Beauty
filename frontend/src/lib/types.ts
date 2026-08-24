// ============================================================
// Domain types — structured as if a real backend will follow.
// ============================================================

export type CategorySlug =
  | "hair"
  | "skin"
  | "spa"
  | "beauty"
  | "bridal"
  | "wellness";

export interface ServiceCategory {
  slug: CategorySlug;
  name: string;
  tagline: string;
  description: string;
  image: string;
  accentImage: string;
}

export interface Treatment {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug;
  shortDescription: string;
  description: string;
  duration: number; // minutes
  price: number; // in currency units
  image: string;
  gallery: string[];
  benefits: string[];
  process: { step: string; title: string; description: string }[];
  featured?: boolean;
  recommendedWith?: string[]; // treatment ids
  expertId?: string;
}

export interface Expert {
  id: string;
  slug: string;
  name: string;
  role: string;
  specialty: string;
  experience: number; // years
  bio: string;
  philosophy: string;
  image: string;
  portrait: string;
  certifications: string[];
  focus: CategorySlug[];
  socials: { label: string; href: string }[];
}

export interface Membership {
  id: string;
  name: string;
  price: number;
  cadence: "month" | "year";
  tagline: string;
  benefits: string[];
  featured?: boolean;
}

export interface Package {
  id: string;
  slug: string;
  name: string;
  category: CategorySlug | "signature";
  description: string;
  includes: string[];
  duration: number;
  price: number;
  originalPrice?: number;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  service: string;
  quote: string;
  rating: number;
  portrait: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: number;
  cover: string;
  content: { type: "p" | "h2" | "quote" | "image"; value: string }[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: CategorySlug;
  image: string;
  ratio: "portrait" | "landscape" | "square" | "tall";
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  discount: string;
  validUntil: string;
  image: string;
  tag: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  group: string;
}

export interface JobOpening {
  id: string;
  title: string;
  type: string;
  location: string;
  team: string;
  summary: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}
