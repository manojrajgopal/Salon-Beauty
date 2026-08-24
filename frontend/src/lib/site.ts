// ============================================================
// Site-wide configuration & navigation.
// ============================================================

export const site = {
  name: "Maison Luméa",
  shortName: "Luméa",
  tagline: "Salon · Spa · Beauty House",
  description:
    "Maison Luméa is a cinematic luxury salon, spa and beauty house — bespoke hair, clinical skin science, restorative spa rituals and couture beauty, composed for you.",
  url: "https://maisonlumea.com",
  email: "concierge@maisonlumea.com",
  phone: "+44 20 7946 0100",
  address: "18 Mount Row, Mayfair, London W1K",
  hours: [
    { day: "Mon – Wed", time: "09:00 – 19:00" },
    { day: "Thu – Fri", time: "09:00 – 21:00" },
    { day: "Saturday", time: "09:00 – 18:00" },
    { day: "Sunday", time: "By appointment" },
  ],
  socials: [
    { label: "Instagram", href: "#" },
    { label: "Pinterest", href: "#" },
    { label: "TikTok", href: "#" },
    { label: "Journal", href: "/journal" },
  ],
} as const;

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string; desc?: string }[];
}

export const navLinks: NavLink[] = [
  {
    label: "Experiences",
    href: "/services",
    children: [
      { label: "All Services", href: "/services", desc: "Explore the full house" },
      { label: "Hair Atelier", href: "/hair", desc: "Cut, colour & couture" },
      { label: "Skin Science", href: "/skin", desc: "Clinical-luxury facials" },
      { label: "The Spa", href: "/spa", desc: "Rituals for body & breath" },
      { label: "Beauty Studio", href: "/beauty", desc: "Makeup, lash & brow" },
      { label: "Bridal House", href: "/bridal", desc: "The day, choreographed" },
      { label: "Treatments", href: "/treatments", desc: "Every treatment, indexed" },
    ],
  },
  {
    label: "The House",
    href: "/about",
    children: [
      { label: "About", href: "/about", desc: "Our philosophy" },
      { label: "Experts", href: "/team", desc: "Meet the artists" },
      { label: "Gallery", href: "/gallery", desc: "The work" },
      { label: "Lookbook", href: "/lookbook", desc: "Seasonal editorial" },
      { label: "Journal", href: "/journal", desc: "Stories & science" },
      { label: "Careers", href: "/careers", desc: "Join the house" },
    ],
  },
  {
    label: "Membership",
    href: "/membership",
    children: [
      { label: "Membership", href: "/membership", desc: "Belong to the house" },
      { label: "Pricing", href: "/pricing", desc: "Every service & rate" },
      { label: "Packages", href: "/packages", desc: "Curated journeys" },
      { label: "Offers", href: "/offers", desc: "Seasonal invitations" },
    ],
  },
  { label: "Journal", href: "/journal" },
  { label: "Contact", href: "/contact" },
];

// Flat list for footer / sitemap / mobile
export const allRoutes = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Treatments", href: "/treatments" },
  { label: "Hair", href: "/hair" },
  { label: "Skin", href: "/skin" },
  { label: "Spa", href: "/spa" },
  { label: "Beauty", href: "/beauty" },
  { label: "Bridal", href: "/bridal" },
  { label: "Gallery", href: "/gallery" },
  { label: "Lookbook", href: "/lookbook" },
  { label: "Experts", href: "/team" },
  { label: "Pricing", href: "/pricing" },
  { label: "Membership", href: "/membership" },
  { label: "Packages", href: "/packages" },
  { label: "Offers", href: "/offers" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Journal", href: "/journal" },
  { label: "Booking", href: "/booking" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Careers", href: "/careers" },
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
];
