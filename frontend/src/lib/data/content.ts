import type {
  Testimonial,
  BlogPost,
  GalleryItem,
  FAQItem,
  JobOpening,
  TimeSlot,
} from "@/lib/types";
import { img } from "@/lib/images";

export const testimonials: Testimonial[] = [
  {
    id: "ts-1",
    name: "Amara Sinclair",
    location: "Notting Hill",
    service: "Signature Colour",
    quote:
      "I have never had colour that felt so completely mine. Six weeks on, it still looks like I stepped out yesterday.",
    rating: 5,
    portrait: img("portrait6", 900),
  },
  {
    id: "ts-2",
    name: "Priya Anand",
    location: "Kensington",
    service: "Bridal Suite",
    quote:
      "On the most emotional morning of my life, they held the calm. I felt like the most luminous version of myself.",
    rating: 5,
    portrait: img("portrait7", 900),
  },
  {
    id: "ts-3",
    name: "Elena Rossi",
    location: "Mayfair",
    service: "Signature Massage",
    quote:
      "Ninety minutes that reset an entire month. I walked out lighter than I have felt in years.",
    rating: 5,
    portrait: img("portrait6", 900),
  },
  {
    id: "ts-4",
    name: "Sara Whitmore",
    location: "Chelsea",
    service: "Cellular Glow Facial",
    quote:
      "The diagnostics changed how I see my own skin. This is skincare with actual intelligence behind it.",
    rating: 5,
    portrait: img("portrait7", 900),
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b-1",
    slug: "the-architecture-of-colour",
    title: "The Architecture of Colour",
    excerpt:
      "Why the most beautiful hair colour is the one you never notice — and the science of light that makes it possible.",
    category: "Hair",
    author: "Élise Moreau",
    authorRole: "Creative Colour Director",
    date: "2026-07-18",
    readTime: 6,
    cover: img("hair2", 1600),
    content: [
      { type: "p", value: "Colour is not a shade. It is the way light moves across a surface — and hair, unlike any canvas, is in constant motion." },
      { type: "h2", value: "Reading the light" },
      { type: "p", value: "Before a single strand is touched, we study your hair in three lights: natural, warm and cool. Each reveals a different undertone, and the truth lives somewhere between them." },
      { type: "quote", value: "The best colour is invisible. You see the person, glowing — never the technique." },
      { type: "image", value: img("hair3", 1400) },
      { type: "p", value: "This is why we hand-paint. A brush follows the eye; foils follow a formula. And beauty, in the end, is always led by the eye." },
    ],
  },
  {
    id: "b-2",
    slug: "skin-as-a-living-surface",
    title: "Skin as a Living Surface",
    excerpt:
      "A dermatologist's case for slowing down — and why the fastest route to great skin is patience.",
    category: "Skin",
    author: "Dr. Hana Köll",
    authorRole: "Aesthetic Dermatologist",
    date: "2026-06-30",
    readTime: 8,
    cover: img("skin1", 1600),
    content: [
      { type: "p", value: "We have been taught to attack skin — to strip, to peel, to force. But the skin is not an enemy. It is a living, adapting surface that responds far better to consistency than to aggression." },
      { type: "h2", value: "The barrier comes first" },
      { type: "p", value: "Every protocol we design begins by protecting the barrier. Without it, no active can do its work." },
      { type: "quote", value: "Results and pleasure are not opposites. The best treatment gives you both." },
      { type: "image", value: img("serum", 1400) },
      { type: "p", value: "Glow, it turns out, is mostly a well-supported barrier catching the light." },
    ],
  },
  {
    id: "b-3",
    slug: "the-ritual-of-rest",
    title: "The Ritual of Rest",
    excerpt:
      "Inside the spa philosophy that treats stillness as the most active ingredient of all.",
    category: "Spa",
    author: "Sofia Reyes",
    authorRole: "Head of Spa Therapies",
    date: "2026-06-12",
    readTime: 5,
    cover: img("spa1", 1600),
    content: [
      { type: "p", value: "In a culture that prizes doing, we have made an art of undoing. The signature massage is not a service you receive; it is a state you enter." },
      { type: "h2", value: "The parasympathetic shift" },
      { type: "p", value: "The moment the nervous system feels safe, everything changes — breath slows, tension releases, and the body remembers how to repair itself." },
      { type: "quote", value: "Glow is a nervous system that feels safe." },
      { type: "image", value: img("candle", 1400) },
      { type: "p", value: "That is why we build in arrival, breath and rest. The massage is only the middle of the story." },
    ],
  },
  {
    id: "b-4",
    slug: "the-modern-bride",
    title: "The Modern Bride, Unhurried",
    excerpt:
      "How to design a wedding-day look that feels like you — and a morning that feels like calm.",
    category: "Bridal",
    author: "Yuki Tanaka",
    authorRole: "Lead Makeup & Bridal Artist",
    date: "2026-05-28",
    readTime: 7,
    cover: img("bridal2", 1600),
    content: [
      { type: "p", value: "The most beautiful brides are not the most made-up. They are the most themselves, turned up by a single, luminous degree." },
      { type: "h2", value: "The trial removes the unknown" },
      { type: "p", value: "Every surprise we resolve at the trial is a surprise absent from the morning. That absence is the real luxury." },
      { type: "quote", value: "Makeup should let you recognise yourself, only more so." },
      { type: "image", value: img("bridalglow", 1400) },
      { type: "p", value: "Choreograph the timeline, and the day gives you back the one thing you cannot buy more of: presence." },
    ],
  },
  {
    id: "b-5",
    slug: "beauty-begins-beneath",
    title: "Beauty Begins Beneath the Surface",
    excerpt:
      "The case for treating the nervous system as a beauty organ — breath, drainage and the visible glow of calm.",
    category: "Wellness",
    author: "Nadia Obi",
    authorRole: "Wellness & Scalp Therapist",
    date: "2026-05-09",
    readTime: 6,
    cover: img("spa4", 1600),
    content: [
      { type: "p", value: "We spend fortunes on the surface and pennies on the source. Yet the clearest skin and the brightest eyes belong to those who have learned to breathe." },
      { type: "h2", value: "Drainage you can see" },
      { type: "p", value: "Lymphatic therapy offers a rare thing in wellness — a result visible in the mirror the very same hour." },
      { type: "quote", value: "The body already knows how to heal. We only remove what's in the way." },
      { type: "image", value: img("spa3", 1400) },
      { type: "p", value: "Beauty, in the end, is a body that feels safe enough to glow." },
    ],
  },
];

export const galleryItems: GalleryItem[] = [
  { id: "g-1", title: "Molten Copper", category: "hair", image: img("hair1", 900), ratio: "portrait" },
  { id: "g-2", title: "Quiet Hour", category: "spa", image: img("spa1", 900), ratio: "landscape" },
  { id: "g-3", title: "Lit From Within", category: "skin", image: img("skin1", 900), ratio: "tall" },
  { id: "g-4", title: "Editorial Kohl", category: "beauty", image: img("makeup1", 900), ratio: "square" },
  { id: "g-5", title: "The Veil", category: "bridal", image: img("bridal1", 900), ratio: "portrait" },
  { id: "g-6", title: "Basalt", category: "spa", image: img("stones", 900), ratio: "landscape" },
  { id: "g-7", title: "Liquid Glass", category: "hair", image: img("hair3", 900), ratio: "square" },
  { id: "g-8", title: "Serum Study", category: "skin", image: img("serum", 900), ratio: "portrait" },
  { id: "g-9", title: "Bridal Glow", category: "bridal", image: img("bridalglow", 900), ratio: "tall" },
  { id: "g-10", title: "Bare Luminous", category: "beauty", image: img("beauty1", 900), ratio: "portrait" },
  { id: "g-11", title: "Warm Stillness", category: "spa", image: img("candle", 900), ratio: "square" },
  { id: "g-12", title: "The Cut", category: "hair", image: img("hairstyle", 900), ratio: "landscape" },
  { id: "g-13", title: "Skin Ritual", category: "skin", image: img("facial", 900), ratio: "portrait" },
  { id: "g-14", title: "Soft Focus", category: "beauty", image: img("lips", 900), ratio: "square" },
  { id: "g-15", title: "First Light", category: "bridal", image: img("bridal3", 900), ratio: "tall" },
  { id: "g-16", title: "Atelier", category: "hair", image: img("hair4", 900), ratio: "portrait" },
];

export const faqs: FAQItem[] = [
  { group: "Booking", question: "How far in advance should I book?", answer: "For weekends and with senior team members, we recommend two to three weeks. Weekday mornings are often available within days. Members enjoy a priority booking window." },
  { group: "Booking", question: "What is your cancellation policy?", answer: "We ask for 48 hours' notice to rearrange without charge. Within 48 hours, 50% of the service value is retained; for no-shows, the full value applies." },
  { group: "Booking", question: "Can I request a specific expert?", answer: "Always. You can select your preferred expert during booking, and we will do everything possible to honour it. If they are unavailable, we will suggest an equally matched colleague." },
  { group: "Visit", question: "What should I do before a facial?", answer: "Arrive with clean, product-free skin if possible, and pause retinols or acids for 48 hours beforehand. We will guide you on the rest during your diagnostic." },
  { group: "Visit", question: "Do you offer consultations?", answer: "Yes. Complimentary 20-minute consultations are available for colour, skin and bridal services, in person or by video." },
  { group: "Visit", question: "Is there parking or transport nearby?", answer: "Valet is available on request. We are a four-minute walk from the underground and offer bicycle storage in our courtyard." },
  { group: "Membership", question: "Can I pause my membership?", answer: "Essence and Atelier memberships can be paused once per year for up to two months. Unused signature treatments roll for 60 days." },
  { group: "Membership", question: "Are treatments transferable?", answer: "Maison members receive guest passes each season. Essence and Atelier treatments are personal, though retail discounts extend to gifts." },
  { group: "Products", question: "Do you sell the products you use?", answer: "Yes. Everything we use is available in our retail library, and members receive a standing discount. We never recommend what we would not use ourselves." },
  { group: "Products", question: "Are your products cruelty-free?", answer: "Every brand we carry is cruelty-free, and the majority are vegan. We are happy to build an entirely vegan protocol on request." },
];

export const jobOpenings: JobOpening[] = [
  { id: "j-1", title: "Senior Colourist", type: "Full-time", location: "London — Mayfair", team: "Hair Atelier", summary: "Lead bespoke colour compositions for a discerning clientele, mentored by our Creative Colour Director." },
  { id: "j-2", title: "Aesthetician", type: "Full-time", location: "London — Mayfair", team: "Skin Science", summary: "Deliver diagnostic-led facials and clinical treatments within a results-driven, ritual-rich environment." },
  { id: "j-3", title: "Spa Therapist", type: "Full-time / Part-time", location: "London — Mayfair", team: "The Spa", summary: "Provide adaptive bodywork and lead guests through our signature spa journeys." },
  { id: "j-4", title: "Guest Experience Host", type: "Full-time", location: "London — Mayfair", team: "Front of House", summary: "Be the first and last impression of the house — orchestrating arrivals, rhythm and warmth." },
  { id: "j-5", title: "Bridal Coordinator", type: "Contract", location: "Hybrid", team: "Bridal House", summary: "Choreograph bridal timelines and hold the calm across the most important mornings of our clients' lives." },
];

export const timeSlots: TimeSlot[] = [
  { time: "09:00", available: true },
  { time: "09:45", available: true },
  { time: "10:30", available: false },
  { time: "11:15", available: true },
  { time: "12:00", available: true },
  { time: "13:30", available: false },
  { time: "14:15", available: true },
  { time: "15:00", available: true },
  { time: "15:45", available: true },
  { time: "16:30", available: false },
  { time: "17:15", available: true },
  { time: "18:00", available: true },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
