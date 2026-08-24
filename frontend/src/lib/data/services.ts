import type { ServiceCategory, Treatment } from "@/lib/types";
import { img } from "@/lib/images";

export const categories: ServiceCategory[] = [
  {
    slug: "hair",
    name: "Hair Atelier",
    tagline: "Cut, colour & couture styling",
    description:
      "An atelier where architecture meets emotion. Our colourists and cutters compose hair like fabric — tailored to bone structure, movement and light.",
    image: img("hair1", 1400),
    accentImage: img("hair3", 900),
  },
  {
    slug: "skin",
    name: "Skin Science",
    tagline: "Clinical-luxury facial artistry",
    description:
      "Where dermatological precision meets ritual. Diagnostics, active formulations and hands trained to read skin as a living surface.",
    image: img("skin1", 1400),
    accentImage: img("serum", 900),
  },
  {
    slug: "spa",
    name: "The Spa",
    tagline: "Rituals for body & breath",
    description:
      "A suspended hour. Warmth, weight and slowness — bodywork designed to move you from doing into simply being.",
    image: img("spa1", 1400),
    accentImage: img("stones", 900),
  },
  {
    slug: "beauty",
    name: "Beauty Studio",
    tagline: "Makeup, lash & brow design",
    description:
      "Editorial artistry made wearable. From barely-there luminosity to full couture — beauty composed for your face, not a formula.",
    image: img("makeup1", 1400),
    accentImage: img("lips", 900),
  },
  {
    slug: "bridal",
    name: "Bridal House",
    tagline: "The day, choreographed",
    description:
      "A season of preparation distilled into one luminous morning. Trials, timelines and a team that stays until the veil lifts.",
    image: img("bridal1", 1400),
    accentImage: img("bridal2", 900),
  },
  {
    slug: "wellness",
    name: "Wellness",
    tagline: "Longevity & inner glow",
    description:
      "Beauty that begins beneath the surface — breathwork, lymphatic therapy and rituals tuned to your nervous system.",
    image: img("spa4", 1400),
    accentImage: img("candle", 900),
  },
];

export const treatments: Treatment[] = [
  {
    id: "t-signature-colour",
    slug: "signature-colour",
    name: "Signature Colour Composition",
    category: "hair",
    shortDescription: "Bespoke, light-mapped colour built strand by strand.",
    description:
      "A fully bespoke colour designed around how light moves across your face. We map tone, depth and dimension to your natural pigment, then hand-paint for a result that grows out like it was always yours.",
    duration: 180,
    price: 320,
    image: img("hair2", 1400),
    gallery: [img("hair1", 1000), img("hair3", 1000), img("hairstyle", 1000)],
    benefits: [
      "Custom pigment mapped to skin tone",
      "Grow-out designed to stay elegant",
      "Bond-protecting technology",
      "Gloss & tone finishing ritual",
    ],
    process: [
      { step: "01", title: "Light reading", description: "We study your hair in natural and warm light to map undertone and reflect." },
      { step: "02", title: "Formulation", description: "A pigment recipe is composed by hand, blended for you alone." },
      { step: "03", title: "Application", description: "Freehand painting and placement for dimensional, lived-in depth." },
      { step: "04", title: "Finishing", description: "Gloss, tone and a cut refresh to seal the composition." },
    ],
    featured: true,
    recommendedWith: ["t-scalp-ritual", "t-gloss"],
    expertId: "e-elise",
  },
  {
    id: "t-precision-cut",
    slug: "precision-cut",
    name: "Architectural Precision Cut",
    category: "hair",
    shortDescription: "A cut engineered to your bone structure and movement.",
    description:
      "Not a style you maintain — a shape that moves with you. Our cutters work to the millimetre, balancing weight and fall so your hair looks intentional the moment you leave and every morning after.",
    duration: 90,
    price: 180,
    image: img("hair4", 1400),
    gallery: [img("hairstyle", 1000), img("hair2", 1000)],
    benefits: ["Face-framing architecture", "Low-effort daily styling", "Consultation-led shape", "Finish & styling lesson"],
    process: [
      { step: "01", title: "Consultation", description: "Lifestyle, texture and maintenance appetite guide the shape." },
      { step: "02", title: "Sculpting", description: "Dry and wet cutting to read natural fall." },
      { step: "03", title: "Refinement", description: "Detailing around the face and nape for balance." },
      { step: "04", title: "Styling lesson", description: "We teach you to recreate it at home." },
    ],
    recommendedWith: ["t-signature-colour"],
    expertId: "e-marco",
  },
  {
    id: "t-gloss",
    slug: "luminous-gloss",
    name: "Luminous Gloss Treatment",
    category: "hair",
    shortDescription: "Liquid-glass shine and tonal refresh in an hour.",
    description:
      "A translucent veil of shine that revives tone and seals the cuticle. The fastest way to look like you just left the chair — mirror-clear reflect, softer feel, richer colour.",
    duration: 45,
    price: 95,
    image: img("hair3", 1400),
    gallery: [img("hair1", 1000)],
    benefits: ["Instant mirror shine", "Tone correction", "Cuticle seal", "Colour longevity"],
    process: [
      { step: "01", title: "Cleanse", description: "A clarifying wash to prepare the cuticle." },
      { step: "02", title: "Gloss", description: "Translucent tone applied root to tip." },
      { step: "03", title: "Set", description: "Processed under gentle warmth." },
      { step: "04", title: "Finish", description: "Blow-out to reveal the shine." },
    ],
    expertId: "e-elise",
  },
  {
    id: "t-scalp-ritual",
    slug: "scalp-ritual",
    name: "Restorative Scalp Ritual",
    category: "hair",
    shortDescription: "A meditative scalp detox and micro-circulation massage.",
    description:
      "Healthy hair is grown, not bought. This ritual detoxifies the scalp, stimulates circulation and rebalances the follicle environment through warm oils and a 20-minute pressure massage.",
    duration: 60,
    price: 120,
    image: img("spa2", 1400),
    gallery: [img("oil", 1000), img("spa3", 1000)],
    benefits: ["Scalp detox", "Circulation boost", "Follicle rebalancing", "Deep relaxation"],
    process: [
      { step: "01", title: "Analysis", description: "Scalp mapping under magnification." },
      { step: "02", title: "Exfoliation", description: "Gentle enzymatic clearing of buildup." },
      { step: "03", title: "Massage", description: "Warm-oil pressure-point massage." },
      { step: "04", title: "Nourish", description: "A treatment mask sealed with steam." },
    ],
    expertId: "e-nadia",
  },
  {
    id: "t-glow-facial",
    slug: "glow-facial",
    name: "Cellular Glow Facial",
    category: "skin",
    shortDescription: "Diagnostic-led resurfacing for lit-from-within skin.",
    description:
      "A results-driven facial that begins with digital skin diagnostics. We layer gentle acids, LED and lymphatic massage to resurface, de-puff and flood the skin with active hydration.",
    duration: 75,
    price: 210,
    image: img("skin1", 1400),
    gallery: [img("facial", 1000), img("skin3", 1000), img("serum", 1000)],
    benefits: ["Digital skin analysis", "Gentle resurfacing", "LED light therapy", "Lymphatic de-puffing"],
    process: [
      { step: "01", title: "Diagnose", description: "Digital imaging reads hydration, texture and tone." },
      { step: "02", title: "Prepare", description: "Double cleanse and enzymatic softening." },
      { step: "03", title: "Treat", description: "Tailored actives, LED and massage." },
      { step: "04", title: "Seal", description: "Barrier-supporting layers and SPF." },
    ],
    featured: true,
    recommendedWith: ["t-microneedle", "t-scalp-ritual"],
    expertId: "e-dr-hana",
  },
  {
    id: "t-microneedle",
    slug: "collagen-microneedling",
    name: "Collagen Microneedling",
    category: "skin",
    shortDescription: "Precision induction therapy for firmness and texture.",
    description:
      "A clinical treatment that triggers your skin's own collagen response. Fine-channel induction refines texture, softens scarring and rebuilds firmness over a guided course.",
    duration: 90,
    price: 340,
    image: img("skin2", 1400),
    gallery: [img("skin1", 1000), img("serum", 1000)],
    benefits: ["Collagen stimulation", "Texture refinement", "Scar softening", "Serum infusion"],
    process: [
      { step: "01", title: "Consult", description: "Medical history and skin goals reviewed." },
      { step: "02", title: "Numb", description: "A comfort layer applied and settled." },
      { step: "03", title: "Induction", description: "Depth-controlled micro-channelling." },
      { step: "04", title: "Recover", description: "Peptide infusion and calming mask." },
    ],
    expertId: "e-dr-hana",
  },
  {
    id: "t-signature-massage",
    slug: "signature-massage",
    name: "Luméa Signature Massage",
    category: "spa",
    shortDescription: "Full-body bespoke bodywork tuned to your nervous system.",
    description:
      "Ninety minutes composed for your body on the day. Pressure, pace and warmth adapt in real time — a treatment that moves you from tension into deep parasympathetic calm.",
    duration: 90,
    price: 250,
    image: img("spa1", 1400),
    gallery: [img("spa3", 1000), img("stones", 1000), img("candle", 1000)],
    benefits: ["Fully bespoke pressure", "Aromatherapy blend", "Warm-stone option", "Nervous-system reset"],
    process: [
      { step: "01", title: "Arrival", description: "Foot ritual, tea and intention setting." },
      { step: "02", title: "Attune", description: "Breathwork to settle the nervous system." },
      { step: "03", title: "Bodywork", description: "Adaptive full-body massage." },
      { step: "04", title: "Rest", description: "Grounding and a slow return." },
    ],
    featured: true,
    recommendedWith: ["t-glow-facial", "t-scalp-ritual"],
    expertId: "e-sofia",
  },
  {
    id: "t-hot-stone",
    slug: "warm-stone-journey",
    name: "Warm Stone Journey",
    category: "spa",
    shortDescription: "Basalt warmth that melts holding patterns.",
    description:
      "Heated basalt stones carry warmth deep into the muscle, releasing what talking never could. A slow, enveloping ritual designed for total surrender.",
    duration: 75,
    price: 220,
    image: img("stones", 1400),
    gallery: [img("spa2", 1000), img("candle", 1000)],
    benefits: ["Deep muscle warmth", "Tension release", "Improved circulation", "Profound calm"],
    process: [
      { step: "01", title: "Warm", description: "Stones brought to therapeutic temperature." },
      { step: "02", title: "Place", description: "Strategic placement along energy lines." },
      { step: "03", title: "Work", description: "Gliding stone massage." },
      { step: "04", title: "Cocoon", description: "Wrapped rest to integrate." },
    ],
    expertId: "e-sofia",
  },
  {
    id: "t-couture-makeup",
    slug: "couture-makeup",
    name: "Couture Makeup Design",
    category: "beauty",
    shortDescription: "Editorial artistry composed for your features.",
    description:
      "For the evening that matters. A makeup artist reads your features, the light and the occasion to build a look that photographs beautifully and lasts until the last dance.",
    duration: 60,
    price: 160,
    image: img("makeup1", 1400),
    gallery: [img("makeup2", 1000), img("beauty1", 1000), img("lips", 1000)],
    benefits: ["Feature-mapped artistry", "Long-wear formulas", "Photo-ready finish", "Application guidance"],
    process: [
      { step: "01", title: "Brief", description: "Occasion, outfit and mood defined." },
      { step: "02", title: "Prep", description: "Skin primed for longevity." },
      { step: "03", title: "Design", description: "Look built in editorial layers." },
      { step: "04", title: "Set", description: "Locked for all-night wear." },
    ],
    expertId: "e-yuki",
  },
  {
    id: "t-lash-brow",
    slug: "lash-brow-design",
    name: "Lash & Brow Architecture",
    category: "beauty",
    shortDescription: "Framing the eye with lift, tint and shape.",
    description:
      "The frame that changes everything. We lift and tint lashes, then map and sculpt brows to your bone structure for wide-awake, effortless definition.",
    duration: 60,
    price: 110,
    image: img("beauty2", 1400),
    gallery: [img("beauty1", 1000), img("makeup2", 1000)],
    benefits: ["Lash lift & tint", "Brow mapping", "Bespoke shaping", "Low-maintenance result"],
    process: [
      { step: "01", title: "Map", description: "Brow architecture measured to your face." },
      { step: "02", title: "Lift", description: "Lashes lifted from the root." },
      { step: "03", title: "Tint", description: "Custom-blended tone applied." },
      { step: "04", title: "Refine", description: "Shaping and finishing detail." },
    ],
    expertId: "e-yuki",
  },
  {
    id: "t-bridal-trial",
    slug: "bridal-trial",
    name: "Bridal Trial & Design",
    category: "bridal",
    shortDescription: "The rehearsal that removes every unknown.",
    description:
      "A relaxed two-hour session to design and photograph your complete bridal look. We refine hair and makeup together so the morning itself holds no surprises — only calm.",
    duration: 120,
    price: 280,
    image: img("bridal2", 1400),
    gallery: [img("bridal1", 1000), img("bridal3", 1000), img("bridalglow", 1000)],
    benefits: ["Full look design", "Photo test", "Timeline planning", "Product list to keep"],
    process: [
      { step: "01", title: "Vision", description: "Inspiration, dress and venue reviewed." },
      { step: "02", title: "Trial", description: "Complete hair and makeup created." },
      { step: "03", title: "Test", description: "Photographed in different light." },
      { step: "04", title: "Plan", description: "Morning timeline and notes locked." },
    ],
    featured: true,
    expertId: "e-yuki",
  },
  {
    id: "t-breath-lymph",
    slug: "breath-lymphatic",
    name: "Breath & Lymphatic Therapy",
    category: "wellness",
    shortDescription: "Drainage and breathwork for a sculpted, calm glow.",
    description:
      "A dual therapy pairing guided breathwork with manual lymphatic drainage. The result is visible — reduced puffiness, brighter skin — and felt, in a quieted mind.",
    duration: 70,
    price: 190,
    image: img("spa4", 1400),
    gallery: [img("spa3", 1000), img("candle", 1000)],
    benefits: ["Lymphatic drainage", "Guided breathwork", "Visible de-puffing", "Nervous-system calm"],
    process: [
      { step: "01", title: "Settle", description: "Grounding and breath assessment." },
      { step: "02", title: "Breathe", description: "Guided cycles to open the system." },
      { step: "03", title: "Drain", description: "Manual lymphatic massage." },
      { step: "04", title: "Integrate", description: "Rest and hydration ritual." },
    ],
    expertId: "e-nadia",
  },
];

export function getTreatment(slug: string): Treatment | undefined {
  return treatments.find((t) => t.slug === slug);
}
export function getCategory(slug: string): ServiceCategory | undefined {
  return categories.find((c) => c.slug === slug);
}
export function treatmentsByCategory(cat: string): Treatment[] {
  return treatments.filter((t) => t.category === cat);
}
export function featuredTreatments(): Treatment[] {
  return treatments.filter((t) => t.featured);
}
