import type { Category } from "./catalog";

export const heroSlides = [
  { id: "street", eyebrow: "Everyday Runner", productSlug: "stride-mesh-low", image: "/images/hero-street.webp" },
  { id: "court", eyebrow: "Court Classic", productSlug: "retro-high-varsity", image: "/images/hero-court-high.webp" },
  { id: "black", eyebrow: "Triple Black", productSlug: "classic-low-utility", image: "/images/hero-classic-black.webp" },
  { id: "baseline", eyebrow: "Clean Court", productSlug: "baseline-court", image: "/images/hero-court-white.webp" },
  { id: "skate", eyebrow: "Skate Staple", productSlug: "halfpipe-classic-black", image: "/images/hero-skate-sand.webp" },
];

/** Brand-level marketing stats (whole business, not this demo catalogue). */
export const storeStats = [
  { to: 5, suffix: "K+", label: "Styles in stock" },
  { to: 120, suffix: "K", label: "Pairs delivered" },
  { to: 50, suffix: "+", label: "Global brands" },
];

export const collections: { category: Category; subtitle: string; image: string }[] = [
  { category: "Lifestyle", subtitle: "Built for the streets", image: "/images/cat-lifestyle.webp" },
  { category: "Running", subtitle: "Every kilometre counts", image: "/images/cat-running.webp" },
  { category: "Basketball", subtitle: "Own the court", image: "/images/cat-basketball.webp" },
  { category: "Court", subtitle: "Timeless silhouettes", image: "/images/cat-court.webp" },
  { category: "Skate", subtitle: "Grip, flick, repeat", image: "/images/p-halfpipe-burgundy.webp" },
  { category: "Training", subtitle: "Every rep, every set", image: "/images/journal-train.webp" },
  { category: "Outdoor", subtitle: "City to trail", image: "/images/p-workwear-duck.webp" },
];

export const testimonials = [
  {
    quote: "Ordered on Monday, wearing them Wednesday. Box was perfect, legit check card included. Stride is my go-to now.",
    name: "Marcus T.",
    city: "Bangkok",
  },
  {
    quote: "The size guide actually works. First time I didn’t have to return a pair bought online. Comfort is unreal.",
    name: "Pim S.",
    city: "Chiang Mai",
  },
  {
    quote: "Got the limited drop thanks to the early-access email. Fast shipping, clean packaging, zero stress.",
    name: "Daniel K.",
    city: "Singapore",
  },
];

/** Review pool — each product page shows a deterministic slice of these. */
export const reviewPool = [
  { name: "Arthit P.", rating: 5, title: "True to size", body: "Ordered my usual US 9 and it fits perfectly. Comfortable straight out of the box." },
  { name: "Sarah L.", rating: 5, title: "Worth every baht", body: "Quality is excellent and the colour is even better in person." },
  { name: "Ken W.", rating: 4, title: "Great, runs slightly narrow", body: "Love the look. If you have wide feet consider going half a size up." },
  { name: "Nadia R.", rating: 5, title: "Arrived in two days", body: "Fast delivery, double-boxed, authenticity card included." },
  { name: "Tom H.", rating: 4, title: "Solid daily wear", body: "I wear these to work and on weekends. Sole is holding up well after a month." },
  { name: "Mai N.", rating: 5, title: "My new favourite", body: "Light, comfortable and they go with everything." },
];

export type Article = {
  slug: string;
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  image: string;
  readMinutes: number;
  body: string[];
  relatedCategory: Category;
};

export const articles: Article[] = [
  {
    slug: "your-first-10k",
    date: "2026-11-18",
    tag: "Running",
    title: "Your first 10K: picking a shoe that goes the distance",
    excerpt: "Cushioning, drop and fit: the three things that matter most when you're stepping up from 5K.",
    image: "/images/journal-run.webp",
    readMinutes: 5,
    relatedCategory: "Running",
    body: [
        "Moving from 5K to 10K is the point where your shoes stop being an afterthought. Twice the distance means twice the impacts, and small fit problems start to show up as blisters and sore arches.",
        "Start with cushioning. For most new distance runners a medium-to-high stack of foam is the forgiving choice: it spreads the load and keeps your legs fresher in the second half.",
        "Next, look at drop, the height difference between heel and toe. A drop of 6–10 mm suits most runners who land on their heel or midfoot.",
        "Finally, fit. Leave a thumb's width between your longest toe and the end of the shoe, because feet swell over longer runs.",
        "Visit us in store or use the size guide online, and remember that every pair is covered by our 30-day returns, even if you've taken it for a test run.",
      ],
  },
  {
    slug: "flat-soles-vs-foam",
    date: "2026-11-09",
    tag: "Training",
    title: "Flat soles vs. foam: what to lift in",
    excerpt: "Why the softest shoe in your rotation might be the worst one for squat day.",
    image: "/images/journal-train.webp",
    readMinutes: 4,
    relatedCategory: "Training",
    body: [
        "Soft foam is brilliant for running because it absorbs impact. Under a heavy barbell, that same squish becomes a wobble. Energy that should go into the lift is lost into the midsole.",
        "Flat, firm soles keep you closer to the floor and give you a stable platform. That's why classic court shoes with thin rubber cupsoles are a gym favourite.",
        "If you do a mix of conditioning and lifting, look for a cross-trainer with a firm heel and a little forefoot flexibility.",
        "Whatever you choose, a snug heel matters. Your foot should never slide inside the shoe when you push through the floor.",
      ],
  },
  {
    slug: "the-high-top-never-left",
    date: "2026-10-27",
    tag: "Style Guide",
    title: "Why the high-top never really left",
    excerpt: "From the court to the stage to the street: a short history of the silhouette that keeps coming back.",
    image: "/images/journal-canvas-hi.webp",
    readMinutes: 6,
    relatedCategory: "Skate",
    body: [
        "The high-top was born out of necessity. Early basketball players wanted ankle support, and canvas uppers that rose above the joint were the best technology of the time.",
        "By the '70s and '80s the silhouette had jumped from the court to the stage. Musicians and skaters adopted it for the same reasons athletes had: it was durable, cheap and it looked good worn hard.",
        "Today the high-top sits comfortably in both worlds: performance on the court, a wardrobe staple everywhere else.",
        "How to wear it now: keep trousers cropped or cuffed so the collar shows, and let the shoe be the loudest thing in the outfit.",
      ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);

/* ───────────── help centre ───────────── */

export const faqs = [
  { q: "Are your sneakers authentic?", a: "Yes. Every pair is inspected by our in-house team before it ships and comes with a Stride authenticity card." },
  { q: "How long does delivery take?", a: "Standard delivery in Thailand takes 1–3 business days. Express is next-day for orders placed before 2 pm. International orders arrive in 3–10 business days." },
  { q: "Can I return a pair I've worn?", a: "You can return any pair within 30 days, even if you've tried them on outside. Pairs must be clean and in their original box." },
  { q: "How do limited drops work?", a: "New drops go live every Friday at 10:00 (GMT+7). Sign up for notifications on the product page to get an email the moment it goes live. Limited releases are one pair per customer." },
  { q: "Which payment methods do you accept?", a: "Visa, Mastercard, PromptPay QR and cash on delivery within Thailand." },
  { q: "Do you restock sold-out sizes?", a: "Core styles are restocked regularly. Limited releases usually are not, but you can add them to your wishlist." },
];

export const sizeChart = [
  { us: "6", uk: "5.5", eu: "38.5", cm: "24" },
  { us: "6.5", uk: "6", eu: "39", cm: "24.5" },
  { us: "7", uk: "6", eu: "40", cm: "25" },
  { us: "7.5", uk: "6.5", eu: "40.5", cm: "25.5" },
  { us: "8", uk: "7", eu: "41", cm: "26" },
  { us: "8.5", uk: "7.5", eu: "42", cm: "26.5" },
  { us: "9", uk: "8", eu: "42.5", cm: "27" },
  { us: "9.5", uk: "8.5", eu: "43", cm: "27.5" },
  { us: "10", uk: "9", eu: "44", cm: "28" },
  { us: "10.5", uk: "9.5", eu: "44.5", cm: "28.5" },
  { us: "11", uk: "10", eu: "45", cm: "29" },
  { us: "12", uk: "11", eu: "46", cm: "30" },
];

/** Help copy may contain {free}, {standard} and {express} — filled per currency. */
export type HelpPage = {
  slug: string;
  title: string;
  intro: string;
  sections: { heading: string; body: string }[];
};

export const helpPages: HelpPage[] = [
  {
    slug: "shipping",
    title: "Shipping",
    intro: "Fast, tracked delivery on every order, free in Thailand over {free}.",
    sections: [
      { heading: "Standard delivery", body: "1–3 business days within Thailand. Free on orders over {free}, otherwise {standard}." },
      { heading: "Express delivery", body: "Next business day for orders placed before 2 pm (GMT+7). {express} flat rate." },
      { heading: "International", body: "We ship to 60+ countries with tracked delivery in 3–10 business days." },
      { heading: "Tracking", body: "You'll receive a tracking link by email as soon as your order leaves our warehouse." },
    ],
  },
  {
    slug: "returns",
    title: "Returns",
    intro: "30 days to change your mind. Wear-tested pairs are welcome.",
    sections: [
      { heading: "How to return", body: "Go to your account, choose the order and select \"Return items\". Drop the parcel at any partner courier point. The label is free." },
      { heading: "Conditions", body: "Shoes should be clean and returned in the original box with all tags and the authenticity card." },
      { heading: "Refunds", body: "Refunds are issued to your original payment method within 5 business days of the return arriving." },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy policy",
    intro: "We collect only what we need to deliver your order and never sell your data.",
    sections: [
      { heading: "What we collect", body: "Your name, contact details and shipping address to fulfil orders; and, only if you opt in, your email address for marketing." },
      { heading: "How we use it", body: "To process orders, provide customer support and, with your consent, send you news about drops and offers." },
      { heading: "Your rights", body: "Under the Thai PDPA you may request access to, correction of, or deletion of your personal data by contacting hello@stride.co." },
    ],
  },
  {
    slug: "terms",
    title: "Terms of service",
    intro: "The short version: be kind, buy authentic, and enjoy your pairs.",
    sections: [
      { heading: "Orders", body: "Orders are confirmed once payment is received. We may cancel orders that breach limited-release purchase limits." },
      { heading: "Pricing", body: "Prices include VAT where applicable. If a pricing error occurs we'll contact you before shipping." },
      { heading: "Limited releases", body: "Limited drops are one pair per customer." },
    ],
  },
];

export const getHelpPage = (slug: string) => helpPages.find((p) => p.slug === slug);
