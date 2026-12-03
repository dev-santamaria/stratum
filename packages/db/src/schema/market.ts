/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: HYBRID MARKETPLACE & TESTBED (`market.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Powers both Pillar 4 (**Commercialization Testbed**) AND **Stratum Digital**
 *   (Full Hybrid Multi-Vendor Marketplace + B2B Trade Auctions + Digital
 *   Research Reports Store).
 *
 * WHY WE NEED THIS MODULE:
 *   - Part A preserves Stratum's research-to-commerce testbed (`tested_products`,
 *     `market_listings`, `commercialization_orders`, `commercialization_metrics`)
 *     that validates real-world repeat purchase velocity and feeds live signals
 *     back into the Intelligence Graph.
 *   - Part B delivers a complete multi-vendor commerce platform: verified
 *     `vendor_stores`, hierarchical `marketplace_categories`, unified
 *     `catalog_products` (physical retail, B2B wholesale lots, AND paid digital
 *     research dossiers), SKU `product_variants`, guest/auth `shopping_carts`,
 *     multi-vendor `orders` + `order_items` (with automatic platform commission
 *     splits), cold-chain `order_shipments`, `product_reviews`, B2B `auctions`
 *     + `auction_bids`, and `digital_entitlements` unlocking gated PDFs/datasets.
 *
 * FRAPPE-STYLE DOCUMENT LIFECYCLE IN THIS MODULE:
 *   - SUBMITTABLE TRANSACTIONAL DOCUMENTS (Draft -> Submitted -> Cancelled -> Amended):
 *     * `orders`                   (Naming Series: `STR-ORD-.YYYY.-.#####` in `orderNumber`)
 *     * `commercialization_orders` (Naming Series: `STR-COR-.YYYY.-.#####` in `docCode`)
 *     * `order_shipments`          (Naming Series: `STR-SHP-.YYYY.-.#####` in `docCode`)
 *     * `auctions`                 (Naming Series: `STR-AUC-.YYYY.-.#####` in `docCode`)
 *   - MASTER / CATALOG / EPHEMERAL TABLES (Non-Submittable):
 *     * `tested_products`, `market_listings`, `commercialization_order_items`,
 *       `commercialization_metrics`, `vendor_stores`, `marketplace_categories`,
 *       `catalog_products`, `product_variants`, `shopping_carts`, `cart_items`,
 *       `shipping_addresses`, `coupons`, `order_items`, `product_reviews`,
 *       `auction_bids`, `digital_entitlements`.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  numeric,
  integer,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  type AnyPgColumn,
} from "drizzle-orm/pg-core";
import { organizations, users } from "./core";
import { countries, currencies, regions, tradeCorridors } from "./geo";
import { researchReports } from "./editorial";
import {
  auctionStatusEnum,
  commentStatusEnum,
  couponTypeEnum,
  distributorVerificationEnum,
  fulfillmentStatusEnum,
  licenseTypeEnum,
  listingStatusEnum,
  orderStatusEnum,
  paymentStatusEnum,
  productKindEnum,
  testedProductStatusEnum,
  vendorStatusEnum,
} from "./enums";
import {
  submittableLifecycleColumns,
  submittableLifecycleIndexes,
} from "./document-helpers";

// ============================================================================
// PART A: COMMERCIALIZATION TESTBED (PILLAR 4)
// ============================================================================

/**
 * Tested Products (`tested_products`)
 *
 * WHAT: Consumer products that have undergone Stratum sensory/formulation
 *       testing and are entering live digital market validation.
 * WHY:  Bridges research sensory scores (`testingScoreSummary`) to real
 *       commercial velocity before graduating a product to full B2B Deal Rooms.
 */
export const testedProducts = pgTable(
  "tested_products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    originCountryId: uuid("origin_country_id")
      .references(() => countries.id)
      .notNull(),
    name: text("name").notNull(),
    brand: text("brand").notNull(),
    category: text("category").notNull(),
    formulationDescription: text("formulation_description"),
    packagingType: text("packaging_type"),
    testingScoreSummary: jsonb("testing_score_summary")
      .$type<{
        overallAppeal: number;
        purchaseIntentPct: number;
        sensoryScore: number;
        priceElasticityIndex: number;
      }>()
      .default({
        overallAppeal: 0,
        purchaseIntentPct: 0,
        sensoryScore: 0,
        priceElasticityIndex: 0,
      })
      .notNull(),
    status: testedProductStatusEnum("status").default("IN_TESTING").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_tested_products_org").on(table.organizationId),
    index("idx_tested_products_country").on(table.originCountryId),
    index("idx_tested_products_status").on(table.status),
    index("idx_tested_products_category").on(table.category),
  ]
);

/**
 * Market Listings (`market_listings`)
 *
 * WHAT: Active country-specific SKU price & inventory rows for testbed products.
 * WHY:  Enables localized currency pricing (KES/NGN/ZAR) during test-market launches.
 */
export const marketListings = pgTable(
  "market_listings",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    testedProductId: uuid("tested_product_id")
      .references(() => testedProducts.id, { onDelete: "cascade" })
      .notNull(),
    targetCountryId: uuid("target_country_id")
      .references(() => countries.id)
      .notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .notNull(),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    inventoryAvailable: integer("inventory_available").default(0).notNull(),
    status: listingStatusEnum("status").default("ACTIVE").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_market_listings_product").on(table.testedProductId),
    index("idx_market_listings_country").on(table.targetCountryId),
    index("idx_market_listings_currency").on(table.currencyCode),
    index("idx_market_listings_status").on(table.status),
  ]
);

/**
 * Commercialization Orders (`commercialization_orders`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Real consumer purchases placed on the Pillar 4 testbed.
 * WHY:  Tracks repeat-purchase rates (`isRepeatCustomer`) as empirical commercial
 *       traction proof; uses Frappe Submittable lifecycle for clean order reversal.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `COMM_ORDER` -> `STR-COR-.YYYY.-.#####` (stored in `docCode`).
 */
export const commercializationOrders = pgTable(
  "commercialization_orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-COR-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    buyerUserId: text("buyer_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    destinationCountryId: uuid("destination_country_id")
      .references(() => countries.id)
      .notNull(),
    totalAmount: numeric("total_amount", { precision: 12, scale: 2 }).notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .notNull(),
    paymentStatus: paymentStatusEnum("payment_status").default("PENDING").notNull(),
    fulfillmentStatus: fulfillmentStatusEnum("fulfillment_status")
      .default("PROCESSING")
      .notNull(),
    isRepeatCustomer: boolean("is_repeat_customer").default(false).notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => commercializationOrders.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_comm_orders_buyer").on(table.buyerUserId),
    index("idx_comm_orders_country").on(table.destinationCountryId),
    index("idx_comm_orders_currency").on(table.currencyCode),
    index("idx_comm_orders_payment").on(table.paymentStatus),
    ...submittableLifecycleIndexes("comm_orders", table),
  ]
);

/**
 * Commercialization Order Items (`commercialization_order_items`)
 *
 * WHAT: Line items belonging to a Pillar 4 `commercialization_order`.
 * WHY:  Captures unit quantity and price snapshot at purchase time.
 */
export const commercializationOrderItems = pgTable(
  "commercialization_order_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    orderId: uuid("order_id")
      .references(() => commercializationOrders.id, { onDelete: "cascade" })
      .notNull(),
    listingId: uuid("listing_id")
      .references(() => marketListings.id, { onDelete: "cascade" })
      .notNull(),
    quantity: integer("quantity").notNull(),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
  },
  (table) => [
    index("idx_comm_order_items_order").on(table.orderId),
    index("idx_comm_order_items_listing").on(table.listingId),
  ]
);

/**
 * Commercialization Metrics (`commercialization_metrics`)
 *
 * WHAT: Periodic rollups (WEEK_1, WEEK_4, MONTH_3) of testbed sales & reorder rates.
 * WHY:  Powers the intelligence flywheel—feeds real-world consumer reorder velocity
 *       back into `graph_nodes` and `market_signals`.
 */
export const commercializationMetrics = pgTable(
  "commercialization_metrics",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    testedProductId: uuid("tested_product_id")
      .references(() => testedProducts.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    period: text("period").notNull(),
    unitsSold: integer("units_sold").default(0).notNull(),
    reorderRatePct: numeric("reorder_rate_pct", { precision: 5, scale: 2 })
      .default("0.00")
      .notNull(),
    averageRating: numeric("average_rating", { precision: 3, scale: 2 }),
    flywheelSignals: jsonb("flywheel_signals")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    generatedAt: timestamp("generated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_commercial_metrics_product").on(table.testedProductId),
    index("idx_commercial_metrics_country").on(table.countryId),
  ]
);

// ============================================================================
// PART B: FULL HYBRID MARKETPLACE (MULTI-VENDOR SHOP, AUCTIONS & DIGITAL STORE)
// ============================================================================

/**
 * Vendor Stores (`vendor_stores`)
 *
 * WHAT: Multi-vendor merchant storefronts on Stratum Digital (includes Stratum's
 *       official storefront for paid dossiers + vetted third-party regional suppliers).
 * WHY:  Isolates seller catalogs, verification status, custom platform commission
 *       rates (`commissionRatePct`), and payout rails (M-Pesa/Bank/Stripe/Paystack).
 */
export const vendorStores = pgTable(
  "vendor_stores",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    organizationId: text("organization_id")
      .references(() => organizations.id, { onDelete: "cascade" })
      .notNull(),
    ownerUserId: text("owner_user_id")
      .references(() => users.id, { onDelete: "restrict" })
      .notNull(),
    slug: text("slug").unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    logoUrl: text("logo_url"),
    bannerUrl: text("banner_url"),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    corridorId: uuid("corridor_id").references(() => tradeCorridors.id, {
      onDelete: "set null",
    }),
    verificationStatus: distributorVerificationEnum("verification_status")
      .default("UNVERIFIED")
      .notNull(),
    /** Marketplace take-rate percentage applied per `order_item` (default 7.50%). */
    commissionRatePct: numeric("commission_rate_pct", {
      precision: 5,
      scale: 2,
    })
      .default("7.50")
      .notNull(),
    payoutConfig: jsonb("payout_config")
      .$type<{
        method?: "MPESA" | "BANK_WIRE" | "STRIPE_CONNECT" | "PAYSTACK";
        accountRef?: string;
        settlementCurrency?: string;
      }>()
      .default({})
      .notNull(),
    ratingAvg: numeric("rating_avg", { precision: 3, scale: 2 })
      .default("0.00")
      .notNull(),
    reviewCount: integer("review_count").default(0).notNull(),
    isStratumOfficial: boolean("is_stratum_official").default(false).notNull(),
    status: vendorStatusEnum("status").default("PENDING_APPROVAL").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_vendor_stores_org").on(table.organizationId),
    index("idx_vendor_stores_owner").on(table.ownerUserId),
    index("idx_vendor_stores_country").on(table.countryId),
    index("idx_vendor_stores_corridor").on(table.corridorId),
    index("idx_vendor_stores_status").on(table.status),
  ]
);

/**
 * Marketplace Categories (`marketplace_categories`)
 *
 * WHAT: Self-referencing category tree spanning physical goods, B2B lots,
 *       digital reports, empirical datasets, and advisory packages.
 * WHY:  Allows shoppers and B2B procurement teams to browse a unified storefront.
 */
export const marketplaceCategories = pgTable(
  "marketplace_categories",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    parentId: uuid("parent_id").references(
      (): AnyPgColumn => marketplaceCategories.id,
      { onDelete: "set null" }
    ),
    slug: text("slug").unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    productKind: productKindEnum("product_kind")
      .default("PHYSICAL_RETAIL")
      .notNull(),
    iconName: text("icon_name"),
    sortOrder: integer("sort_order").default(0).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_mkt_categories_parent").on(table.parentId),
    index("idx_mkt_categories_kind").on(table.productKind),
  ]
);

/**
 * Catalog Products (`catalog_products`)
 *
 * WHAT: Unified sellable item definition across physical retail, B2B wholesale,
 *       and digital research intelligence.
 * WHY:  A single checkout & cart pipeline handles both a 24-pack FMCG carton
 *       (optionally linked to `testedProductId`) and a \$1,450 Research Dossier
 *       (linked to `researchReportId`). Full-text & trigram indexed in hardening SQL.
 */
export const catalogProducts = pgTable(
  "catalog_products",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    vendorStoreId: uuid("vendor_store_id")
      .references(() => vendorStores.id, { onDelete: "cascade" })
      .notNull(),
    categoryId: uuid("category_id")
      .references(() => marketplaceCategories.id, { onDelete: "restrict" })
      .notNull(),
    /** Optional link when a Pillar 4 tested product graduates into the live shop. */
    testedProductId: uuid("tested_product_id").references(
      () => testedProducts.id,
      { onDelete: "set null" }
    ),
    /** Optional link when selling a paid Research Dossier (`productKind = DIGITAL_REPORT`). */
    researchReportId: uuid("research_report_id").references(
      () => researchReports.id,
      { onDelete: "set null" }
    ),
    originCountryId: uuid("origin_country_id").references(() => countries.id, {
      onDelete: "set null",
    }),
    slug: text("slug").unique().notNull(),
    title: text("title").notNull(),
    shortDescription: text("short_description"),
    descriptionMarkdown: text("description_markdown").notNull(),
    productKind: productKindEnum("product_kind").notNull(),
    brand: text("brand"),
    images: jsonb("images")
      .$type<Array<{ url: string; alt: string; isPrimary?: boolean }>>()
      .default([])
      .notNull(),
    specs: jsonb("specs").$type<Record<string, unknown>>().default({}).notNull(),
    minOrderQuantity: integer("min_order_quantity").default(1).notNull(),
    isAuctionEnabled: boolean("is_auction_enabled").default(false).notNull(),
    requiresEscrow: boolean("requires_escrow").default(false).notNull(),
    isFeatured: boolean("is_featured").default(false).notNull(),
    ratingAvg: numeric("rating_avg", { precision: 3, scale: 2 })
      .default("0.00")
      .notNull(),
    reviewCount: integer("review_count").default(0).notNull(),
    status: listingStatusEnum("status").default("DRAFT").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    deletedAt: timestamp("deleted_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_catalog_products_vendor").on(table.vendorStoreId),
    index("idx_catalog_products_category").on(table.categoryId),
    index("idx_catalog_products_tested").on(table.testedProductId),
    index("idx_catalog_products_report").on(table.researchReportId),
    index("idx_catalog_products_country").on(table.originCountryId),
    index("idx_catalog_products_kind_status").on(table.productKind, table.status),
    index("idx_catalog_products_featured").on(table.isFeatured),
  ]
);

/**
 * Product Variants (`product_variants`)
 *
 * WHAT: Purchasable SKUs, pack sizes (e.g. Sachet vs 24-Unit Carton), or
 *       digital license tiers (Single User PDF vs Enterprise Org-Wide License).
 * WHY:  Separates catalog presentation from inventory tracking, SKU pricing,
 *       shipping weight, and digital file paths.
 */
export const productVariants = pgTable(
  "product_variants",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .references(() => catalogProducts.id, { onDelete: "cascade" })
      .notNull(),
    sku: varchar("sku", { length: 64 }).unique().notNull(),
    title: text("title").notNull(),
    attributes: jsonb("attributes")
      .$type<Record<string, string | number | boolean>>()
      .default({})
      .notNull(),
    /** Price >= 0 enforced via CHECK constraint in hardening SQL. */
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    compareAtPrice: numeric("compare_at_price", { precision: 12, scale: 2 }),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    /** Stock >= 0 enforced via CHECK constraint in hardening SQL. */
    stockQuantity: integer("stock_quantity").default(0).notNull(),
    trackInventory: boolean("track_inventory").default(true).notNull(),
    lowStockThreshold: integer("low_stock_threshold").default(10).notNull(),
    weightGrams: integer("weight_grams"),
    /** Private Supabase Storage asset path delivered on payment for digital SKUs. */
    digitalAssetPath: text("digital_asset_path"),
    isDefault: boolean("is_default").default(false).notNull(),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_product_variants_product").on(table.productId),
    index("idx_product_variants_currency").on(table.currencyCode),
    index("idx_product_variants_active").on(table.isActive),
  ]
);

/**
 * Shopping Carts (`shopping_carts`)
 *
 * WHAT: Active checkout carts supporting both logged-in users and guest sessions.
 * WHY:  Allows visitors to add dossiers or goods before signing in, then merge
 *       the cart seamlessly upon authentication.
 */
export const shoppingCarts = pgTable(
  "shopping_carts",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "set null",
    }),
    sessionToken: varchar("session_token", { length: 128 }).unique(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_shopping_carts_user").on(table.userId),
    index("idx_shopping_carts_org").on(table.organizationId),
    index("idx_shopping_carts_currency").on(table.currencyCode),
  ]
);

/**
 * Cart Items (`cart_items`)
 *
 * WHAT: Selected variant quantities inside a shopping cart.
 * WHY:  Unique `(cartId, variantId)` prevents duplicate line rows for the same SKU.
 */
export const cartItems = pgTable(
  "cart_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    cartId: uuid("cart_id")
      .references(() => shoppingCarts.id, { onDelete: "cascade" })
      .notNull(),
    variantId: uuid("variant_id")
      .references(() => productVariants.id, { onDelete: "cascade" })
      .notNull(),
    quantity: integer("quantity").default(1).notNull(),
    unitPriceSnapshot: numeric("unit_price_snapshot", {
      precision: 12,
      scale: 2,
    }).notNull(),
    addedAt: timestamp("added_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    uniqueIndex("idx_cart_items_unique").on(table.cartId, table.variantId),
    index("idx_cart_items_variant").on(table.variantId),
  ]
);

/**
 * Shipping Addresses (`shipping_addresses`)
 *
 * WHAT: Reusable physical delivery & billing addresses for individuals or orgs.
 * WHY:  Orders snapshot the chosen address into `orders.shippingSnapshot` so
 *       later address edits never rewrite historical delivery records.
 */
export const shippingAddresses = pgTable(
  "shipping_addresses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    label: text("label").default("Primary").notNull(),
    recipientName: text("recipient_name").notNull(),
    phoneNumber: varchar("phone_number", { length: 30 }).notNull(),
    addressLine1: text("address_line_1").notNull(),
    addressLine2: text("address_line_2"),
    city: text("city").notNull(),
    regionId: uuid("region_id").references(() => regions.id, {
      onDelete: "set null",
    }),
    countryId: uuid("country_id")
      .references(() => countries.id)
      .notNull(),
    postalCode: varchar("postal_code", { length: 24 }),
    isDefault: boolean("is_default").default(false).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_shipping_addr_user").on(table.userId),
    index("idx_shipping_addr_org").on(table.organizationId),
    index("idx_shipping_addr_country").on(table.countryId),
    index("idx_shipping_addr_region").on(table.regionId),
  ]
);

/**
 * Coupons (`coupons`)
 *
 * WHAT: Promotional discount codes scoped to either a single vendor or the entire platform.
 * WHY:  Supports institutional report bundles, launch discounts, and B2B volume promos.
 */
export const coupons = pgTable(
  "coupons",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    code: varchar("code", { length: 48 }).unique().notNull(),
    vendorStoreId: uuid("vendor_store_id").references(() => vendorStores.id, {
      onDelete: "cascade",
    }),
    couponType: couponTypeEnum("coupon_type").notNull(),
    discountValue: numeric("discount_value", { precision: 12, scale: 2 }).notNull(),
    currencyCode: varchar("currency_code", { length: 3 }).references(
      () => currencies.code
    ),
    minOrderAmount: numeric("min_order_amount", { precision: 12, scale: 2 }),
    maxUses: integer("max_uses"),
    usedCount: integer("used_count").default(0).notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_coupons_vendor").on(table.vendorStoreId),
    index("idx_coupons_currency").on(table.currencyCode),
    index("idx_coupons_active").on(table.isActive),
  ]
);

/**
 * Orders (`orders`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Primary commercial sales order across retail goods, B2B escrow lots,
 *       and digital research dossiers (analogous to Frappe Sales Order).
 * WHY:  Financial commitment requires strict lifecycle governance: Draft cart
 *       conversion -> Submitted (stock reserved, invoice/escrow triggered) ->
 *       Cancelled (stock restored, refund triggered) -> Amended revision.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `ORDER` -> `STR-ORD-.YYYY.-.#####` (stored in `orderNumber`).
 */
export const orders = pgTable(
  "orders",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-ORD-2026-00001'). */
    orderNumber: varchar("order_number", { length: 64 }).unique().notNull(),
    buyerUserId: text("buyer_user_id").references(() => users.id, {
      onDelete: "set null",
    }),
    buyerOrganizationId: text("buyer_organization_id").references(
      () => organizations.id,
      { onDelete: "set null" }
    ),
    shippingAddressId: uuid("shipping_address_id").references(
      () => shippingAddresses.id,
      { onDelete: "set null" }
    ),
    couponId: uuid("coupon_id").references(() => coupons.id, {
      onDelete: "set null",
    }),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    subtotalAmount: numeric("subtotal_amount", { precision: 14, scale: 2 }).notNull(),
    discountAmount: numeric("discount_amount", { precision: 14, scale: 2 })
      .default("0.00")
      .notNull(),
    taxAmount: numeric("tax_amount", { precision: 14, scale: 2 })
      .default("0.00")
      .notNull(),
    shippingAmount: numeric("shipping_amount", { precision: 14, scale: 2 })
      .default("0.00")
      .notNull(),
    totalAmount: numeric("total_amount", { precision: 14, scale: 2 }).notNull(),
    orderStatus: orderStatusEnum("order_status").default("PENDING_PAYMENT").notNull(),
    paymentStatus: paymentStatusEnum("payment_status").default("PENDING").notNull(),
    fulfillmentStatus: fulfillmentStatusEnum("fulfillment_status")
      .default("UNFULFILLED")
      .notNull(),
    requiresEscrow: boolean("requires_escrow").default(false).notNull(),
    buyerNotes: text("buyer_notes"),
    /** Immutable address copy frozen at order submission time. */
    shippingSnapshot: jsonb("shipping_snapshot")
      .$type<Record<string, unknown>>()
      .default({})
      .notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => orders.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_orders_buyer_user").on(table.buyerUserId),
    index("idx_orders_buyer_org").on(table.buyerOrganizationId),
    index("idx_orders_shipping_addr").on(table.shippingAddressId),
    index("idx_orders_coupon").on(table.couponId),
    index("idx_orders_currency").on(table.currencyCode),
    index("idx_orders_status").on(table.orderStatus, table.paymentStatus),
    index("idx_orders_created").on(table.createdAt),
    ...submittableLifecycleIndexes("orders", table),
  ]
);

/**
 * Order Items (`order_items`)
 *
 * WHAT: Per-vendor line items inside a multi-vendor `order`.
 * WHY:  Freezes SKU/title snapshots and calculates exact `platformFeeAmount`
 *       vs `vendorNetAmount` per line so multi-vendor payouts reconcile cleanly.
 */
export const orderItems = pgTable(
  "order_items",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    orderId: uuid("order_id")
      .references(() => orders.id, { onDelete: "cascade" })
      .notNull(),
    vendorStoreId: uuid("vendor_store_id")
      .references(() => vendorStores.id, { onDelete: "restrict" })
      .notNull(),
    productId: uuid("product_id")
      .references(() => catalogProducts.id, { onDelete: "restrict" })
      .notNull(),
    variantId: uuid("variant_id")
      .references(() => productVariants.id, { onDelete: "restrict" })
      .notNull(),
    productKind: productKindEnum("product_kind").notNull(),
    titleSnapshot: text("title_snapshot").notNull(),
    skuSnapshot: varchar("sku_snapshot", { length: 64 }).notNull(),
    quantity: integer("quantity").notNull(),
    unitPrice: numeric("unit_price", { precision: 12, scale: 2 }).notNull(),
    lineTotal: numeric("line_total", { precision: 14, scale: 2 }).notNull(),
    platformFeeAmount: numeric("platform_fee_amount", {
      precision: 14,
      scale: 2,
    })
      .default("0.00")
      .notNull(),
    vendorNetAmount: numeric("vendor_net_amount", {
      precision: 14,
      scale: 2,
    }).notNull(),
    fulfillmentStatus: fulfillmentStatusEnum("fulfillment_status")
      .default("UNFULFILLED")
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_order_items_order").on(table.orderId),
    index("idx_order_items_vendor").on(table.vendorStoreId),
    index("idx_order_items_product").on(table.productId),
    index("idx_order_items_variant").on(table.variantId),
  ]
);

/**
 * Order Shipments (`order_shipments`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Physical dispatch / Delivery Note records with optional cold-chain IoT logger IDs.
 * WHY:  Analogous to Frappe Delivery Notes—submitting confirms goods left the
 *       warehouse and can trigger escrow milestone release upon proof of delivery.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `SHIPMENT` -> `STR-SHP-.YYYY.-.#####` (stored in `docCode`).
 */
export const orderShipments = pgTable(
  "order_shipments",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-SHP-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    orderId: uuid("order_id")
      .references(() => orders.id, { onDelete: "cascade" })
      .notNull(),
    vendorStoreId: uuid("vendor_store_id")
      .references(() => vendorStores.id, { onDelete: "restrict" })
      .notNull(),
    carrierName: text("carrier_name").notNull(),
    trackingNumber: text("tracking_number"),
    trackingUrl: text("tracking_url"),
    /** Optional thermal sensor ID for pharmaceutical / perishable cold-chain shipments. */
    iotSensorId: text("iot_sensor_id"),
    status: fulfillmentStatusEnum("status").default("PROCESSING").notNull(),
    dispatchedAt: timestamp("dispatched_at", { withTimezone: true }),
    estimatedDeliveryAt: timestamp("estimated_delivery_at", { withTimezone: true }),
    deliveredAt: timestamp("delivered_at", { withTimezone: true }),
    proofOfDeliveryUrl: text("proof_of_delivery_url"),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => orderShipments.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_shipments_order").on(table.orderId),
    index("idx_shipments_vendor").on(table.vendorStoreId),
    index("idx_shipments_tracking").on(table.trackingNumber),
    ...submittableLifecycleIndexes("shipments", table),
  ]
);

/**
 * Product Reviews (`product_reviews`)
 *
 * WHAT: Buyer ratings (1-5) and reviews with verified-purchase attribution.
 * WHY:  Builds trust across multi-vendor B2B and retail listings; rating bounds
 *       (1..5) are enforced via DB CHECK constraint.
 */
export const productReviews = pgTable(
  "product_reviews",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    productId: uuid("product_id")
      .references(() => catalogProducts.id, { onDelete: "cascade" })
      .notNull(),
    userId: text("user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    orderItemId: uuid("order_item_id").references(() => orderItems.id, {
      onDelete: "set null",
    }),
    rating: integer("rating").notNull(),
    title: text("title"),
    body: text("body"),
    isVerifiedPurchase: boolean("is_verified_purchase").default(false).notNull(),
    moderationStatus: commentStatusEnum("moderation_status")
      .default("APPROVED")
      .notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_product_reviews_product").on(table.productId),
    index("idx_product_reviews_user").on(table.userId),
    index("idx_product_reviews_order_item").on(table.orderItemId),
    uniqueIndex("idx_product_reviews_unique_user").on(table.productId, table.userId),
  ]
);

/**
 * Auctions (`auctions`) — SUBMITTABLE DOCUMENT
 *
 * WHAT: Timed B2B wholesale & trade auctions featured on Stratum Digital.
 * WHY:  Reserve prices, bid increments, and start/end windows cannot be quietly
 *       changed once bidding opens—submitting locks auction terms; cancelling
 *       voids the lot with a recorded reason.
 * LIFECYCLE: Frappe-style Submittable (`DRAFT -> SUBMITTED -> CANCELLED -> AMENDED`).
 * NAMING SERIES: `AUCTION` -> `STR-AUC-.YYYY.-.#####` (stored in `docCode`).
 */
export const auctions = pgTable(
  "auctions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Human-readable Naming Series code (e.g. 'STR-AUC-2026-00001'). */
    docCode: varchar("doc_code", { length: 64 }).unique(),
    productId: uuid("product_id")
      .references(() => catalogProducts.id, { onDelete: "cascade" })
      .notNull(),
    variantId: uuid("variant_id").references(() => productVariants.id, {
      onDelete: "set null",
    }),
    vendorStoreId: uuid("vendor_store_id")
      .references(() => vendorStores.id, { onDelete: "cascade" })
      .notNull(),
    title: text("title").notNull(),
    quantityLot: integer("quantity_lot").default(1).notNull(),
    currencyCode: varchar("currency_code", { length: 3 })
      .references(() => currencies.code)
      .default("USD")
      .notNull(),
    startingPrice: numeric("starting_price", { precision: 14, scale: 2 }).notNull(),
    reservePrice: numeric("reserve_price", { precision: 14, scale: 2 }),
    buyNowPrice: numeric("buy_now_price", { precision: 14, scale: 2 }),
    minBidIncrement: numeric("min_bid_increment", { precision: 12, scale: 2 })
      .default("10.00")
      .notNull(),
    currentHighestBid: numeric("current_highest_bid", { precision: 14, scale: 2 }),
    winningBidId: uuid("winning_bid_id"),
    bidCount: integer("bid_count").default(0).notNull(),
    startsAt: timestamp("starts_at", { withTimezone: true }).notNull(),
    endsAt: timestamp("ends_at", { withTimezone: true }).notNull(),
    status: auctionStatusEnum("status").default("DRAFT").notNull(),
    // Frappe-style Submittable Document Lifecycle
    ...submittableLifecycleColumns(),
    amendedFromId: uuid("amended_from_id").references(
      (): AnyPgColumn => auctions.id,
      { onDelete: "set null" }
    ),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_auctions_product").on(table.productId),
    index("idx_auctions_variant").on(table.variantId),
    index("idx_auctions_vendor").on(table.vendorStoreId),
    index("idx_auctions_currency").on(table.currencyCode),
    index("idx_auctions_status_ends").on(table.status, table.endsAt),
    ...submittableLifecycleIndexes("auctions", table),
  ]
);

/**
 * Auction Bids (`auction_bids`)
 *
 * WHAT: Append-only bid history for an active auction (supports proxy auto-bidding).
 * WHY:  Provides an auditable price-discovery ledger for B2B buyers and escrow settlement.
 */
export const auctionBids = pgTable(
  "auction_bids",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    auctionId: uuid("auction_id")
      .references(() => auctions.id, { onDelete: "cascade" })
      .notNull(),
    bidderUserId: text("bidder_user_id")
      .references(() => users.id, { onDelete: "cascade" })
      .notNull(),
    bidderOrganizationId: text("bidder_organization_id").references(
      () => organizations.id,
      { onDelete: "set null" }
    ),
    bidAmount: numeric("bid_amount", { precision: 14, scale: 2 }).notNull(),
    isAutoBid: boolean("is_auto_bid").default(false).notNull(),
    maxAutoBidAmount: numeric("max_auto_bid_amount", { precision: 14, scale: 2 }),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_auction_bids_auction").on(table.auctionId),
    index("idx_auction_bids_user").on(table.bidderUserId),
    index("idx_auction_bids_org").on(table.bidderOrganizationId),
    index("idx_auction_bids_amount").on(table.auctionId, table.bidAmount),
  ]
);

/**
 * Digital Entitlements (`digital_entitlements`)
 *
 * WHAT: Active licenses unlocking paid Research Reports, Datasets, or API feeds.
 * WHY:  Decouples purchase orders from download authorization so enterprise
 *       subscriptions, single-report purchases, and complimentary grants all
 *       check one canonical access table with download caps and watermarking.
 */
export const digitalEntitlements = pgTable(
  "digital_entitlements",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    userId: text("user_id").references(() => users.id, { onDelete: "cascade" }),
    organizationId: text("organization_id").references(() => organizations.id, {
      onDelete: "cascade",
    }),
    orderItemId: uuid("order_item_id").references(() => orderItems.id, {
      onDelete: "set null",
    }),
    researchReportId: uuid("research_report_id").references(
      () => researchReports.id,
      { onDelete: "cascade" }
    ),
    catalogProductId: uuid("catalog_product_id").references(
      () => catalogProducts.id,
      { onDelete: "cascade" }
    ),
    licenseType: licenseTypeEnum("license_type").default("SINGLE_USER").notNull(),
    seatLimit: integer("seat_limit").default(1).notNull(),
    downloadCount: integer("download_count").default(0).notNull(),
    maxDownloads: integer("max_downloads"),
    /** Unique token stamped into downloaded PDFs to deter unauthorized redistribution. */
    watermarkIdentifier: text("watermark_identifier"),
    grantedAt: timestamp("granted_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    expiresAt: timestamp("expires_at", { withTimezone: true }),
    revokedAt: timestamp("revoked_at", { withTimezone: true }),
  },
  (table) => [
    index("idx_entitlements_user").on(table.userId),
    index("idx_entitlements_org").on(table.organizationId),
    index("idx_entitlements_order_item").on(table.orderItemId),
    index("idx_entitlements_report").on(table.researchReportId),
    index("idx_entitlements_product").on(table.catalogProductId),
  ]
);
