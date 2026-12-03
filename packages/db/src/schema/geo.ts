/**
 * ============================================================================
 * STRATUM SCHEMA MODULE: GEOGRAPHY, CURRENCIES & TRADE CORRIDORS (`geo.ts`)
 * ============================================================================
 *
 * PURPOSE:
 *   Foundational reference/master data for countries, subnational territories,
 *   ISO-4217 currencies, bilateral/regional trade corridors, and national data
 *   residency / privacy compliance frameworks.
 *
 * WHY WE NEED THIS MODULE:
 *   - Stratum operates across East, West, and Southern Africa plus South-South
 *     corridors (China & India to Africa). Every operational domain—field
 *     surveys, retail censuses, polls, deal rooms, marketplace listings, and
 *     editorial reports—slices data by country, subnational region, corridor,
 *     and local currency.
 *   - Storing canonical reference rows here prevents free-text drift (e.g.
 *     "Kenya" vs "KE" vs "Nairobi") and enables exact multi-currency FX
 *     normalization alongside regulatory compliance enforcement (KDPA, NDPR,
 *     POPIA, GDPR).
 *
 * LIFECYCLE CLASSIFICATION:
 *   Master / Reference Data (NOT Frappe Submittable). Updated by platform
 *   administrators or automated FX sync jobs.
 * ============================================================================
 */

import {
  pgTable,
  text,
  varchar,
  boolean,
  timestamp,
  numeric,
  jsonb,
  uuid,
  index,
  uniqueIndex,
  primaryKey,
} from "drizzle-orm/pg-core";
import { corridorScopeEnum, regionTypeEnum } from "./enums";

/**
 * Currencies (`currencies`)
 *
 * WHAT: ISO-4217 currency directory with live exchange rates relative to USD.
 * WHY:  Marketplace listings, M-Pesa payouts, invoices, and wholesale auctions
 *       settle in local emerging-market currencies (KES, NGN, ZAR, TZS, UGX)
 *       while executive analytics consolidate in USD (`isBase = true`).
 */
export const currencies = pgTable("currencies", {
  /** ISO-4217 3-letter code acting as natural PK (e.g. 'USD', 'KES', 'NGN', 'ZAR'). */
  code: varchar("code", { length: 3 }).primaryKey(),
  name: text("name").notNull(),
  symbol: varchar("symbol", { length: 10 }).notNull(),
  /** Units of this currency per 1.000000 USD; refreshed by scheduled FX sync. */
  exchangeRateToUsd: numeric("exchange_rate_to_usd", { precision: 18, scale: 6 })
    .default("1.000000")
    .notNull(),
  /** Marks the reporting base currency (USD). */
  isBase: boolean("is_base").default(false).notNull(),
  updatedAt: timestamp("updated_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

/**
 * Countries (`countries`)
 *
 * WHAT: Sovereign markets where Stratum runs fieldwork, trade desks, or commerce.
 * WHY:  Anchors tenant HQs, panel demographics, marketplace shipping zones,
 *       regulatory residency rules, and macro risk indices.
 */
export const countries = pgTable(
  "countries",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** ISO-3166-1 alpha-3 code (e.g. 'KEN', 'NGA', 'ZAF', 'CHN', 'IND'). */
    code: varchar("code", { length: 3 }).unique().notNull(),
    /** ISO-3166-1 alpha-2 code (e.g. 'KE', 'NG', 'ZA'). */
    iso2: varchar("iso2", { length: 2 }).unique().notNull(),
    name: text("name").notNull(),
    capital: text("capital"),
    /** Broad macro region (e.g. 'Sub-Saharan Africa', 'East Asia'). */
    region: text("region").notNull(),
    /** Sub-region grouping (e.g. 'East Africa', 'West Africa'). */
    subregion: text("subregion"),
    defaultCurrencyCode: varchar("default_currency_code", { length: 3 })
      .references(() => currencies.code)
      .notNull(),
    phoneCode: varchar("phone_code", { length: 10 }), // e.g. '+254', '+234'
    /** Regional trade blocs this nation participates in (e.g. ['EAC', 'AfCFTA']). */
    economicBlocs: jsonb("economic_blocs").$type<string[]>().default([]).notNull(),
    /** Proprietary operational/political risk score (0.00 - 10.00). */
    riskRating: numeric("risk_rating", { precision: 4, scale: 2 }).default("0.00"),
    isActive: boolean("is_active").default(true).notNull(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_countries_region").on(table.region),
    index("idx_countries_active").on(table.isActive),
    index("idx_countries_currency").on(table.defaultCurrencyCode),
  ]
);

/**
 * Subnational Regions (`regions`)
 *
 * WHAT: First-level administrative subdivisions (States, Counties, Provinces).
 * WHY:  Informal retail dynamics vary dramatically inside a country (e.g.
 *       Nairobi vs Mombasa vs Kiambu, or Lagos vs Kano). Used for stratified
 *       survey quotas, enumerator geofencing, and distributor territory maps.
 */
export const regions = pgTable(
  "regions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    countryId: uuid("country_id")
      .references(() => countries.id, { onDelete: "cascade" })
      .notNull(),
    name: text("name").notNull(), // e.g. 'Nairobi County', 'Lagos', 'Gauteng'
    /** ISO-3166-2 subdivision code (e.g. 'KE-30', 'NG-LA'). */
    code: varchar("code", { length: 20 }),
    type: regionTypeEnum("type").notNull(),
    /** Centroid GPS coordinate for map visualization & spatial defaults. */
    coordinates: jsonb("coordinates").$type<{ lat: number; lng: number }>(),
    metadata: jsonb("metadata").$type<Record<string, unknown>>().default({}).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_regions_country").on(table.countryId),
    uniqueIndex("idx_regions_country_code").on(table.countryId, table.code),
  ]
);

/**
 * Trade Corridors (`trade_corridors`)
 *
 * WHAT: Canonical regional & bilateral commercial axes (e.g. EAST_AFRICA,
 *       ASIA_AFRICA, WEST_AFRICA, SOUTHERN_AFRICA, REGIONAL_TRADE).
 * WHY:  Matches the primary navigation filters across Stratum's frontend
 *       (`/blogs`, `/reports`, `/insights`, `/careers`) and groups bilateral
 *       Deal Rooms and vendor stores by commercial corridor.
 */
export const tradeCorridors = pgTable(
  "trade_corridors",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    /** Stable uppercase filter code used in URLs and APIs (e.g. 'EAST_AFRICA'). */
    code: varchar("code", { length: 40 }).unique().notNull(),
    name: text("name").notNull(),
    description: text("description"),
    scope: corridorScopeEnum("scope").default("REGIONAL").notNull(),
    originRegion: text("origin_region"),
    destinationRegion: text("destination_region"),
    isActive: boolean("is_active").default(true).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [
    index("idx_trade_corridors_scope").on(table.scope),
    index("idx_trade_corridors_active").on(table.isActive),
  ]
);

/**
 * Trade Corridor Countries (`trade_corridor_countries`)
 *
 * WHAT: Many-to-many membership linking countries into trade corridors.
 * WHY:  A single country (e.g. Kenya) participates in multiple corridors
 *       (East Africa, Asia-Africa inbound, and Pan-African AfCFTA).
 */
export const tradeCorridorCountries = pgTable(
  "trade_corridor_countries",
  {
    corridorId: uuid("corridor_id")
      .references(() => tradeCorridors.id, { onDelete: "cascade" })
      .notNull(),
    countryId: uuid("country_id")
      .references(() => countries.id, { onDelete: "cascade" })
      .notNull(),
    /** Role within the corridor: 'ORIGIN', 'DESTINATION', 'HUB', 'MEMBER'. */
    role: text("role").default("MEMBER").notNull(),
  },
  (table) => [
    primaryKey({ columns: [table.corridorId, table.countryId] }),
    index("idx_corridor_countries_country").on(table.countryId),
  ]
);

/**
 * Regulatory Jurisdictions (`regulatory_jurisdictions`)
 *
 * WHAT: National data-protection & research-ethics compliance metadata.
 * WHY:  When collecting human panelist data or exporting datasets across
 *       borders, Stratum must enforce country-specific consent age minimums
 *       and cross-border transfer rules (Kenya KDPA, Nigeria NDPR, SA POPIA, EU GDPR).
 */
export const regulatoryJurisdictions = pgTable(
  "regulatory_jurisdictions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    countryId: uuid("country_id")
      .references(() => countries.id, { onDelete: "cascade" })
      .notNull(),
    /** Statutory framework identifier (e.g. 'KDPA', 'NDPR', 'POPIA', 'GDPR'). */
    frameworkName: text("framework_name").notNull(),
    dataResidencyMandatory: boolean("data_residency_mandatory")
      .default(false)
      .notNull(),
    crossBorderTransferRestricted: boolean("cross_border_transfer_restricted")
      .default(false)
      .notNull(),
    minConsentAge: varchar("min_consent_age", { length: 5 }).default("18"),
    complianceNotes: text("compliance_notes"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .defaultNow()
      .notNull(),
  },
  (table) => [index("idx_regulatory_country").on(table.countryId)]
);
