export interface BlogSection {
  heading: string;
  paragraphs: string[];
}

export interface BlogPost {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  slug: string;
  category: string;
  categoryFilter: "RETAIL" | "TRADE" | "HEALTHCARE" | "SUSTAINABILITY" | "SENSORY" | "ENTERPRISE";
  corridor: string;
  author: string;
  authorRole: string;
  date: string;
  publishedIso: string;
  readMinutes: number;
  summary: string;
  keyTakeaway: string;
  sections: BlogSection[];
  image: string;
  tags: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "blog-01",
    code: "STR-FN-01",
    title: "What to check before choosing a distributor in Kenya",
    subtitle:
      "A working checklist for comparing coverage, capacity and what you can verify independently.",
    slug: "what-to-check-before-choosing-a-distributor-in-kenya",
    category: "Field Note · Distribution",
    categoryFilter: "TRADE",
    corridor: "Kenya",
    author: "Stratum Research Desk",
    authorRole: "Nairobi, Kenya",
    date: "October 2026",
    publishedIso: "2026-10-20",
    readMinutes: 6,
    summary:
      "Choosing a local distributor is often the highest-leverage decision in a Kenya market entry. Before signing exclusivity terms, brands need independent evidence on actual route coverage, warehouse capacity, working-capital health, and competing lines already carried.",
    keyTakeaway:
      "Separate what a prospective distributor claims on paper from what independent shop checks, customer references, and site visits can verify on the ground.",
    sections: [
      {
        heading: "The Business Question",
        paragraphs: [
          "When entering Kenya, manufacturers and regional brands often receive confident coverage maps from prospective distributors. The practical question is straightforward: can this partner consistently reach the exact retail channels where our buyers shop—without letting our product sit behind higher-margin competing lines?",
        ],
      },
      {
        heading: "Four Areas to Verify Independently",
        paragraphs: [
          "1. Real route coverage: Distinguish between formal supermarket accounts in Nairobi and active van-sales routes serving neighborhood dukas and upcountry towns. Spot-checking a sample of retail outlets along claimed routes reveals true presence quickly.",
          "2. Operating capacity and storage: Confirm warehouse space, cold-chain or dry-storage suitability, fleet availability, and realistic restocking frequency.",
          "3. Competing brand conflicts: Understand which products already drive the distributor's core revenue so your brand does not become a low-priority catalogue addition.",
          "4. Commercial references and payment discipline: Gather candid feedback from current suppliers and retail stockists regarding delivery reliability and credit terms.",
        ],
      },
      {
        heading: "What Still Requires Field Validation",
        paragraphs: [
          "Desktop checks alone cannot confirm actual shelf execution or retailer trust. Any shortlist should be validated through targeted field interviews and direct site visits before final commercial agreements are signed.",
        ],
      },
    ],
    image: "/images/landing-port.jpg",
    tags: ["Kenya", "Distribution", "Partner Due Diligence", "Market Entry"],
  },
  {
    id: "blog-02",
    code: "STR-ART-02",
    title: "Pricing in informal retail",
    subtitle:
      "What store visits can tell you that desk research can miss.",
    slug: "pricing-in-informal-retail",
    category: "Retail & Fieldwork",
    categoryFilter: "RETAIL",
    corridor: "Kenya & East Africa",
    author: "Stratum Research Desk",
    authorRole: "Nairobi, Kenya",
    date: "October 2026",
    publishedIso: "2026-10-14",
    readMinutes: 5,
    summary:
      "Recommended retail prices printed on distributor sheets frequently diverge from what shoppers actually pay at neighborhood dukas and open-air kiosks. Direct store visits uncover real cash price points, pack-size preferences, and stockout substitution.",
    keyTakeaway:
      "In cash-first neighborhood retail, daily working-capital velocity and pack-size affordability shape shelf survival as much as headline brand awareness.",
    sections: [
      {
        heading: "Why Formal Price Lists Miss Street Reality",
        paragraphs: [
          "Desktop estimates typically draw on modern supermarket catalogues or distributor price cards. Across neighborhood dukas and roadside kiosks, actual counter prices reflect local transport costs, credit terms, and single-unit breaking of bulk packs.",
        ],
      },
      {
        heading: "What Direct Store Visits Uncover",
        paragraphs: [
          "Structured retail visits show which unit sizes move daily, where shopkeepers hesitate to stock slow-turning packs, and which rival brand gets recommended when a leading SKU runs out of stock.",
          "Separating observed shelf facts from assumptions lets product and sales teams calibrate packaging and wholesale margins before committing wide distribution spend.",
        ],
      },
    ],
    image: "/images/landing-kiosk.jpg",
    tags: ["Informal Retail", "Pricing", "Fieldwork", "FMCG"],
  },
  {
    id: "blog-03",
    code: "STR-ART-03",
    title: "Feasibility before funding",
    subtitle:
      "The assumptions to test before committing capital.",
    slug: "feasibility-before-funding",
    category: "Market Entry & Feasibility",
    categoryFilter: "ENTERPRISE",
    corridor: "East Africa",
    author: "Stratum Research Desk",
    authorRole: "Nairobi, Kenya",
    date: "September 2026",
    publishedIso: "2026-09-24",
    readMinutes: 6,
    summary:
      "Regional growth projections often look compelling in top-down pitch decks, yet new launches stall on local unit economics, channel friction, or regulatory lead times. Testing core demand and cost assumptions early protects capital.",
    keyTakeaway:
      "A disciplined feasibility brief makes assumptions explicit and clarifies whether to proceed, run a smaller pilot, or pause before capital is locked in.",
    sections: [
      {
        heading: "Moving From Regional Averages to Local Evidence",
        paragraphs: [
          "Macro population and GDP figures rarely answer whether a specific product will sell at a viable margin in Nairobi, Mombasa, or Kisumu. Decision-makers need grounded answers on real buyer willingness-to-pay, incumbent switching friction, and landed operating costs.",
        ],
      },
      {
        heading: "Three Assumptions Worth Testing Early",
        paragraphs: [
          "1. Addressable buyer demand at your real price point—not a theoretical discount.",
          "2. Practical route-to-market cost, including wholesaler margins, credit cycles, and last-mile delivery.",
          "3. Licensing, standards approvals, and local operational bottlenecks that could shift launch timelines.",
        ],
      },
    ],
    image: "/images/landing-nairobi-skyline.jpg",
    tags: ["Feasibility", "Market Entry", "Investment Decisions"],
  },
  {
    id: "blog-04",
    code: "STR-ART-04",
    title: "From leads to a shortlist",
    subtitle:
      "What to document before introducing a local partner.",
    slug: "from-leads-to-a-shortlist",
    category: "Partner Due Diligence",
    categoryFilter: "TRADE",
    corridor: "Africa & Emerging Markets",
    author: "Stratum Research Desk",
    authorRole: "Nairobi, Kenya",
    date: "September 2026",
    publishedIso: "2026-09-10",
    readMinutes: 5,
    summary:
      "Warm introductions are valuable only when both sides are genuinely aligned on scale, capabilities, and governance. Documenting objective screening criteria turns an unstructured list of leads into a decision-ready shortlist.",
    keyTakeaway:
      "A clear partner screening matrix documents verified facts alongside open follow-up questions so commercial meetings start on solid ground.",
    sections: [
      {
        heading: "Why Unstructured Introductions Stall",
        paragraphs: [
          "Many cross-border partnership discussions lose months because fundamental mismatches—minimum order volumes, geographic reach, licensing status, or payment expectations—surface only after lengthy meetings.",
        ],
      },
      {
        heading: "What a Useful Screening File Includes",
        paragraphs: [
          "Before any commercial introduction, we recommend documenting company registration basics, active product portfolio, geographic coverage, estimated operating capacity, and a focused list of questions that still need direct verification during management meetings.",
        ],
      },
    ],
    image: "/images/landing-executive.jpg",
    tags: ["Intermediation", "Partner Screening", "Due Diligence"],
  },
  {
    id: "blog-05",
    code: "STR-ART-05",
    title: "Local-language sensory testing for consumer products",
    subtitle:
      "Why evaluating food, beverage and personal-care items in everyday local languages reveals nuances missed by standard questionnaires.",
    slug: "sensory-testing-local-dialects-fmcg-formulation",
    category: "Sensory & Consumer Research",
    categoryFilter: "SENSORY",
    corridor: "Kenya & East Africa",
    author: "Stratum Research Desk",
    authorRole: "Nairobi, Kenya",
    date: "August 2026",
    publishedIso: "2026-08-15",
    readMinutes: 5,
    summary:
      "Launching a consumer product without local-language sensory feedback risks misreading taste, fragrance, packaging durability, and real household usage habits.",
    keyTakeaway:
      "Evaluating formulations in everyday usage contexts surfaces honest adjustments before expensive commercial production runs.",
    sections: [
      {
        heading: "Capturing Honest Consumer Language",
        paragraphs: [
          "Translated English rating scales can compress natural expressions describing sweetness, aroma, texture, or aftertaste. Moderating blind trials in Kiswahili and local languages encourages candid, actionable feedback.",
        ],
      },
      {
        heading: "Testing Under Real Household Conditions",
        paragraphs: [
          "Observing how products perform during everyday preparation and storage helps brands catch packaging or formulation issues early.",
        ],
      },
    ],
    image: "/images/landing-market-produce.jpg",
    tags: ["Sensory Testing", "Consumer Research", "Product Formulation"],
  },
];

export function getBlogByIdOrSlug(idOrSlug: string): BlogPost | undefined {
  return BLOG_POSTS.find(
    (post) => post.slug === idOrSlug || post.id === idOrSlug
  );
}
