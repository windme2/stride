/**
 * Product catalogue. Prices are in Thai baht (see lib/money.ts for USD).
 * Everything else in the app reads products through the helpers below, so
 * swapping this for a CMS / commerce API later only touches this file.
 */
export const categories = [
  "Lifestyle",
  "Running",
  "Basketball",
  "Court",
  "Skate",
  "Training",
  "Outdoor",
] as const;
export type Category = (typeof categories)[number];

export type Tag = "New" | "Best Seller" | "Limited";
export type Colorway = { name: string; hex: string };

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: Category;
  /** THB */
  price: number;
  /** Original THB price when on sale. */
  compareAt?: number;
  image: string;
  colors: Colorway[];
  sizes: string[];
  soldOut: string[];
  tag?: Tag;
  rating: number;
  reviewCount: number;
  /** ISO date — used for "Newest" sorting. */
  addedAt: string;
  /** Upcoming limited releases can't be bought yet, only "notify me". */
  upcoming?: boolean;
  description: string;
  details: string[];
};

const US_SIZES = ["6", "6.5", "7", "7.5", "8", "8.5", "9", "9.5", "10", "10.5", "11", "12"];

type Input = Omit<Product, "sizes" | "description" | "details" | "soldOut"> & {
  soldOut?: string[];
  desc: string;
  det: string[];
};

const make = ({ desc, det, soldOut = [], ...p }: Input): Product => ({
  ...p,
  sizes: US_SIZES,
  soldOut,
  description: desc,
  details: det,
});

const c = (name: string, hex: string): Colorway => ({ name, hex });

export const products: Product[] = [
  /* ───────── Lifestyle ───────── */
  make({
    slug: "classic-low-prime", name: "Classic Low Prime", brand: "Heritage", category: "Lifestyle",
    price: 4200, image: "/images/p-classic-white.webp", colors: [c("Triple White", "#f5f5f4"), c("Black", "#111111")],
    tag: "Best Seller", rating: 4.9, reviewCount: 612, addedAt: "2026-03-02",
    desc: "The clean low-top that goes with everything. Crisp full-grain leather, a cushioned collar and a sole that has seen it all.",
    det: [
      "Full-grain leather upper",
      "Encapsulated air-cushion heel",
      "Non-marking rubber cupsole",
    ],
  }),
  make({
    slug: "halo-sunset", name: "Halo Sunset", brand: "Heritage", category: "Lifestyle",
    price: 5290, image: "/images/p-halo-sunset.webp", colors: [c("Sunset", "#fb923c"), c("Sail", "#f5f5f4"), c("Pewter", "#a8a29e")],
    tag: "Best Seller", rating: 4.8, reviewCount: 403, addedAt: "2026-06-21",
    desc: "A visible air unit and a sunset-orange mudguard. The everyday icon, refreshed for the season.",
    det: [
      "Visible heel air unit",
      "Mesh, suede and synthetic upper",
      "Waffle rubber outsole",
    ],
  }),
  make({
    slug: "kinetic-teal", name: "Kinetic Teal", brand: "Northway", category: "Lifestyle",
    price: 4390, image: "/images/p-kinetic-teal.webp", colors: [c("Deep Teal", "#0f766e"), c("Tangerine", "#fb923c"), c("White", "#f5f5f4")],
    tag: "New", rating: 4.6, reviewCount: 64, addedAt: "2026-11-05", soldOut: ["12"],
    desc: "Bold colour blocking on a lightweight runner silhouette. Teal, tangerine and white, made to be seen.",
    det: [
      "Synthetic and mesh upper",
      "EVA midsole",
      "Contrast heel counter",
    ],
  }),
  make({
    slug: "halo-sunburst", name: "Halo Sunburst", brand: "Heritage", category: "Lifestyle",
    price: 5590, image: "/images/p-halo-sunburst.webp", colors: [c("Sunburst", "#f59e0b"), c("Rust", "#c2410c")],
    tag: "New", rating: 4.8, reviewCount: 77, addedAt: "2026-11-22",
    desc: "Rich suede in rust and marigold over a classic visible-air sole. A warm-weather favourite that turns heads.",
    det: [
      "Premium suede overlays",
      "Visible max-air heel unit",
      "Padded, low-cut collar",
    ],
  }),
  make({
    slug: "halo-violet", name: "Halo Violet", brand: "Heritage", category: "Lifestyle",
    price: 4990, compareAt: 5890, image: "/images/p-halo-violet.webp", colors: [c("Violet", "#6366f1"), c("Black", "#111111")],
    rating: 4.6, reviewCount: 91, addedAt: "2025-12-04",
    desc: "Tonal violet from toe to heel with a glowing air unit. Loud colour, easy comfort.",
    det: [
      "Synthetic leather and mesh upper",
      "Visible air cushioning",
      "Reflective side-stripe detail",
    ],
  }),
  make({
    slug: "prism-runner", name: "Prism Runner", brand: "Stride Lab", category: "Lifestyle",
    price: 4290, image: "/images/p-prism-runner.webp", colors: [c("Ocean / Coral", "#0e7490"), c("Black", "#111111")],
    tag: "New", rating: 4.5, reviewCount: 48, addedAt: "2026-11-15", soldOut: ["6.5"],
    desc: "A sculpted cage over a sock-like knit. Ocean blue meets coral for a runner made for the city.",
    det: [
      "Knit bootie with TPU cage",
      "Bouncy pellet-foam midsole",
      "Rubber outsole",
    ],
  }),
  make({
    slug: "remix-low-cream", name: "Remix Low Cream", brand: "Stride Lab", category: "Lifestyle",
    price: 4590, image: "/images/p-remix-cream.webp", colors: [c("Cream Multi", "#f5f0e1")],
    tag: "Limited", rating: 4.7, reviewCount: 39, addedAt: "2026-10-18", soldOut: ["8", "9"],
    desc: "A deconstructed low with raw edges, layered panels and pops of mint and red. Every pair looks a little different.",
    det: [
      "Mixed-material upper with raw edges",
      "Exposed foam tongue",
      "Contrast red laces included",
    ],
  }),
  make({
    slug: "classic-low-canary", name: "Classic Low Canary", brand: "Heritage", category: "Lifestyle",
    price: 4590, image: "/images/p-classic-canary.webp", colors: [c("Canary", "#facc15"), c("Metallic Silver", "#d4d4d8")],
    tag: "Limited", rating: 4.8, reviewCount: 66, addedAt: "2026-09-28",
    desc: "The classic low in full canary yellow with metallic silver accents. Built to stand out.",
    det: [
      "Smooth leather upper",
      "Metallic side panel and lace tag",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "pastel-shadow-low", name: "Pastel Shadow Low", brand: "Heritage", category: "Lifestyle",
    price: 4790, image: "/images/cat-court.webp", colors: [c("Pastel Multi", "#fbcfe8"), c("Sail", "#f5f5f4")],
    tag: "New", rating: 4.7, reviewCount: 103, addedAt: "2026-11-01",
    desc: "Layered pastel overlays on a stacked platform sole. Soft colours, bold height.",
    det: [
      "Layered leather overlays",
      "Stacked platform midsole",
      "Layered side-panel overlays",
    ],
  }),
  make({
    slug: "strap-high-white", name: "Strap High White", brand: "Heritage", category: "Lifestyle",
    price: 4490, image: "/images/about-pair.webp", colors: [c("White", "#f5f5f4")],
    rating: 4.6, reviewCount: 84, addedAt: "2026-05-11",
    desc: "A crisp white high-top with an adjustable ankle strap. Street-ready support from the ’80s.",
    det: [
      "Leather upper",
      "Hook-and-loop ankle strap",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "ghost-grey-024", name: "Drop 024 · Ghost Grey", brand: "Stride Lab", category: "Lifestyle",
    price: 8390, image: "/images/drop-ghost-grey.webp", colors: [c("Ghost Grey", "#9ca3af")],
    tag: "Limited", rating: 0, reviewCount: 0, addedAt: "2026-11-27", upcoming: true,
    desc: "Tonal suede, tumbled leather and a translucent outsole. 800 numbered pairs. One per customer.",
    det: [
      "Tonal suede and tumbled leather upper",
      "Translucent rubber outsole",
      "Numbered insole (1–800)",
      "Limit one pair per customer",
    ],
  }),

  make({
    slug: "meridian-frost", name: "Meridian Frost", brand: "Northway", category: "Lifestyle",
    price: 3490, image: "/images/p-meridian-frost.webp", colors: [c("Frost White", "#f1f5f9"), c("Peach", "#fdba74")],
    tag: "New", rating: 4.6, reviewCount: 188, addedAt: "2026-11-21",
    desc: "A heritage runner in frosty white suede and mesh with a peach logo. Soft underfoot, easy to wear every day.",
    det: [
      "Suede and mesh upper",
      "Encapsulated cushioned midsole",
      "Rubber outsole",
    ],
  }),
  make({
    slug: "pivot-low-mono", name: "Pivot Low Mono", brand: "Courtside", category: "Lifestyle",
    price: 3990, image: "/images/p-pivot-low-mono.webp", colors: [c("White / Black", "#f5f5f4")],
    tag: "Best Seller", rating: 4.9, reviewCount: 844, addedAt: "2026-01-12", soldOut: ["8.5", "9"],
    desc: "The black-and-white low that goes with everything. Clean leather overlays and a padded, low-cut collar.",
    det: [
      "Leather upper",
      "Foam midsole",
      "Pivot-circle rubber outsole",
    ],
  }),

  make({
    slug: "meadow-canvas-hi", name: "Meadow Canvas Hi", brand: "Heritage", category: "Lifestyle",
    price: 2490, image: "/images/p-meadow-canvas-hi.webp", colors: [c("Meadow Green", "#15803d"), c("Egret", "#f5f5f4")],
    tag: "New", rating: 4.6, reviewCount: 34, addedAt: "2026-11-30",
    desc: "A canvas high-top in bright meadow green, with a rubber toe cap and contrast stitching. Pairs with just about anything.",
    det: [
      "Cotton canvas upper",
      "Rubber toe cap and foxing stripe",
      "Vulcanised rubber outsole",
    ],
  }),

  /* ───────── Running ───────── */
  make({
    slug: "rally-blush-runner", name: "Rally Blush Runner", brand: "Stride Lab", category: "Running",
    price: 4890, image: "/images/p-rally-blush.webp", colors: [c("Blush", "#f9c6b8"), c("Bone", "#f5f5f4"), c("Apricot", "#fb923c")],
    tag: "New", rating: 4.7, reviewCount: 96, addedAt: "2026-11-12", soldOut: ["10.5"],
    desc: "Chunky retro-runner lines with modern comfort. Layered mesh and suede in a soft blush palette.",
    det: [
      "Mesh and suede overlays",
      "Dual-density foam midsole",
      "Reflective heel tab",
    ],
  }),
  make({
    slug: "stride-mesh-low", name: "Stride Mesh Low", brand: "Stride Lab", category: "Running",
    price: 4490, image: "/images/hero-street.webp", colors: [c("Concrete", "#a8a29e"), c("Black", "#111111")],
    tag: "New", rating: 4.8, reviewCount: 341, addedAt: "2026-11-24",
    desc: "Our everyday runner. Breathable mesh, a forgiving ride and a silhouette that works with jeans as well as shorts.",
    det: [
      "Open-weave mesh upper",
      "Cushioned foam midsole",
      "Weight: 262 g (US 9)",
    ],
  }),
  make({
    slug: "flux-knit-run", name: "Flux Knit Run", brand: "Stride Lab", category: "Running",
    price: 4590, image: "/images/p-flux-knit-red.webp", colors: [c("University Red", "#b91c1c"), c("Black", "#111111")],
    tag: "Best Seller", rating: 4.8, reviewCount: 256, addedAt: "2026-02-14", soldOut: ["9.5"],
    desc: "A one-piece knit that moves like a sock and a flexible sole that bends with every stride. Easy kilometres, every day.",
    det: [
      "One-piece flyknit upper",
      "Hexagonal flex-groove sole",
      "Weight: 210 g (US 9)",
    ],
  }),
  make({
    slug: "aurora-knit", name: "Aurora Knit", brand: "Stride Lab", category: "Running",
    price: 5990, image: "/images/p-aurora-knit.webp", colors: [c("Aurora", "#7c3aed"), c("Midnight", "#1e1b4b")],
    tag: "Limited", rating: 4.9, reviewCount: 58, addedAt: "2026-10-25", soldOut: ["7", "11"],
    desc: "Iridescent knit that shifts from teal to violet, on a responsive full-length foam. Our fastest daily trainer.",
    det: [
      "Iridescent engineered knit",
      "Full-length responsive foam",
      "8 mm drop",
    ],
  }),
  make({
    slug: "x90-rose", name: "X90 Rose", brand: "Northway", category: "Running",
    price: 3690, compareAt: 4290, image: "/images/p-x90-rose.webp", colors: [c("Rose", "#f9a8d4"), c("Grey", "#9ca3af")],
    rating: 4.5, reviewCount: 112, addedAt: "2025-10-09",
    desc: "A ’90s runner reworked with a sculpted sole and soft rose suede. Light, cushioned and easy to wear.",
    det: [
      "Suede and mesh upper",
      "Sculpted foam midsole",
      "Rubber outsole",
    ],
  }),

  make({
    slug: "flux-free-olive", name: "Flux Free Olive", brand: "Stride Lab", category: "Running",
    price: 3790, compareAt: 4490, image: "/images/p-flux-free-olive.webp", colors: [c("Olive", "#4d7c0f"), c("Black", "#111111")],
    rating: 4.6, reviewCount: 97, addedAt: "2026-08-03",
    desc: "Barefoot-feel flexibility with just enough cushion. A sock-like knit in deep olive for short, fast runs.",
    det: [
      "Flyknit upper",
      "Deep flex-groove sole",
      "Weight: 198 g (US 9)",
    ],
  }),
  make({
    slug: "pulse-knit-cloud", name: "Pulse Knit Cloud", brand: "Stride Lab", category: "Running",
    price: 6290, image: "/images/p-pulse-knit-cloud.webp", colors: [c("Cloud White", "#fafafa")],
    tag: "Limited", rating: 4.8, reviewCount: 72, addedAt: "2026-11-25", soldOut: ["7", "12"],
    desc: "A seamless white knit with a sculpted cage and red rope laces, on our bounciest full-length foam.",
    det: [
      "Engineered knit upper",
      "Full-length energy-return foam",
      "Contrast rope laces",
    ],
  }),
  make({
    slug: "halo-varsity", name: "Halo Varsity", brand: "Heritage", category: "Running",
    price: 5290, image: "/images/p-halo-varsity.webp", colors: [c("Navy / Maize", "#1e3a8a"), c("White", "#f5f5f4")],
    rating: 4.7, reviewCount: 133, addedAt: "2026-10-14",
    desc: "The ’90s runner in navy and maize, with layered leather, mesh and a visible air unit in the heel.",
    det: [
      "Leather, mesh and suede upper",
      "Visible heel air unit",
      "Waffle rubber outsole",
    ],
  }),

  make({
    slug: "tempo-retro-runner", name: "Tempo Retro Runner", brand: "Northway", category: "Running",
    price: 3590, image: "/images/p-tempo-retro-runner.webp", colors: [c("White / Royal / Orange", "#1d4ed8"), c("Grey", "#9ca3af")],
    tag: "New", rating: 4.6, reviewCount: 74, addedAt: "2026-11-24",
    desc: "A late-’90s runner in white with royal blue and orange hits. Chunky, cushioned and happy on wet streets.",
    det: [
      "Mesh and synthetic leather upper",
      "Cushioned foam midsole",
      "Rubber outsole with flex grooves",
    ],
  }),
  make({
    slug: "silverline-runner", name: "Silverline Runner", brand: "Stride Lab", category: "Running",
    price: 4590, image: "/images/p-silverline-runner.webp", colors: [c("Pure Silver / Blue", "#cbd5e1")],
    tag: "Limited", rating: 4.7, reviewCount: 58, addedAt: "2026-10-22", soldOut: ["7", "11"],
    desc: "Metallic silver overlays, layered mesh and a sculpted heel. A Y2K runner that looks as fast as it feels.",
    det: [
      "Layered mesh upper with metallic overlays",
      "Shock-absorbing heel pods",
      "Segmented rubber outsole",
    ],
  }),

  /* ───────── Basketball ───────── */
  make({
    slug: "radial-flame", name: "Radial Flame", brand: "Courtside", category: "Basketball",
    price: 7390, image: "/images/p-radial-flame.webp", colors: [c("Flame Red", "#dc2626"), c("Black", "#111111")],
    tag: "Limited", rating: 4.9, reviewCount: 187, addedAt: "2026-10-30", soldOut: ["8", "9", "9.5", "11"],
    desc: "Stitched leather radiating from the toe, a carbon shank and full-length cushioning. A court legend in flame red.",
    det: [
      "Tumbled leather with radial stitching",
      "Carbon-fibre shank plate",
      "Numbered limited release",
    ],
  }),
  make({
    slug: "retro-high-varsity", name: "Retro High Varsity", brand: "Courtside", category: "Basketball",
    price: 6590, image: "/images/hero-court-high.webp", colors: [c("Varsity Red", "#b91c1c"), c("White", "#f5f5f4")],
    tag: "Limited", rating: 4.9, reviewCount: 529, addedAt: "2026-09-12", soldOut: ["8.5", "10"],
    desc: "The high-top that started it all, in the red, white and black colourway everyone knows.",
    det: [
      "Premium leather upper",
      "Encapsulated heel cushioning",
      "Embossed logo on the collar",
    ],
  }),
  make({
    slug: "retro-low-gym-red", name: "Retro Low Gym Red", brand: "Courtside", category: "Basketball",
    price: 4590, image: "/images/p-retro-low-gym-red.webp", colors: [c("Gym Red", "#be123c"), c("White", "#f5f5f4")],
    tag: "Best Seller", rating: 4.8, reviewCount: 318, addedAt: "2026-04-02",
    desc: "Heritage basketball DNA in a lower, easier cut. Gym red overlays on a clean white base.",
    det: [
      "Leather upper",
      "Air-cushioned heel",
      "Pivot-circle rubber outsole",
    ],
  }),
  make({
    slug: "hyper-guard", name: "Hyper Guard", brand: "Courtside", category: "Basketball",
    price: 4890, image: "/images/p-hyper-guard.webp", colors: [c("Black / White", "#111111"), c("Royal", "#1d4ed8")],
    rating: 4.7, reviewCount: 142, addedAt: "2026-08-19", soldOut: ["12"],
    desc: "Built for quick guards: a curved outsole for sharp cuts and a responsive forefoot unit for explosive first steps.",
    det: [
      "Wraparound traction pattern",
      "Forefoot air unit",
      "Internal heel counter",
    ],
  }),
  make({
    slug: "retro-mid-split", name: "Retro Mid Split", brand: "Courtside", category: "Basketball",
    price: 4990, image: "/images/cat-basketball.webp", colors: [c("White / Black / Red", "#f5f5f4")],
    rating: 4.7, reviewCount: 207, addedAt: "2026-07-23",
    desc: "The mid-height classic in white, black and red. Enough support for the court, enough style for everywhere else.",
    det: [
      "Leather and synthetic upper",
      "Air-cushioned heel",
      "Mid-cut padded collar",
    ],
  }),
  make({
    slug: "retro-high-ember", name: "Retro High Ember", brand: "Courtside", category: "Basketball",
    price: 6290, image: "/images/cat-lifestyle.webp", colors: [c("Starfish / Black", "#ea580c")],
    tag: "Limited", rating: 4.9, reviewCount: 176, addedAt: "2026-10-02", soldOut: ["9", "10"],
    desc: "Bold orange and black on premium leather, inspired by the night the backboard broke.",
    det: [
      "Premium tumbled leather",
      "High-cut collar",
      "Numbered limited release",
    ],
  }),

  make({
    slug: "retro-high-royal", name: "Retro High Royal", brand: "Courtside", category: "Basketball",
    price: 6590, image: "/images/p-retro-high-royal.webp", colors: [c("Royal / Black", "#1d4ed8")],
    tag: "Limited", rating: 4.9, reviewCount: 401, addedAt: "2026-09-30", soldOut: ["8", "10.5"],
    desc: "Royal blue and black on a crisp white base. The high-top classic in one of its most wanted colourways.",
    det: [
      "Premium leather upper",
      "Encapsulated heel cushioning",
      "High-cut padded collar",
    ],
  }),

  make({
    slug: "ember-mid", name: "Ember Mid", brand: "Courtside", category: "Basketball",
    price: 5290, image: "/images/p-ember-mid.webp", colors: [c("Black / Ember", "#1c1917"), c("Glacier", "#7dd3fc")],
    tag: "New", rating: 4.7, reviewCount: 41, addedAt: "2026-11-29",
    desc: "A mid-cut for quick guards, with ember-orange laces, an icy outsole and a molded heel clip that locks you in on every cut.",
    det: [
      "Engineered mesh with TPU overlays",
      "Molded heel clip",
      "Herringbone traction outsole",
    ],
  }),
  make({
    slug: "spotlight-high", name: "Spotlight High", brand: "Courtside", category: "Basketball",
    price: 4790, compareAt: 5590, image: "/images/p-spotlight-high.webp", colors: [c("White / Black", "#f5f5f4"), c("Black", "#111111")],
    rating: 4.5, reviewCount: 112, addedAt: "2026-08-14", soldOut: ["12"],
    desc: "Big-stage looks for the playground: a white leather high-top with bold black panels and a cushioned midsole.",
    det: [
      "Leather and synthetic upper",
      "Full-length foam midsole",
      "Padded high collar",
    ],
  }),

  /* ───────── Court ───────── */
  make({
    slug: "court-perforated", name: "Court Perforated", brand: "Heritage", category: "Court",
    price: 3290, compareAt: 4190, image: "/images/p-court-perforated.webp", colors: [c("White / Navy", "#f5f5f4"), c("Slate", "#1f2937")],
    rating: 4.6, reviewCount: 158, addedAt: "2025-09-14", soldOut: ["7", "7.5"],
    desc: "A tennis-inspired classic with a perforated side panel. Lightweight, flexible and easy to live in.",
    det: [
      "Leather upper",
      "Perforated quarter panel",
      "Herringbone rubber outsole",
    ],
  }),
  make({
    slug: "court-bounce-white", name: "Court Bounce White", brand: "Heritage", category: "Court",
    price: 3790, image: "/images/p-court-react.webp", colors: [c("White / Red", "#f5f5f4"), c("Black", "#111111")],
    rating: 4.6, reviewCount: 133, addedAt: "2026-05-30",
    desc: "A crisp white court shoe with a softer foam sole and a hit of red at the heel.",
    det: [
      "Leather and synthetic upper",
      "Soft responsive foam",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "starline-court", name: "Starline Court", brand: "Courtside", category: "Court",
    price: 2990, image: "/images/p-starline-court.webp", colors: [c("White / Black", "#f5f5f4")],
    tag: "Best Seller", rating: 4.5, reviewCount: 221, addedAt: "2026-01-20",
    desc: "Minimal white leather with a star-print heel tab. The simplest way to sharpen an outfit.",
    det: [
      "Smooth leather upper",
      "Star-print heel tab",
      "Vulcanised rubber sole",
    ],
  }),
  make({
    slug: "minimal-court-sand", name: "Minimal Court Sand", brand: "Stride Lab", category: "Court",
    price: 3490, image: "/images/p-minimal-sand.webp", colors: [c("Sand / White", "#e7d8c3")],
    tag: "New", rating: 4.7, reviewCount: 52, addedAt: "2026-11-18",
    desc: "Clean white leather with a sand suede heel. Stitched cupsole, no logos, no noise.",
    det: [
      "Leather and suede upper",
      "Stitched rubber cupsole",
      "Leather-lined interior",
    ],
  }),
  make({
    slug: "court-cream-low", name: "Court Cream Low", brand: "Northway", category: "Court",
    price: 3190, compareAt: 3690, image: "/images/p-court-cream.webp", colors: [c("Cream", "#f5f0e6"), c("White", "#ffffff")],
    rating: 4.5, reviewCount: 74, addedAt: "2025-11-21",
    desc: "Cream-on-white leather with a slightly chunky sole. Soft tones that go with everything.",
    det: [
      "Leather upper",
      "Padded tongue and collar",
      "Rubber cupsole",
    ],
  }),

  make({
    slug: "platform-court-noir", name: "Platform Court Noir", brand: "Stride Lab", category: "Court",
    price: 3890, image: "/images/p-platform-court-noir.webp", colors: [c("Noir", "#111111"), c("White", "#f5f5f4")],
    tag: "New", rating: 4.6, reviewCount: 58, addedAt: "2026-11-16",
    desc: "Smooth black leather on a raised, stitched cupsole. Minimal from every angle, with a little extra height.",
    det: [
      "Nappa leather upper",
      "Raised stitched cupsole",
      "Leather lining",
    ],
  }),
  make({
    slug: "studio-low-grey", name: "Studio Low Grey", brand: "Northway", category: "Court",
    price: 2890, image: "/images/p-studio-low-grey.webp", colors: [c("White / Grey", "#e5e7eb")],
    rating: 4.5, reviewCount: 121, addedAt: "2026-03-09",
    desc: "Clean white leather with soft grey panels and a black heel tab. The understated court shoe for every day.",
    det: [
      "Leather and suede upper",
      "Padded collar",
      "Rubber cupsole",
    ],
  }),

  make({
    slug: "clubhouse-low", name: "Clubhouse Low", brand: "Stride Lab", category: "Court",
    price: 3290, image: "/images/p-clubhouse-low.webp", colors: [c("White / Scarlet / Navy", "#f5f5f4")],
    tag: "New", rating: 4.7, reviewCount: 96, addedAt: "2026-11-26",
    desc: "A clean leather court shoe with a thin scarlet and navy stripe. Low profile, easy to pair, sharp enough for the office.",
    det: [
      "Soft leather upper",
      "Perforated toe box",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "baseline-court", name: "Baseline Court", brand: "Northway", category: "Court",
    price: 2990, compareAt: 3590, image: "/images/p-baseline-court.webp", colors: [c("White / Black", "#f5f5f4"), c("White / Green", "#166534")],
    rating: 4.5, reviewCount: 137, addedAt: "2026-06-18",
    desc: "Tennis-club white with a bold black logo panel and a suede heel. A court classic for every day.",
    det: [
      "Leather and mesh upper",
      "Suede heel counter",
      "Cushioned cupsole",
    ],
  }),

  /* ───────── Skate ───────── */
  make({
    slug: "pivot-high-peach", name: "Pivot High Peach", brand: "Courtside", category: "Skate",
    price: 4690, image: "/images/p-pivot-high-peach.webp", colors: [c("Peach", "#fdba8c"), c("Black", "#111111"), c("Stone", "#e7e5e4")],
    tag: "Limited", rating: 4.7, reviewCount: 122, addedAt: "2026-10-08", soldOut: ["6", "6.5"],
    desc: "A high-top built for the court and claimed by the skate park. Soft peach overlays on a clean leather base.",
    det: [
      "Leather upper with padded high collar",
      "Responsive cushioned insole",
      "Gum rubber outsole",
    ],
  }),
  make({
    slug: "halfpipe-low", name: "Halfpipe Low", brand: "Northway", category: "Skate",
    price: 2590, image: "/images/p-halfpipe-burgundy.webp", colors: [c("Burgundy", "#7f1d1d"), c("Black", "#111111")],
    tag: "Best Seller", rating: 4.7, reviewCount: 389, addedAt: "2026-02-27",
    desc: "Durable suede, a padded collar and a waffle sole that grips the board. The skate staple in deep burgundy.",
    det: [
      "Suede and canvas upper",
      "Vulcanised waffle outsole",
      "Reinforced toe cap",
    ],
  }),
  make({
    slug: "canvas-hi-cherry", name: "Canvas Hi Cherry", brand: "Heritage", category: "Skate",
    price: 2290, image: "/images/p-canvas-hi-cherry.webp", colors: [c("Cherry", "#b91c1c"), c("Black", "#111111"), c("Optical White", "#fafafa")],
    tag: "Best Seller", rating: 4.8, reviewCount: 702, addedAt: "2025-08-01",
    desc: "The canvas high-top that never goes out of style. Cherry red, rubber toe cap, endless outfits.",
    det: [
      "Cotton canvas upper",
      "Rubber toe cap",
      "Vulcanised sole",
    ],
  }),
  make({
    slug: "canvas-hi-split", name: "Canvas Hi Split", brand: "Heritage", category: "Skate",
    price: 2690, image: "/images/journal-canvas-hi.webp", colors: [c("Red / Black", "#dc2626")],
    tag: "New", rating: 4.6, reviewCount: 45, addedAt: "2026-11-10",
    desc: "Half red, half black: a split-colour take on the canvas high-top with a cream foxing stripe.",
    det: [
      "Split canvas upper",
      "Cream foxing stripe",
      "Cushioned insole",
    ],
  }),

  make({
    slug: "pivot-low-ceramic", name: "Pivot Low Ceramic", brand: "Courtside", category: "Skate",
    price: 4290, image: "/images/p-pivot-low-ceramic.webp", colors: [c("Ceramic / Green", "#ea580c")],
    tag: "Limited", rating: 4.8, reviewCount: 164, addedAt: "2026-07-28", soldOut: ["9.5"],
    desc: "Bright ceramic orange with forest-green overlays. Padded tongue and a grippy cupsole built for the park.",
    det: [
      "Leather upper",
      "Padded tongue",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "canvas-hi-forest", name: "Canvas Hi Forest", brand: "Heritage", category: "Skate",
    price: 2290, image: "/images/p-canvas-hi-forest.webp", colors: [c("Forest", "#14532d"), c("Black", "#111111")],
    rating: 4.7, reviewCount: 276, addedAt: "2026-05-04",
    desc: "The canvas high-top in deep forest green. Rubber toe cap, vulcanised sole and endless outfit options.",
    det: [
      "Cotton canvas upper",
      "Rubber toe cap",
      "Vulcanised sole",
    ],
  }),

  make({
    slug: "halfpipe-classic-black", name: "Halfpipe Classic Black", brand: "Northway", category: "Skate",
    price: 2390, image: "/images/p-halfpipe-classic-black.webp", colors: [c("Black / White", "#111111"), c("Navy / White", "#1e3a8a")],
    tag: "Best Seller", rating: 4.8, reviewCount: 612, addedAt: "2025-10-14",
    desc: "Black suede and canvas with the white side stripe. The low-top skate shoe that has been everywhere and still fits in.",
    det: [
      "Suede and canvas upper",
      "Padded collar",
      "Vulcanised waffle outsole",
    ],
  }),

  /* ───────── Training ───────── */
  make({
    slug: "aero-float-knit", name: "Aero Float Knit", brand: "Stride Lab", category: "Training",
    price: 5790, image: "/images/p-floating-black.webp", colors: [c("Midnight", "#111111"), c("Fog", "#9ca3af"), c("Cloud", "#e5e7eb")],
    tag: "New", rating: 4.8, reviewCount: 214, addedAt: "2026-11-20", soldOut: ["6", "12"],
    desc: "A featherweight knit upper over a stable, low-profile sole. Built for HIIT, studio work and everything in between.",
    det: [
      "Engineered knit upper",
      "Wide, stable forefoot",
      "Weight: 238 g (US 9)",
    ],
  }),
  make({
    slug: "mesh-grid-knit", name: "Mesh Grid Knit", brand: "Stride Lab", category: "Training",
    price: 3990, image: "/images/p-mesh-grid.webp", colors: [c("Grey / Volt", "#9ca3af"), c("Black", "#111111")],
    tag: "Best Seller", rating: 4.6, reviewCount: 167, addedAt: "2026-04-18",
    desc: "An open-grid knit that breathes through every rep, with a flat, grippy sole for lifting days.",
    det: [
      "Open-grid knit upper",
      "Flat, firm outsole",
      "Volt heel pull tab",
    ],
  }),
  make({
    slug: "volt-trainer-x", name: "Volt Trainer X", brand: "Stride Lab", category: "Training",
    price: 4290, image: "/images/p-volt-trainer.webp", colors: [c("Volt", "#bef264"), c("Black", "#111111")],
    tag: "New", rating: 4.7, reviewCount: 61, addedAt: "2026-11-08",
    desc: "A wide, stable base and a wrap-up outsole for lateral moves. High-energy colour for high-energy sessions.",
    det: [
      "Breathable mesh upper",
      "Lateral wrap-up outsole",
      "Firm heel for lifting",
    ],
  }),

  make({
    slug: "legend-trainer", name: "Legend Trainer", brand: "Stride Lab", category: "Training",
    price: 3290, image: "/images/p-legend-trainer.webp", colors: [c("Black / White", "#111111"), c("Grey", "#6b7280")],
    tag: "New", rating: 4.6, reviewCount: 143, addedAt: "2026-10-21",
    desc: "A stable, flat platform for lifting with enough flex for circuits. Breathable mesh keeps it cool through every set.",
    det: [
      "Breathable mesh upper",
      "Flat, wide heel",
      "Multi-surface rubber outsole",
    ],
  }),

  make({
    slug: "circuit-trainer", name: "Circuit Trainer", brand: "Stride Lab", category: "Training",
    price: 3890, image: "/images/p-circuit-trainer.webp", colors: [c("Black / Yellow", "#111111")],
    rating: 4.6, reviewCount: 81, addedAt: "2026-09-09",
    desc: "Black mesh with yellow stripes and a moulded heel clip. Stable for lifting, light enough for the treadmill after.",
    det: [
      "Engineered mesh upper",
      "Moulded TPU heel clip",
      "Firm, wide rubber outsole",
    ],
  }),
  make({
    slug: "scarlet-knit", name: "Scarlet Knit", brand: "Stride Lab", category: "Training",
    price: 3690, image: "/images/p-scarlet-knit.webp", colors: [c("Scarlet", "#b91c1c"), c("Cream", "#f5f0e1")],
    tag: "New", rating: 4.5, reviewCount: 37, addedAt: "2026-11-12",
    desc: "Tonal scarlet knit from laces to sole, with a printed tongue tag. Breathable and light for warm-up sessions.",
    det: [
      "Breathable perforated knit upper",
      "Tonal laces",
      "Lightweight foam sole",
    ],
  }),

  /* ───────── Outdoor ───────── */
  make({
    slug: "ridge-olive-trail", name: "Ridge Olive Trail", brand: "Northway", category: "Outdoor",
    price: 3890, compareAt: 4590, image: "/images/p-ridge-olive.webp", colors: [c("Olive", "#57534e"), c("Sea Salt", "#f5f5f4")],
    rating: 4.5, reviewCount: 88, addedAt: "2025-11-03",
    desc: "City-to-trail versatility with a grippy outsole and a sock-like fit. The weekend shoe that does weekdays too.",
    det: [
      "Mesh upper with suede overlays",
      "Bootie construction",
      "Lugged rubber outsole",
    ],
  }),
  make({
    slug: "classic-low-utility", name: "Classic Low Utility", brand: "Heritage", category: "Outdoor",
    price: 4890, image: "/images/hero-classic-black.webp", colors: [c("Triple Black", "#111111")],
    rating: 4.8, reviewCount: 298, addedAt: "2026-07-07", soldOut: ["6"],
    desc: "Triple black with utility details: toggle lacing, webbing pull tabs and a tougher leather that shrugs off city wear.",
    det: [
      "Water-resistant leather upper",
      "Toggle lace lock",
      "Webbing heel and tongue tabs",
    ],
  }),
  make({
    slug: "workwear-low-duck", name: "Workwear Low Duck", brand: "Heritage", category: "Outdoor",
    price: 4790, image: "/images/p-workwear-duck.webp", colors: [c("Hamilton Brown", "#b45309")],
    tag: "New", rating: 4.8, reviewCount: 43, addedAt: "2026-11-19",
    desc: "Rugged duck canvas in workwear brown with a quilted lining. Made for cooler nights and rougher days.",
    det: [
      "Water-repellent duck canvas",
      "Quilted, insulated lining",
      "Rubber cupsole",
    ],
  }),
  make({
    slug: "field-high-olive", name: "Field High Olive", brand: "Heritage", category: "Outdoor",
    price: 5490, image: "/images/p-field-high-olive.webp", colors: [c("Olive", "#3f6212"), c("Gum", "#a16207")],
    rating: 4.7, reviewCount: 89, addedAt: "2026-10-05",
    desc: "A high-top built for wet streets, with water-resistant olive leather, a gum outsole and a padded collar.",
    det: [
      "Water-resistant leather upper",
      "Gum rubber outsole",
      "Padded high collar",
    ],
  }),
  make({
    slug: "summit-mid-black", name: "Summit Mid Black", brand: "Northway", category: "Outdoor",
    price: 4290, image: "/images/p-summit-mid-black.webp", colors: [c("Black / Grey", "#27272a")],
    tag: "Best Seller", rating: 4.8, reviewCount: 176, addedAt: "2026-09-02",
    desc: "A waterproof mid hiker with suede overlays and a lugged outsole. Ready for wet ridges and long days out.",
    det: [
      "Waterproof suede and mesh upper",
      "Ankle-supporting mid cut",
      "Multi-directional lugged outsole",
    ],
  }),
  make({
    slug: "pinecrest-hiker", name: "Pinecrest Hiker", brand: "Northway", category: "Outdoor",
    price: 3990, image: "/images/p-pinecrest-hiker.webp", colors: [c("Stone Grey", "#78716c"), c("Charcoal", "#3f3f46")],
    tag: "New", rating: 4.6, reviewCount: 27, addedAt: "2026-11-28",
    desc: "A light low-cut hiker in stone grey, with a protective toe bumper and a grippy sole for forest trails.",
    det: [
      "Breathable mesh with suede overlays",
      "Rubber toe bumper",
      "Grippy trail outsole",
    ],
  }),
];

/* ───────────── helpers ───────────── */

export const categorySlug = (c: Category) => c.toLowerCase();

export function categoryFromSlug(slug: string): Category | undefined {
  return categories.find((c) => categorySlug(c) === slug);
}

export const brands = [...new Set(products.map((p) => p.brand))].sort();

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export const isOnSale = (p: Product) => p.compareAt !== undefined && p.compareAt > p.price;

export const availableSizes = (p: Product) => p.sizes.filter((s) => !p.soldOut.includes(s));

/** Products a shopper can actually add to the bag right now. */
export const purchasable = products.filter((p) => !p.upcoming);

export function relatedProducts(p: Product, limit = 4) {
  const same = purchasable.filter((x) => x.slug !== p.slug && x.category === p.category);
  const rest = purchasable.filter((x) => x.slug !== p.slug && x.category !== p.category);
  return [...same, ...rest].slice(0, limit);
}

export function countInCategory(c: Category) {
  return purchasable.filter((p) => p.category === c).length;
}

/** Matches name, brand, category, tag and colour. */
export function searchProducts(query: string, list: Product[] = purchasable) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return list;
  return list.filter((p) => {
    const hay = `${p.name} ${p.brand} ${p.category} ${p.tag ?? ""} ${p.colors
      .map((c) => c.name)
      .join(" ")}`.toLowerCase();
    return terms.every((t) => hay.includes(t));
  });
}

/** Store-wide review stats — one source of truth for every "4.9 ★" badge. */
export const reviewStats = (() => {
  const rated = products.filter((p) => p.reviewCount > 0);
  const count = rated.reduce((n, p) => n + p.reviewCount, 0);
  const avg = rated.reduce((n, p) => n + p.rating * p.reviewCount, 0) / count;
  return { count, average: Math.round(avg * 10) / 10 };
})();
