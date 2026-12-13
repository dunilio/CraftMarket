import type { Category, Product } from "@/types/marketplace";

export const CATEGORIES: Category[] = [
  "Ceramics",
  "Textiles",
  "Woodwork",
  "Jewelry",
  "Paper & Print",
];

export const PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Speckled Stoneware Pour-Over Set",
    category: "Ceramics",
    price: 54,
    badge: "Bestseller",
    materials: "High-fire speckled stoneware clay, food-safe matte oat glaze",
    dimensions: "14 cm x 12 cm (450 ml carafe)",
    leadTime: "Ready to ship in 1-2 days",
    description:
      "Wheel-thrown ceramic dripper paired with a ribbed serving carafe. Retains heat evenly for clean, aromatic morning brews.",
    imageUrl: "/images/product-1-pour-over.jpg",
    imageAlt: "Handmade speckled ceramic coffee pour-over dripper and cups on studio table",
  },
  {
    id: 2,
    title: "Handwoven Raw Linen Table Runner",
    category: "Textiles",
    price: 42,
    badge: "Eco-Friendly",
    materials: "100% unbleached European flax linen, botanical walnut dye",
    dimensions: "220 cm x 42 cm",
    leadTime: "Made to order in 3 days",
    description:
      "Loom-woven table runner with hand-knotted fringe and subtle terracotta stripe detailing.",
    imageUrl: "/images/product-2-linen-runner.jpg",
    imageAlt: "Folded natural beige handwoven linen table runner with subtle terracotta stripes",
  },
  {
    id: 3,
    title: "Walnut End-Grain Serving Board",
    category: "Woodwork",
    price: 68,
    badge: "Small Batch",
    materials: "Reclaimed fallen walnut wood, organic beeswax and mineral oil finish",
    dimensions: "38 cm x 24 cm x 2.5 cm",
    leadTime: "Ready to ship in 1-2 days",
    description:
      "Precision-joined walnut board salvaged from wind-fallen timber, finished with natural beeswax for serving bread and cheeses.",
    imageUrl: "/images/product-3-walnut-board.jpg",
    imageAlt: "Rich dark walnut wooden serving board with smooth beveled edges",
  },
  {
    id: 4,
    title: "Hammered Brass Botanical Drop Earrings",
    category: "Jewelry",
    price: 34,
    badge: "New",
    materials: "Recycled jeweler's brass, 14k gold-filled hypoallergenic ear wires",
    dimensions: "4.2 cm drop length",
    leadTime: "Ready to ship in 1 day",
    description:
      "Lightweight hand-forged leaf silhouettes textured with a chasing hammer to catch warm light with every movement.",
    imageUrl: "/images/product-4-brass-earrings.jpg",
    imageAlt: "Pair of minimalist hammered gold-toned brass leaf drop earrings",
  },
  {
    id: 5,
    title: "Botanical Linocut Relief Print",
    category: "Paper & Print",
    price: 29,
    badge: "Small Batch",
    materials: "300 gsm recycled cotton rag archival paper, soy-based charcoal ink",
    dimensions: "30 cm x 40 cm (unframed)",
    leadTime: "Ships flat in 2 days",
    description:
      "Hand-carved linoleum block print depicting wild steppe herbs. Signed, numbered, and pulled in an edition of 40.",
    imageUrl: "/images/product-5-linocut-print.jpg",
    imageAlt: "Minimalist framed botanical linocut print on textured cotton paper",
  },
  {
    id: 6,
    title: "Terracotta Ribbed Matcha Bowl (Chawan)",
    category: "Ceramics",
    price: 46,
    materials: "Iron-rich red stoneware, ash-white mineral glaze",
    dimensions: "12.5 cm diameter x 7.5 cm height",
    leadTime: "Ready to ship in 1-2 days",
    description:
      "Ergonomic carved exterior grooves provide a secure grip while whisking matcha, paired with a smooth pouring spout.",
    imageUrl: "/images/product-6-matcha-bowl.jpg",
    imageAlt: "Handcrafted terracotta and cream ceramic matcha bowl",
  },
  {
    id: 7,
    title: "Merino Wool Chunky Throw Blanket",
    category: "Textiles",
    price: 115,
    badge: "Bestseller",
    materials: "100% ethically sheared undyed merino wool",
    dimensions: "130 cm x 170 cm",
    leadTime: "Made to order in 4-5 days",
    description:
      "Breathable, temperature-regulating knit throw in warm oatmeal tones, finished with reinforced selvedge edges.",
    imageUrl: "/images/product-7-merino-blanket.jpg",
    imageAlt: "Soft cream knitted merino wool throw blanket folded on studio surface",
  },
  {
    id: 8,
    title: "Carved Ash Wood Pour-Over Stand",
    category: "Woodwork",
    price: 58,
    badge: "Eco-Friendly",
    materials: "FSC-certified salvaged European ash wood, solid brass thumbscrews",
    dimensions: "16 cm x 18 cm x 24 cm",
    leadTime: "Ready to ship in 2 days",
    description:
      "Adjustable-height coffee brewing stand engineered with mortise-and-tenon joinery and zero-VOC plant oil finish.",
    imageUrl: "/images/product-8-ash-stand.jpg",
    imageAlt: "Minimalist light ash wood coffee pour-over stand with ceramic dripper",
  },
  {
    id: 9,
    title: "Sterling Silver Pebble Stacking Rings (Set of 3)",
    category: "Jewelry",
    price: 62,
    badge: "Bestseller",
    materials: "925 recycled sterling silver",
    dimensions: "1.8 mm band width each (Sizes 5-10)",
    leadTime: "Made to size in 2 days",
    description:
      "Three organic textured silver bands forged individually so they nest together or wear cleanly across separate fingers.",
    imageUrl: "/images/product-9-silver-rings.jpg",
    imageAlt: "Three delicate textured sterling silver stacking rings on stone display",
  },
  {
    id: 10,
    title: "Coptic-Stitched Linen Sketchbook",
    category: "Paper & Print",
    price: 26,
    badge: "Eco-Friendly",
    materials: "Unbleached linen boards, 140 gsm 100% recycled paper (160 pages)",
    dimensions: "15 cm x 21 cm (A5)",
    leadTime: "Ready to ship in 1 day",
    description:
      "Hand-sewn exposed spine binding allows the sketchbook to open completely flat at 180 degrees on any studio desk.",
    imageUrl: "/images/product-10-sketchbook.jpg",
    imageAlt: "Handbound linen hardcover sketchbook with exposed stitched spine",
  },
  {
    id: 11,
    title: "Minimalist Bud Vase Trio",
    category: "Ceramics",
    price: 39,
    badge: "New",
    materials: "Porcelain and buff stoneware, satin mineral glazes",
    dimensions: "Heights: 9 cm, 12 cm, 15 cm",
    leadTime: "Ready to ship in 1-2 days",
    description:
      "Three complementary silhouettes designed for single dried stems, eucalyptus sprigs, or fresh garden cuttings.",
    imageUrl: "/images/product-11-bud-vases.jpg",
    imageAlt: "Set of three small neutral ceramic bud vases with dried stems",
  },
  {
    id: 12,
    title: "Natural Indigo Shibori Cushion Cover",
    category: "Textiles",
    price: 36,
    materials: "Organic cotton canvas, plant-based fermented indigo dye",
    dimensions: "45 cm x 45 cm (hidden zipper)",
    leadTime: "Ready to ship in 2 days",
    description:
      "Hand-folded and resist-dyed in small plant-indigo batches so every cushion cover carries an unrepeatable pattern.",
    imageUrl: "/images/product-12-indigo-cushion.jpg",
    imageAlt: "Hand-dyed natural indigo Shibori patterned throw pillow cover",
  },
];

export const FEATURED_MAKER = {
  name: "Danil Derevo",
  studio: "Green Steppe Eco-Workshop",
  location: "Petropavlovsk, Kazakhstan",
  yearsActive: 8,
  speciality: "Eco-activist craftsmanship, salvaged wood and zero-waste goods",
  bio: "An environmental activist and artisan dedicated to forest conservation, Danil crafts functional homeware exclusively from wind-fallen timber, reclaimed wood offcuts, and plant-based oils - never cutting a living tree. A portion of every order funds local tree-planting drives and steppe clean-up initiatives.",
  quote:
    "True craftsmanship never harms the forest - when we give fallen wood and natural fibers a second life, every home becomes part of saving nature.",
  avatarUrl: "/images/maker-danil-derevo.jpg",
  avatarAlt: "Wise ancient tree avatar representing Danil Derevo",
};

export const BENEFITS = [
  {
    icon: "👐",
    title: "100% Handmade & Verified",
    description:
      "Every piece is crafted in small batches directly by independent artisans - never mass-produced.",
  },
  {
    icon: "🌱",
    title: "Nature-First Materials",
    description:
      "Salvaged wind-fallen hardwoods, lead-free mineral glazes, recycled metals, and unbleached plant fibers.",
  },
  {
    icon: "📦",
    title: "Plastic-Free Studio Packaging",
    description:
      "Orders ship in recyclable kraft boxes cushioned with honeycomb paper wrap and seed-paper care cards.",
  },
  {
    icon: "🌲",
    title: "Reforestation Pledge",
    description:
      "Every order supports local tree-planting initiatives and zero-waste eco-workshops.",
  },
];
