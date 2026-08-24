// ============================================================
// Centralized image sources.
// All remote imagery lives here so real assets can be swapped
// in without touching a single component.
// Uses Unsplash's stable CDN with explicit crop + quality params.
// ============================================================

const P = "https://images.unsplash.com/photo-";

/** Build a sized, cropped Unsplash URL from a photo id. */
export function u(id: string, w = 1600, h?: number): string {
  const base = `${P}${id}?auto=format&fit=crop&q=80&w=${w}`;
  return h ? `${base}&h=${h}` : base;
}

// Curated, cohesive palette of beauty / spa / editorial imagery.
export const IMG = {
  // Interiors & atmosphere
  interior1: "1560066984-138dadb4c035",
  interior2: "1600948836101-f9ffda59d250",
  interior3: "1633681926022-84c23e8cb2d6",
  atmosphere1: "1540555700478-4be289fbecef",
  atmosphere2: "1522337360788-8b13dee7a37e",
  // Spa & wellness
  spa1: "1544161515-4ab6ce6db874",
  spa2: "1600334129128-685c5582fd35",
  spa3: "1596178065887-1198b6148b2b",
  spa4: "1610555356070-d0efb6505f81",
  stones: "1519823551278-64ac92734fb1",
  candle: "1602874801007-bd458bb1b8b6",
  // Skin & face
  skin1: "1570172619644-dfd03ed5d881",
  skin2: "1512290923902-8a9f81dc236c",
  skin3: "1616394584738-fc6e612e71b9",
  facial: "1508184964240-ee96bb9677a7",
  serum: "1620916566398-39f1143ab7be",
  // Hair
  hair1: "1560869713-7d0a29430803",
  hair2: "1522337094846-8a818192de1f",
  hair3: "1580618672591-eb180b1a973f",
  hair4: "1595475207225-428b62bda831",
  hairstyle: "1519699047748-de8e457a634e",
  // Beauty & makeup
  makeup1: "1487412720507-e7ab37603c6f",
  makeup2: "1503236823255-94609f598e71",
  beauty1: "1457972729786-0411a3b2b626",
  beauty2: "1583001931096-959e9a1a6223",
  lips: "1512496015851-a90fb38ba796",
  // Bridal
  bridal1: "1519741497674-611481863552",
  bridal2: "1594552072238-b8a33785b261",
  bridal3: "1606216794074-735e91aa2c92",
  bridalglow: "1613145997970-db84a7975fbb",
  // Portraits (experts / testimonials)
  portrait1: "1494790108377-be9c29b29330",
  portrait2: "1544005313-94ddf0286df2",
  portrait3: "1438761681033-6461ffad8d80",
  portrait4: "1500648767791-00dcc994a43e",
  portrait5: "1534528741775-53994a69daeb",
  portrait6: "1508214751196-bcfd4ca60f91",
  portrait7: "1531123897727-8f129e1688ce",
  portrait8: "1489424731084-a5d8b219a5bb",
  // Textures & products
  texture1: "1620331311520-246422fd82f9",
  texture2: "1608248543803-ba4f8c70ae0b",
  product1: "1591019479261-1a103585c559",
  product2: "1571781926291-c477ebfd024b",
  oil: "1608571423902-eed4a5ad8108",
  // Editorial
  editorial1: "1524504388940-b1c1722653e1",
  editorial2: "1526045478516-99145907023c",
  editorial3: "1515372039744-b8f02a3ae446",
} as const;

export type ImageKey = keyof typeof IMG;

/** Semantic accessor: img("spa1", 1200) */
export function img(key: ImageKey, w = 1600, h?: number): string {
  return u(IMG[key], w, h);
}
