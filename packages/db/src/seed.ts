import * as dotenv from "dotenv";
import { eq } from "drizzle-orm";
import { db, conn } from "./client";
import {
  currencies,
  countries,
  regions,
  regulatoryJurisdictions,
  tradeCorridors,
  tradeCorridorCountries,
  roles,
  permissions,
  rolePermissions,
  editorialAuthors,
  contentCategories,
  tags,
  blogPosts,
  blogPostTags,
  researchReports,
  pollSeries,
  polls,
  pollOptions,
  marketplaceCategories,
  subscriptionPlans,
  jobPostings,
  namingSeries,
  departments,
  conversations,
} from "./schema";
import { PERMISSION_KEYS, SYSTEM_ROLES } from "./rbac";
import { DEFAULT_NAMING_SERIES } from "./documents";

dotenv.config({ path: "../../.env" });

async function seed() {
  console.log("Seeding Stratum Research Platform database...");

  // --------------------------------------------------------------------------
  // 1. CURRENCIES (ISO-4217)
  // --------------------------------------------------------------------------
  await db
    .insert(currencies)
    .values([
      { code: "USD", name: "US Dollar", symbol: "$", exchangeRateToUsd: "1.000000", isBase: true },
      { code: "KES", name: "Kenyan Shilling", symbol: "KSh", exchangeRateToUsd: "129.500000", isBase: false },
      { code: "NGN", name: "Nigerian Naira", symbol: "₦", exchangeRateToUsd: "1550.000000", isBase: false },
      { code: "ZAR", name: "South African Rand", symbol: "R", exchangeRateToUsd: "18.200000", isBase: false },
      { code: "TZS", name: "Tanzanian Shilling", symbol: "TSh", exchangeRateToUsd: "2650.000000", isBase: false },
      { code: "UGX", name: "Ugandan Shilling", symbol: "USh", exchangeRateToUsd: "3700.000000", isBase: false },
      { code: "RWF", name: "Rwandan Franc", symbol: "FRw", exchangeRateToUsd: "1360.000000", isBase: false },
      { code: "GHS", name: "Ghanaian Cedi", symbol: "GH₵", exchangeRateToUsd: "15.400000", isBase: false },
      { code: "CNY", name: "Chinese Yuan", symbol: "¥", exchangeRateToUsd: "7.240000", isBase: false },
      { code: "INR", name: "Indian Rupee", symbol: "₹", exchangeRateToUsd: "84.100000", isBase: false },
    ])
    .onConflictDoNothing();

  // --------------------------------------------------------------------------
  // 2. COUNTRIES & KEY SUBNATIONAL REGIONS
  // --------------------------------------------------------------------------
  const countrySeed = [
    {
      code: "KEN",
      iso2: "KE",
      name: "Kenya",
      capital: "Nairobi",
      region: "Sub-Saharan Africa",
      subregion: "East Africa",
      defaultCurrencyCode: "KES",
      phoneCode: "+254",
      economicBlocs: ["EAC", "AfCFTA", "COMESA"],
      riskRating: "3.10",
    },
    {
      code: "NGA",
      iso2: "NG",
      name: "Nigeria",
      capital: "Abuja",
      region: "Sub-Saharan Africa",
      subregion: "West Africa",
      defaultCurrencyCode: "NGN",
      phoneCode: "+234",
      economicBlocs: ["ECOWAS", "AfCFTA"],
      riskRating: "3.85",
    },
    {
      code: "ZAF",
      iso2: "ZA",
      name: "South Africa",
      capital: "Pretoria",
      region: "Sub-Saharan Africa",
      subregion: "Southern Africa",
      defaultCurrencyCode: "ZAR",
      phoneCode: "+27",
      economicBlocs: ["SADC", "AfCFTA", "SACU"],
      riskRating: "2.95",
    },
    {
      code: "TZA",
      iso2: "TZ",
      name: "Tanzania",
      capital: "Dodoma",
      region: "Sub-Saharan Africa",
      subregion: "East Africa",
      defaultCurrencyCode: "TZS",
      phoneCode: "+255",
      economicBlocs: ["EAC", "SADC", "AfCFTA"],
      riskRating: "3.20",
    },
    {
      code: "UGA",
      iso2: "UG",
      name: "Uganda",
      capital: "Kampala",
      region: "Sub-Saharan Africa",
      subregion: "East Africa",
      defaultCurrencyCode: "UGX",
      phoneCode: "+256",
      economicBlocs: ["EAC", "AfCFTA"],
      riskRating: "3.45",
    },
    {
      code: "RWA",
      iso2: "RW",
      name: "Rwanda",
      capital: "Kigali",
      region: "Sub-Saharan Africa",
      subregion: "East Africa",
      defaultCurrencyCode: "RWF",
      phoneCode: "+250",
      economicBlocs: ["EAC", "AfCFTA"],
      riskRating: "2.60",
    },
    {
      code: "GHA",
      iso2: "GH",
      name: "Ghana",
      capital: "Accra",
      region: "Sub-Saharan Africa",
      subregion: "West Africa",
      defaultCurrencyCode: "GHS",
      phoneCode: "+233",
      economicBlocs: ["ECOWAS", "AfCFTA"],
      riskRating: "3.50",
    },
    {
      code: "CHN",
      iso2: "CN",
      name: "China",
      capital: "Beijing",
      region: "East Asia",
      subregion: "East Asia",
      defaultCurrencyCode: "CNY",
      phoneCode: "+86",
      economicBlocs: ["RCEP"],
      riskRating: "2.40",
    },
    {
      code: "IND",
      iso2: "IN",
      name: "India",
      capital: "New Delhi",
      region: "South Asia",
      subregion: "South Asia",
      defaultCurrencyCode: "INR",
      phoneCode: "+91",
      economicBlocs: ["SAARC"],
      riskRating: "2.75",
    },
  ];

  await db.insert(countries).values(countrySeed).onConflictDoNothing();

  const allCountries = await db.select().from(countries);
  const countryByCode = new Map(allCountries.map((c) => [c.code, c.id]));

  const kenyaId = countryByCode.get("KEN");
  const nigeriaId = countryByCode.get("NGA");
  const zafId = countryByCode.get("ZAF");

  if (kenyaId && nigeriaId && zafId) {
    await db
      .insert(regions)
      .values([
        { countryId: kenyaId, name: "Nairobi County", code: "KE-30", type: "COUNTY", coordinates: { lat: -1.2921, lng: 36.8219 } },
        { countryId: kenyaId, name: "Mombasa County", code: "KE-28", type: "COUNTY", coordinates: { lat: -4.0435, lng: 39.6682 } },
        { countryId: kenyaId, name: "Kiambu County", code: "KE-13", type: "COUNTY", coordinates: { lat: -1.1714, lng: 36.8356 } },
        { countryId: nigeriaId, name: "Lagos", code: "NG-LA", type: "STATE", coordinates: { lat: 6.5244, lng: 3.3792 } },
        { countryId: zafId, name: "Gauteng", code: "ZA-GP", type: "PROVINCE", coordinates: { lat: -26.2708, lng: 28.1123 } },
      ])
      .onConflictDoNothing();

    // Seed statutory data-protection & human-subjects ethics frameworks
    const existingJurisdictions = await db.select().from(regulatoryJurisdictions);
    if (existingJurisdictions.length === 0) {
      await db.insert(regulatoryJurisdictions).values([
        {
          countryId: kenyaId,
          frameworkName: "KDPA (Kenya Data Protection Act 2019) & NACOSTI",
          dataResidencyMandatory: false,
          crossBorderTransferRestricted: true,
          minConsentAge: "18",
          complianceNotes: "Requires NACOSTI research license for national surveys and explicit informed consent + ODPC transfer safeguards.",
        },
        {
          countryId: nigeriaId,
          frameworkName: "NDPA / NDPR (Nigeria Data Protection Act) & NHREC",
          dataResidencyMandatory: false,
          crossBorderTransferRestricted: true,
          minConsentAge: "18",
          complianceNotes: "Requires NHREC clearance for sensitive human-subjects protocols and NDPC adequacy for cross-border PII.",
        },
        {
          countryId: zafId,
          frameworkName: "POPIA (Protection of Personal Information Act)",
          dataResidencyMandatory: false,
          crossBorderTransferRestricted: true,
          minConsentAge: "18",
          complianceNotes: "Requires verifiable informed consent, guardian co-consent for minors, and Information Regulator compliance.",
        },
      ]);
    }
  }

  // --------------------------------------------------------------------------
  // 3. TRADE CORRIDORS
  // --------------------------------------------------------------------------
  await db
    .insert(tradeCorridors)
    .values([
      {
        code: "EAST_AFRICA",
        name: "East Africa Corridors (Nairobi & Northern Corridor)",
        scope: "REGIONAL",
        originRegion: "Kenya",
        destinationRegion: "EAC",
      },
      {
        code: "WEST_AFRICA",
        name: "West Africa Corridor (ECOWAS Belt)",
        scope: "REGIONAL",
        originRegion: "Nigeria",
        destinationRegion: "ECOWAS",
      },
      {
        code: "SOUTHERN_AFRICA",
        name: "Southern Africa Corridor (SADC Belt)",
        scope: "REGIONAL",
        originRegion: "South Africa",
        destinationRegion: "SADC",
      },
      {
        code: "ASIA_AFRICA",
        name: "Asia-to-Africa Trade Corridor (China & India Desks)",
        scope: "BILATERAL",
        originRegion: "Asia",
        destinationRegion: "Sub-Saharan Africa",
      },
      {
        code: "REGIONAL_TRADE",
        name: "Pan-African AfCFTA Regional Trade",
        scope: "PAN_AFRICAN",
        originRegion: "Pan-Africa",
        destinationRegion: "Pan-Africa",
      },
    ])
    .onConflictDoNothing();

  const allCorridors = await db.select().from(tradeCorridors);
  const corridorByCode = new Map(allCorridors.map((c) => [c.code, c.id]));

  const eastAfricaId = corridorByCode.get("EAST_AFRICA");
  const asiaAfricaId = corridorByCode.get("ASIA_AFRICA");
  const regionalTradeId = corridorByCode.get("REGIONAL_TRADE");

  if (eastAfricaId && kenyaId) {
    const eaCodes = ["KEN", "TZA", "UGA", "RWA"];
    await db
      .insert(tradeCorridorCountries)
      .values(
        eaCodes
          .map((code) => countryByCode.get(code))
          .filter((id): id is string => Boolean(id))
          .map((countryId) => ({ corridorId: eastAfricaId, countryId, role: "MEMBER" }))
      )
      .onConflictDoNothing();
  }

  // --------------------------------------------------------------------------
  // 4. RBAC PERMISSIONS, SYSTEM ROLES & ROLE-PERMISSION MATRIX
  // --------------------------------------------------------------------------
  const permissionValues = PERMISSION_KEYS.map((key) => {
    const [domain = "core", resource = "general", action = "read"] = key.split(":");
    return {
      key,
      domain,
      resource,
      action,
      description: `Allows ${action} on ${domain} ${resource}`,
    };
  });

  await db.insert(permissions).values(permissionValues).onConflictDoNothing();

  await db
    .insert(roles)
    .values(
      SYSTEM_ROLES.map((r) => ({
        slug: r.slug,
        name: r.name,
        description: r.description,
        scope: r.scope,
        isSystem: true,
        priority: r.priority,
      }))
    )
    .onConflictDoNothing();

  const dbRoles = await db.select().from(roles);
  const dbPerms = await db.select().from(permissions);
  const roleIdBySlug = new Map(dbRoles.map((r) => [r.slug, r.id]));
  const permIdByKey = new Map(dbPerms.map((p) => [p.key, p.id]));

  const rpRows: Array<{ roleId: string; permissionId: string }> = [];
  for (const roleDef of SYSTEM_ROLES) {
    const roleId = roleIdBySlug.get(roleDef.slug);
    if (!roleId) continue;
    for (const permKey of roleDef.permissions) {
      const permissionId = permIdByKey.get(permKey);
      if (permissionId) {
        rpRows.push({ roleId, permissionId });
      }
    }
  }
  if (rpRows.length > 0) {
    await db.insert(rolePermissions).values(rpRows).onConflictDoNothing();
  }

  // --------------------------------------------------------------------------
  // 4B. FRAPPE-STYLE NAMING SERIES (20 SUBMITTABLE DOCUMENT TYPES)
  // --------------------------------------------------------------------------
  await db
    .insert(namingSeries)
    .values(
      DEFAULT_NAMING_SERIES.map((s) => ({
        seriesKey: s.seriesKey,
        documentType: s.documentType,
        organizationId: null,
        label: s.label,
        prefixTemplate: s.prefixTemplate,
        padLength: s.padLength,
        resetPeriod: s.resetPeriod,
        isDefault: true,
        isActive: true,
      }))
    )
    .onConflictDoNothing();

  // --------------------------------------------------------------------------
  // 5. EDITORIAL AUTHORS, CATEGORIES, TAGS, SAMPLE BLOGS & REPORTS
  // --------------------------------------------------------------------------
  await db
    .insert(editorialAuthors)
    .values([
      {
        slug: "dr-evans-ochieng-retail-desk",
        displayName: "Dr. Evans Ochieng & Stratum Retail Intelligence Desk",
        roleTitle: "Head of Retail Intelligence • Nairobi Operations Desk",
        deskLocation: "Nairobi HQ",
      },
      {
        slug: "asia-africa-intermediation-desk",
        displayName: "Asia-Africa Bilateral Intermediation Desk",
        roleTitle: "Commercial Intermediation Lead • Nairobi Operations Desk",
        deskLocation: "Nairobi HQ",
      },
      {
        slug: "stratum-environmental-governance",
        displayName: "Environmental Governance & Materials Practice",
        roleTitle: "Sustainability Research Lead • Nairobi HQ",
        deskLocation: "Nairobi HQ",
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(contentCategories)
    .values([
      { slug: "retail-telemetry-fmcg", name: "Retail Telemetry & FMCG", filterCode: "RETAIL", scope: "ALL", sortOrder: 1 },
      { slug: "bilateral-trade-sourcing", name: "Bilateral Trade & Sourcing", filterCode: "TRADE", scope: "ALL", sortOrder: 2 },
      { slug: "healthcare-pharmaceuticals", name: "Healthcare & Pharmaceuticals", filterCode: "HEALTHCARE", scope: "ALL", sortOrder: 3 },
      { slug: "sustainability-circular-economy", name: "Sustainability & Circular Economy", filterCode: "SUSTAINABILITY", scope: "ALL", sortOrder: 4 },
      { slug: "sensory-consumer-psychology", name: "Sensory & Consumer Psychology", filterCode: "SENSORY", scope: "ALL", sortOrder: 5 },
      { slug: "enterprise-tech-strategy", name: "Enterprise Technology & Strategy", filterCode: "ENTERPRISE", scope: "ALL", sortOrder: 6 },
    ])
    .onConflictDoNothing();

  await db
    .insert(tags)
    .values([
      { slug: "informal-trade", name: "Informal Trade" },
      { slug: "fmcg-velocity", name: "FMCG Velocity" },
      { slug: "east-africa-retail", name: "East Africa Retail" },
      { slug: "afcfta", name: "AfCFTA" },
      { slug: "direct-sourcing", name: "Direct Sourcing" },
    ])
    .onConflictDoNothing();

  const [retailAuthor] = await db
    .select()
    .from(editorialAuthors)
    .where(eq(editorialAuthors.slug, "dr-evans-ochieng-retail-desk"))
    .limit(1);
  const [retailCategory] = await db
    .select()
    .from(contentCategories)
    .where(eq(contentCategories.slug, "retail-telemetry-fmcg"))
    .limit(1);
  const [tradeCategory] = await db
    .select()
    .from(contentCategories)
    .where(eq(contentCategories.slug, "bilateral-trade-sourcing"))
    .limit(1);

  if (retailAuthor && retailCategory) {
    await db
      .insert(blogPosts)
      .values([
        {
          docCode: "STR-BLG-2026-00001",
          namingSeriesKey: "BLOG_POST",
          docStatus: "SUBMITTED",
          submittedAt: new Date("2026-10-01T08:00:00Z"),
          slug: "why-supermarket-audits-miss-african-retail",
          title: "Why Supermarket Audits Miss 84% of African Retail: The Informal Kiosk Reality",
          subtitle:
            "Conventional retail audits focus on organized hypermarkets, ignoring the thousands of neighborhood dukas and informal kiosks driving daily consumer liquidity.",
          summary:
            "In East Africa, over 84% of staple FMCG purchases occur in cash-and-carry dukas where product turnover is measured in single-unit sachets.",
          keyTakeaway:
            "Single-coin packaging (KES 20 / KES 50) achieves 3.8x faster inventory turns than bulk family-size SKUs across informal retail dukas.",
          bodyMarkdown:
            "For decades, global consumer goods conglomerates entering Sub-Saharan Africa have relied on syndicated retail audit databases imported from OECD economies.\n\nStratum's continuous retail field sweeps reveal that informal merchant shelf decisions are dictated by daily working capital velocity rather than long-term brand marketing.",
          bodyParagraphs: [
            "For decades, global consumer goods conglomerates entering Sub-Saharan Africa have relied on syndicated retail audit databases imported from OECD economies.",
            "Stratum's continuous retail field sweeps reveal that informal merchant shelf decisions are dictated by daily working capital velocity rather than long-term brand marketing.",
          ],
          coverImageUrl: "/images/landing-kiosk.jpg",
          authorId: retailAuthor.id,
          categoryId: retailCategory.id,
          corridorId: eastAfricaId ?? null,
          countryId: kenyaId ?? null,
          readTimeMinutes: 8,
          status: "PUBLISHED",
          isFeatured: true,
          publishedAt: new Date("2026-10-01T08:00:00Z"),
        },
      ])
      .onConflictDoNothing();

    const [leadPost] = await db
      .select()
      .from(blogPosts)
      .where(eq(blogPosts.slug, "why-supermarket-audits-miss-african-retail"))
      .limit(1);
    const allTags = await db.select().from(tags);
    if (leadPost) {
      await db
        .insert(blogPostTags)
        .values(
          allTags
            .filter((t) => ["informal-trade", "fmcg-velocity", "east-africa-retail"].includes(t.slug))
            .map((t) => ({ postId: leadPost.id, tagId: t.id }))
        )
        .onConflictDoNothing();
    }

    await db
      .insert(researchReports)
      .values([
        {
          code: "REP-FMCG-26",
          namingSeriesKey: "RESEARCH_REPORT",
          docStatus: "SUBMITTED",
          submittedAt: new Date("2026-09-15T08:00:00Z"),
          slug: "pan-african-fmcg-informal-retail-price-velocity-2026",
          title: "Pan-African FMCG & Informal Retail Price Velocity Report",
          sector: "Consumer Goods & Informal Retail",
          categoryId: retailCategory.id,
          corridorId: regionalTradeId ?? null,
          classification: "EXECUTIVE_STUDY",
          publishedPeriod: "Q3 2026",
          sampleSizeLabel: "14,200+ Retail Kiosks Audited",
          methodology: "GPS spatial retail census, weekly price sweeps, and wholesale margin triangulation",
          executiveSummary:
            "A comprehensive ground-truth audit of informal retail kiosks, spaza shops, and open-air wet markets evaluating off-shelf availability, price resistance thresholds, and SKU velocity.",
          highlights: [
            "84% of FMCG transaction volume occurs in unmapped informal retail and corner dukas",
            "Subnational price variations up to 38% between coastal ports and interior overland towns",
            "Stockout rates drop 22% when local wholesale distributors operate verified cold-chains",
          ],
          pageCount: 64,
          accessTier: "PAID_SINGLE",
          priceUsd: "1450.00",
          currencyCode: "USD",
          authorId: retailAuthor.id,
          status: "PUBLISHED",
          publishedAt: new Date("2026-09-15T08:00:00Z"),
        },
        {
          code: "REP-TRD-26",
          namingSeriesKey: "RESEARCH_REPORT",
          docStatus: "SUBMITTED",
          submittedAt: new Date("2026-06-20T08:00:00Z"),
          slug: "china-africa-trade-corridor-sourcing-distributor-vetting-2026",
          title: "China-Africa Trade Corridor: Cross-Border Sourcing & Distributor Vetting",
          sector: "Bilateral Trade & Sourcing",
          categoryId: tradeCategory?.id ?? retailCategory.id,
          corridorId: asiaAfricaId ?? null,
          classification: "DEAL_ROOM_DOSSIER",
          publishedPeriod: "Q2 2026",
          sampleSizeLabel: "620+ Audited Manufacturers",
          methodology: "On-site factory inspections in Guangdong/Zhejiang, customs manifest scans, and Tier-1 warehouse audits",
          executiveSummary:
            "A strategic assessment of bilateral trade flows between manufacturing hubs in Shenzhen, Guangzhou, and Yiwu, and key African commercial ports.",
          highlights: [
            "Direct factory price benchmarking for electronics, solar hardware, and industrial packaging",
            "AfCFTA tariff reduction roadmaps and customs clearance timeline benchmarks",
            "Due diligence protocols for verifying Tier-1 African wholesale importers and escrow safeguards",
          ],
          pageCount: 72,
          accessTier: "PAID_SINGLE",
          priceUsd: "1950.00",
          currencyCode: "USD",
          authorId: retailAuthor.id,
          status: "PUBLISHED",
          publishedAt: new Date("2026-06-20T08:00:00Z"),
        },
      ])
      .onConflictDoNothing();
  }

  // --------------------------------------------------------------------------
  // 6. SAMPLE STRATUM POLL SERIES & LIVE PUBLIC POLL
  // --------------------------------------------------------------------------
  await db
    .insert(pollSeries)
    .values([
      {
        slug: "east-africa-consumer-pulse",
        title: "East Africa Consumer & Retail Pulse",
        description: "Monthly public sentiment tracking on household basket shifts, mobile money, and FMCG pricing.",
        cadence: "MONTHLY",
        corridorId: eastAfricaId ?? null,
        isPublic: true,
      },
    ])
    .onConflictDoNothing();

  const [pulseSeries] = await db
    .select()
    .from(pollSeries)
    .where(eq(pollSeries.slug, "east-africa-consumer-pulse"))
    .limit(1);

  await db
    .insert(polls)
    .values([
      {
        docCode: "STR-POL-2026-00001",
        namingSeriesKey: "POLL",
        docStatus: "SUBMITTED",
        submittedAt: new Date(),
        seriesId: pulseSeries?.id ?? null,
        waveNumber: 1,
        countryId: kenyaId ?? null,
        corridorId: eastAfricaId ?? null,
        slug: "east-africa-duka-cashless-preference-q4-2026",
        title: "Neighborhood Duka Cashless Checkout Preference (Q4 2026)",
        questionText: "Which payment method do you most frequently use for daily neighborhood kiosk / duka purchases under KES 500?",
        description: "Stratum Polls rapid public telemetry measuring mobile money vs cash adoption across urban and peri-urban retail corridors.",
        pollType: "SINGLE_CHOICE",
        visibility: "PUBLIC",
        status: "LIVE",
        allowAnonymous: true,
        showLiveResults: true,
        samplePowerNote: "Live uncalibrated community tracker — weighted demographic snapshot published at close.",
        publishedAt: new Date(),
      },
    ])
    .onConflictDoNothing();

  const [livePoll] = await db
    .select()
    .from(polls)
    .where(eq(polls.slug, "east-africa-duka-cashless-preference-q4-2026"))
    .limit(1);

  if (livePoll) {
    const existingOpts = await db
      .select()
      .from(pollOptions)
      .where(eq(pollOptions.pollId, livePoll.id));
    if (existingOpts.length === 0) {
      await db.insert(pollOptions).values([
        { pollId: livePoll.id, orderIndex: 1, label: "Mobile Money (M-Pesa / Airtel Money)", colorHex: "#167D3C" },
        { pollId: livePoll.id, orderIndex: 2, label: "Physical Cash (Coins & Small Notes)", colorHex: "#002B49" },
        { pollId: livePoll.id, orderIndex: 3, label: "Tap-to-Pay / QR Merchant Card", colorHex: "#004B87" },
        { pollId: livePoll.id, orderIndex: 4, label: "Merchant Credit / End-of-Month Tab", colorHex: "#64748B" },
      ]);
    }
  }

  // --------------------------------------------------------------------------
  // 7. MARKETPLACE CATEGORIES & SUBSCRIPTION PLANS
  // --------------------------------------------------------------------------
  await db
    .insert(marketplaceCategories)
    .values([
      { slug: "research-dossiers", name: "Research Reports & Dossiers", productKind: "DIGITAL_REPORT", sortOrder: 1 },
      { slug: "telemetry-datasets", name: "Empirical Datasets & Microdata", productKind: "DIGITAL_DATASET", sortOrder: 2 },
      { slug: "tested-fmcg-products", name: "Market-Tested FMCG & Consumer Goods", productKind: "PHYSICAL_RETAIL", sortOrder: 3 },
      { slug: "b2b-wholesale-lots", name: "B2B Wholesale & Corridor Lots", productKind: "B2B_WHOLESALE", sortOrder: 4 },
      { slug: "advisory-packages", name: "Advisory & AI Training Packages", productKind: "ADVISORY_SERVICE", sortOrder: 5 },
    ])
    .onConflictDoNothing();

  await db
    .insert(subscriptionPlans)
    .values([
      {
        code: "STARTUP_MONTHLY",
        name: "Stratum Startup Intelligence",
        tier: "STARTUP",
        billingInterval: "MONTHLY",
        priceAmount: "299.00",
        currencyCode: "USD",
        seatLimit: 3,
        apiMonthlyLimit: 5000,
        reportCreditsMonthly: 1,
        features: ["Public & Syndicated Telemetry", "1 Research Dossier Credit / mo", "Polls Analytics Access"],
      },
      {
        code: "GROWTH_MONTHLY",
        name: "Stratum Growth Intelligence",
        tier: "GROWTH",
        billingInterval: "MONTHLY",
        priceAmount: "899.00",
        currencyCode: "USD",
        seatLimit: 10,
        apiMonthlyLimit: 50000,
        reportCreditsMonthly: 3,
        features: ["Full Intelligence Graph Query", "3 Research Dossier Credits / mo", "Deal Room Matching Access", "Custom Surveys"],
      },
      {
        code: "ENTERPRISE_ANNUAL",
        name: "Stratum Institutional Enterprise",
        tier: "ENTERPRISE",
        billingInterval: "ANNUAL",
        priceAmount: "24000.00",
        currencyCode: "USD",
        seatLimit: 50,
        apiMonthlyLimit: 500000,
        reportCreditsMonthly: 20,
        features: ["Unlimited Syndicated Dossiers", "Dedicated Nairobi Advisory Desk", "Bilateral Escrow Deal Rooms", "Enterprise API & Webhooks", "Synthetic + Field Hybrid Panels"],
      },
    ])
    .onConflictDoNothing();

  // --------------------------------------------------------------------------
  // 8. INSTITUTIONAL DEPARTMENTS, CAREERS/FELLOWSHIPS & PORTAL CHANNELS
  // --------------------------------------------------------------------------
  await db
    .insert(departments)
    .values([
      {
        code: "QUANT_ECON",
        name: "Quantitative & Econometric Modeling",
        description: "Survey architecture, statistical weighting, price elasticity & econometric studies.",
        corridorId: eastAfricaId ?? null,
      },
      {
        code: "FIELD_OPS",
        name: "Fieldwork & Ground Telemetry",
        description: "GPS-geofenced retail kiosk censuses, enumerator squads & field QA.",
        corridorId: eastAfricaId ?? null,
      },
      {
        code: "EDITORIAL",
        name: "Editorial & Publications Desk",
        description: "Stratum Blogs, peer-reviewed research papers, dossiers & market dispatches.",
        corridorId: eastAfricaId ?? null,
      },
      {
        code: "DEAL_DESK",
        name: "B2B Intermediation & Deal Room",
        description: "Distributor due diligence, bilateral NDAs, Asia-Africa sourcing & escrow.",
        corridorId: asiaAfricaId ?? null,
      },
      {
        code: "AI_LAB",
        name: "Stratum A.I. & Data Infrastructure",
        description: "Intelligence Graph, synthetic panels, NLP transcription & platform engineering.",
        corridorId: regionalTradeId ?? null,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(conversations)
    .values([
      {
        conversationType: "DEPARTMENT_CHANNEL",
        slug: "stratum-town-hall",
        title: "#stratum-town-hall",
        description: "Institution-wide updates for all employees, fellows, and volunteers.",
        isPrivate: false,
      },
      {
        conversationType: "DEPARTMENT_CHANNEL",
        slug: "research-paper-studio",
        title: "#research-paper-studio",
        description: "Peer review requests, methodology discussions, and manuscript collaboration.",
        isPrivate: false,
      },
    ])
    .onConflictDoNothing();

  await db
    .insert(jobPostings)
    .values([
      {
        docCode: "STR-JOB-2026-0001",
        namingSeriesKey: "JOB_POSTING",
        docStatus: "SUBMITTED",
        submittedAt: new Date(),
        slug: "senior-consumer-research-analyst-nairobi",
        title: "Senior Consumer Research Analyst",
        department: "Quantitative & Econometric Modeling",
        employmentType: "FULL_TIME",
        locationLabel: "East Africa HQ (Nairobi) / Hybrid",
        countryId: kenyaId ?? null,
        corridorId: eastAfricaId ?? null,
        isRemote: false,
        experienceLabel: "5+ Years Experience",
        description:
          "Design quantitative survey instruments, manage panel validation workflows, and translate raw consumer telemetry into client-ready commercial intelligence.",
        responsibilities: [
          "Develop econometric regression models on consumer price resistance and basket allocation",
          "Supervise statistical sampling power calculations across subnational demographic tiers",
          "Author executive board dossiers for regional and global enterprise leadership",
        ],
        status: "OPEN",
        publishedAt: new Date(),
      },
      {
        docCode: "STR-JOB-2026-0002",
        namingSeriesKey: "JOB_POSTING",
        docStatus: "SUBMITTED",
        submittedAt: new Date(),
        slug: "grassroots-field-research-fellowship-2026",
        title: "Stratum Field Envoy Fellowship & Research Volunteer Cohort",
        department: "Fieldwork & Ground Telemetry",
        employmentType: "FELLOWSHIP",
        locationLabel: "Kenya & East Africa Corridors / Field & Portal",
        countryId: kenyaId ?? null,
        corridorId: eastAfricaId ?? null,
        isRemote: false,
        experienceLabel: "Students, Graduates & Community Researchers",
        description:
          "Join Stratum's fellowship and volunteer program to co-author empirical papers, assist field censuses, log verified service hours, and advance to permanent analyst roles.",
        responsibilities: [
          "Assist senior analysts with literature citations, data cleaning, and vernacular survey validation",
          "Participate in GPS-verified urban retail and circular economy field sweeps",
          "Collaborate inside the Stratum Research Paper Studio and log approved fellowship hours",
        ],
        status: "OPEN",
        publishedAt: new Date(),
      },
    ])
    .onConflictDoNothing();

  console.log("Stratum database seed completed successfully.");
}

seed()
  .catch((err) => {
    console.error("Error seeding Stratum database:", err);
    process.exitCode = 1;
  })
  .finally(async () => {
    await conn.end();
  });
