"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { MobilePwaBar } from "@/components/navigation/mobile-pwa-bar";
import { InstitutionalPageHeader } from "@/components/institutional/page-header";
import {
  ArrowRight,
  Search,
  ShoppingCart,
  Store,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  MapPin,
  Package,
  Truck,
  ShieldCheck,
  MessageSquare,
  SlidersHorizontal,
} from "lucide-react";

type ProductCategory =
  | "ALL"
  | "FOOD_BEVERAGE"
  | "PERSONAL_CARE"
  | "CLEAN_ENERGY"
  | "AGRIBUSINESS"
  | "WHOLESALE_B2B";

interface MarketplaceProduct {
  id: string;
  sku: string;
  name: string;
  category: Exclude<ProductCategory, "ALL">;
  categoryLabel: string;
  priceKes: number;
  priceUsd: number;
  unit: string;
  moq: string;
  seller: string;
  origin: string;
  image: string;
  inStock: boolean;
  summary: string;
  specs: string[];
}

interface CartItem {
  product: MarketplaceProduct;
  quantity: number;
}

const CATEGORIES: { id: ProductCategory; label: string }[] = [
  { id: "ALL", label: "All Products" },
  { id: "FOOD_BEVERAGE", label: "Food & Beverages" },
  { id: "PERSONAL_CARE", label: "Personal Care & Home" },
  { id: "CLEAN_ENERGY", label: "Clean Energy & Tech" },
  { id: "AGRIBUSINESS", label: "Agribusiness & Equipment" },
  { id: "WHOLESALE_B2B", label: "Wholesale & Packaging" },
];

const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: "prod-01",
    sku: "STR-MKT-001",
    name: "Single-Origin Nyeri AA Roasted Coffee Beans",
    category: "FOOD_BEVERAGE",
    categoryLabel: "Food & Beverages",
    priceKes: 1450,
    priceUsd: 11.2,
    unit: "500g Valve Pack",
    moq: "1 Pack (Wholesale cartons available)",
    seller: "Highland Roasters Kenya",
    origin: "Nyeri, Kenya",
    image: "/images/landing-breakfast.jpg",
    inStock: true,
    summary:
      "Medium-roast washed Arabica AA beans harvested from high-altitude smallholder farms in Nyeri, packed in one-way degassing valve pouches for freshness.",
    specs: [
      "100% Kenyan AA Arabica (Whole Bean or Ground)",
      "Medium roast with citrus and dark berry notes",
      "Moisture-sealed 500g retail pouch",
    ],
  },
  {
    id: "prod-02",
    sku: "STR-MKT-002",
    name: "Cold-Pressed Kenyan Hass Avocado Cooking Oil",
    category: "FOOD_BEVERAGE",
    categoryLabel: "Food & Beverages",
    priceKes: 1180,
    priceUsd: 9.1,
    unit: "500ml Dark Glass Bottle",
    moq: "1 Bottle (Case of 12 for retail)",
    seller: "Rift Valley Botanicals",
    origin: "Nakuru, Kenya",
    image: "/images/landing-market-produce.jpg",
    inStock: true,
    summary:
      "Unrefined cold-pressed culinary avocado oil suitable for high-heat cooking and dressings, bottled in UV-protective glass to preserve nutrients.",
    specs: [
      "First cold-press extraction without chemical solvents",
      "High smoke point suitable for daily cooking",
      "500ml UV-tinted tamper-evident glass bottle",
    ],
  },
  {
    id: "prod-03",
    sku: "STR-MKT-003",
    name: "Raw Highland Acacia & Wildflower Honey",
    category: "FOOD_BEVERAGE",
    categoryLabel: "Food & Beverages",
    priceKes: 1350,
    priceUsd: 10.4,
    unit: "1kg Glass Jar",
    moq: "1 Jar",
    seller: "Baringo Apiary Collective",
    origin: "Baringo, Kenya",
    image: "/images/landing-consumer.jpg",
    inStock: true,
    summary:
      "Unheated, raw multifloral honey sourced directly from semi-arid acacia apiaries and filtered cleanly without added syrups or preservatives.",
    specs: [
      "100% pure raw honey, batch-tested for moisture",
      "Sourced directly from smallholder beekeepers",
      "1kg reusable food-grade glass jar",
    ],
  },
  {
    id: "prod-04",
    sku: "STR-MKT-004",
    name: "Unrefined Shea & Moringa Botanical Body Butter",
    category: "PERSONAL_CARE",
    categoryLabel: "Personal Care & Home",
    priceKes: 950,
    priceUsd: 7.4,
    unit: "250g Jar",
    moq: "1 Jar (Retail shelf trays of 24)",
    seller: "Savannah Pure Naturals",
    origin: "Nairobi, Kenya",
    image: "/images/landing-reaction.jpg",
    inStock: true,
    summary:
      "Rich daily moisturizing whip blending East African moringa seed oil with unrefined shea butter for dry skin care without synthetic parabens.",
    specs: [
      "Cold-whipped shea and cold-pressed moringa oil",
      "Free from mineral oils, parabens, and artificial dyes",
      "250g sealed matte retail container",
    ],
  },
  {
    id: "prod-05",
    sku: "STR-MKT-005",
    name: "Solar Home Lighting & Dual-USB Charging Kit (20W)",
    category: "CLEAN_ENERGY",
    categoryLabel: "Clean Energy & Tech",
    priceKes: 6800,
    priceUsd: 52.5,
    unit: "Complete Kit",
    moq: "1 Unit (Bulk distributor pricing available)",
    seller: "JuaGrid Energy Solutions",
    origin: "Nairobi, Kenya",
    image: "/images/landing-savannah-aerial.jpg",
    inStock: true,
    summary:
      "Reliable off-grid solar kit engineered for rural homes, dukas, and small workshops—includes a 20W polycrystalline panel, LiFePO4 battery hub, and 4 LED bulbs.",
    specs: [
      "20W weather-resistant solar panel + 6m cable",
      "4 bright LED hanging lamps with independent switches",
      "Dual 5V USB ports for phone & POS terminal charging",
    ],
  },
  {
    id: "prod-06",
    sku: "STR-MKT-006",
    name: "Digital Retail & Market Counter Scale (40kg)",
    category: "AGRIBUSINESS",
    categoryLabel: "Agribusiness & Equipment",
    priceKes: 5400,
    priceUsd: 41.8,
    unit: "1 Scale Unit",
    moq: "1 Unit",
    seller: "Meridian Trade Equipment",
    origin: "Mombasa, Kenya",
    image: "/images/landing-kiosk.jpg",
    inStock: true,
    summary:
      "Heavy-duty rechargeable counter weighing scale designed for fresh produce vendors, butcheries, grain stores, and neighborhood retail shops.",
    specs: [
      "40kg capacity with 5g graduation accuracy",
      "Dual front/back backlit LCD price & weight display",
      "Built-in rechargeable battery (up to 48h standby)",
    ],
  },
  {
    id: "prod-07",
    sku: "STR-MKT-007",
    name: "Moisture-Barrier Kraft Stand-Up Pouches (500 pcs)",
    category: "WHOLESALE_B2B",
    categoryLabel: "Wholesale & Packaging",
    priceKes: 7200,
    priceUsd: 55.6,
    unit: "Pack of 500 Pouches",
    moq: "1 Pack (500 units)",
    seller: "EastPack Commercial Supplies",
    origin: "Nairobi Industrial Area",
    image: "/images/landing-port.jpg",
    inStock: true,
    summary:
      "Food-grade resealable kraft stand-up pouches with matte window and heat-sealable top strip—ideal for FMCG startups, spices, nuts, flour, and snacks.",
    specs: [
      "Food-safe laminated foil interior moisture barrier",
      "250g–500g capacity (16cm x 23cm + gusset)",
      "Compatible with standard impulse heat sealers",
    ],
  },
  {
    id: "prod-08",
    sku: "STR-MKT-008",
    name: "1/8 Acre Gravity-Fed Drip Irrigation Starter Kit",
    category: "AGRIBUSINESS",
    categoryLabel: "Agribusiness & Equipment",
    priceKes: 12500,
    priceUsd: 96.5,
    unit: "Complete Plot Kit",
    moq: "1 Kit",
    seller: "KilimoFlow Agri-Systems",
    origin: "Eldoret, Kenya",
    image: "/images/landing-skyline.jpg",
    inStock: true,
    summary:
      "Complete smallholder drip irrigation kit engineered to cut water usage and boost horticultural yields across tomatoes, onions, capsicum, and greens.",
    specs: [
      "UV-treated 16mm drip lines (30cm emitter spacing)",
      "Includes screen filter, start connectors & end caps",
      "Gravity-fed design works with elevated 500L–1000L tanks",
    ],
  },
];

export default function MarketplacePage() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [currency, setCurrency] = useState<"KES" | "USD">("KES");
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<MarketplaceProduct | null>(null);
  const [orderSubmitted, setOrderSubmitted] = useState(false);
  const [buyerName, setBuyerName] = useState("");
  const [buyerPhone, setBuyerPhone] = useState("");
  const [buyerLocation, setBuyerLocation] = useState("");

  const formatPrice = (product: MarketplaceProduct, qty = 1) => {
    if (currency === "KES") {
      return `KES ${(product.priceKes * qty).toLocaleString()}`;
    }
    return `USD $${(product.priceUsd * qty).toFixed(2)}`;
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MARKETPLACE_PRODUCTS.filter((p) => {
      const matchesCat = activeCategory === "ALL" || p.category === activeCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.seller.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceKes - b.priceKes);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.priceKes - a.priceKes);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const addToCart = (product: MarketplaceProduct, qty = 1) => {
    setOrderSubmitted(false);
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }
      return [...prev, { product, quantity: qty }];
    });
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotalKes = cart.reduce((acc, item) => acc + item.product.priceKes * item.quantity, 0);
  const subtotalUsd = cart.reduce((acc, item) => acc + item.product.priceUsd * item.quantity, 0);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSubmitted(true);
    setCart([]);
  };

  const whatsappSummaryUrl = useMemo(() => {
    const lines = cart.map(
      (i) => `- ${i.quantity}x ${i.product.name} (${i.product.sku}) - ${formatPrice(i.product, i.quantity)}`
    );
    const text = `Hello Stratum Marketplace, I would like to place an order:\n${lines.join("\n")}\nTotal: ${
      currency === "KES" ? `KES ${subtotalKes.toLocaleString()}` : `USD $${subtotalUsd.toFixed(2)}`
    }`;
    return `https://wa.me/254721154382?text=${encodeURIComponent(text)}`;
  }, [cart, currency, subtotalKes, subtotalUsd]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-[#002B49] selection:text-white pb-16 sm:pb-0">
      <Navbar />

      <InstitutionalPageHeader
        variant="navy"
        backgroundImage="/images/landing-port.jpg"
        breadcrumbs={[{ label: "Marketplace" }]}
        eyebrow="Stratum Digital • Commercial Products Marketplace"
        title="Shop Curated Regional Products & Commercial Supplies"
        description="Browse quality consumer goods, clean energy kits, agribusiness tools, and wholesale packaging from vetted East African producers and suppliers."
        actions={
          <>
            <a
              href="#product-catalog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <span>Browse Catalog</span>
              <ArrowRight className="size-4" />
            </a>
            <Link
              href="/contact?cta=STRATEGIC_PARTNER&service=06_DIGITAL_MARKET"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white text-sm font-medium transition-colors"
            >
              <Store className="size-4" />
              <span>Sell on Marketplace</span>
            </Link>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] bg-white text-[#002B49] hover:bg-slate-100 text-sm font-semibold transition-colors cursor-pointer"
            >
              <ShoppingCart className="size-4" />
              <span>Cart ({totalItems})</span>
            </button>
          </>
        }
      />

      {/* Storefront Controls Bar */}
      <section id="product-catalog" className="sticky top-[73px] z-30 border-b border-border bg-[#F4F7FA]/95 dark:bg-card/95 backdrop-blur-md scroll-mt-20">
        <div className="institutional-container py-4 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="size-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products, sellers, categories, or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
              />
            </div>

            {/* Currency, Sort & Cart */}
            <div className="flex flex-wrap items-center gap-3">
              {/* Currency Switch */}
              <div className="inline-flex border border-border bg-background rounded-[2px] overflow-hidden text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setCurrency("KES")}
                  className={`px-3 py-2 font-semibold transition-colors cursor-pointer ${
                    currency === "KES"
                      ? "bg-[#002B49] text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  KES
                </button>
                <button
                  type="button"
                  onClick={() => setCurrency("USD")}
                  className={`px-3 py-2 font-semibold transition-colors cursor-pointer ${
                    currency === "USD"
                      ? "bg-[#002B49] text-white"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  USD
                </button>
              </div>

              {/* Sort */}
              <div className="inline-flex items-center gap-2 border border-border bg-background px-3 py-2 rounded-[2px] text-xs">
                <SlidersHorizontal className="size-3.5 text-muted-foreground" />
                <select
                  aria-label="Sort products"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-transparent text-foreground font-medium focus:outline-none cursor-pointer"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>

              {/* Cart Drawer Trigger */}
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <ShoppingCart className="size-4" />
                <span>Order Cart</span>
                <span className="font-mono px-1.5 py-0.5 bg-[#167D3C] text-white text-[11px]">
                  {totalItems}
                </span>
              </button>
            </div>
          </div>

          {/* Category Filter Row */}
          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-[2px] text-xs font-semibold transition-colors cursor-pointer border ${
                  activeCategory === cat.id
                    ? "bg-[#002B49] text-white border-[#002B49]"
                    : "bg-background text-foreground border-border hover:border-[#004B87]"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-14 sm:py-20 bg-background border-b border-border flex-1">
        <div className="institutional-container space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-muted-foreground">
            <span>
              Showing <strong className="text-foreground font-mono">{filteredProducts.length}</strong>{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </span>
            <span className="text-xs">
              Order directly online or request wholesale pricing for bulk quantities.
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="p-12 border border-border bg-[#F4F7FA] dark:bg-card text-center space-y-4 max-w-lg mx-auto">
              <Package className="size-8 text-muted-foreground mx-auto" />
              <h3 className="text-lg font-semibold text-foreground">No matching products found</h3>
              <p className="text-sm text-muted-foreground">
                Try clearing your search filter or browsing all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("ALL");
                }}
                className="px-5 py-2.5 rounded-[2px] bg-[#002B49] text-white text-sm font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product) => {
                const inCart = cart.find((c) => c.product.id === product.id);
                return (
                  <article
                    key={product.id}
                    className="border border-border bg-card flex flex-col justify-between group hover:border-[#004B87] transition-colors"
                  >
                    <div>
                      {/* Product Photo */}
                      <div
                        onClick={() => setSelectedProduct(product)}
                        className="relative aspect-[4/3] w-full bg-[#F4F7FA] dark:bg-muted overflow-hidden border-b border-border cursor-pointer"
                      >
                        <Image
                          src={product.image}
                          alt={product.name}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        />
                        <div className="absolute top-3 left-3 bg-[#002B49]/90 text-white text-[11px] font-medium px-2.5 py-1">
                          {product.categoryLabel}
                        </div>
                        <div className="absolute bottom-3 right-3 bg-background/95 text-foreground font-mono text-[10px] font-semibold px-2 py-0.5 border border-border">
                          {product.sku}
                        </div>
                      </div>

                      {/* Product Info */}
                      <div className="p-5 space-y-3">
                        <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                          <span className="truncate font-medium text-[#004B87] dark:text-sky-300">
                            {product.seller}
                          </span>
                          <span className="inline-flex items-center gap-1 shrink-0">
                            <MapPin className="size-3" />
                            {product.origin.split(",")[0]}
                          </span>
                        </div>

                        <h3
                          onClick={() => setSelectedProduct(product)}
                          className="text-base font-semibold text-foreground leading-snug group-hover:text-[#004B87] transition-colors cursor-pointer line-clamp-2"
                        >
                          {product.name}
                        </h3>

                        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                          {product.summary}
                        </p>

                        <div className="pt-2 border-t border-border flex items-baseline justify-between gap-2">
                          <div>
                            <div className="text-lg font-semibold font-mono text-foreground tabular-nums">
                              {formatPrice(product)}
                            </div>
                            <div className="text-[11px] text-muted-foreground">{product.unit}</div>
                          </div>
                          <span className="text-[11px] font-semibold text-[#167D3C]">
                            In Stock
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="px-5 pb-5 pt-1 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => addToCart(product, 1)}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <ShoppingCart className="size-3.5" />
                        <span>{inCart ? `In Cart (${inCart.quantity})` : "Add to Cart"}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedProduct(product)}
                        className="py-2.5 px-3 rounded-[2px] border border-border hover:border-[#004B87] text-xs font-semibold text-foreground transition-colors cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Marketplace Value Pillars */}
      <section className="py-14 border-b border-border bg-[#F4F7FA] dark:bg-card/40">
        <div className="institutional-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 border border-border bg-background space-y-2.5">
              <ShieldCheck className="size-5 text-[#167D3C]" />
              <h3 className="text-base font-semibold text-foreground">Vetted Regional Sellers</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Merchants and producers are screened by our Nairobi operations desk prior to listing retail or wholesale products.
              </p>
            </div>
            <div className="p-6 border border-border bg-background space-y-2.5">
              <Truck className="size-5 text-[#004B87]" />
              <h3 className="text-base font-semibold text-foreground">Retail &amp; Wholesale Fulfillment</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Order single items for direct delivery or request pallet and carton pricing for retail shops and institutions.
              </p>
            </div>
            <div className="p-6 border border-border bg-background space-y-2.5">
              <Store className="size-5 text-[#002B49] dark:text-sky-300" />
              <h3 className="text-base font-semibold text-foreground">Open for Seller Onboarding</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Are you a local brand, manufacturer, or distributor? Apply to list your products on Stratum Marketplace.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Seller CTA */}
      <section className="py-16 sm:py-20 bg-[#002B49] text-white border-b border-[#12466E]">
        <div className="institutional-container flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-3">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-sky-200">
              Merchant &amp; Brand Onboarding
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white">
              List Your Products on Stratum Marketplace
            </h2>
            <p className="text-[15px] sm:text-base text-slate-200 leading-relaxed">
              Reach corporate buyers, regional distributors, and everyday consumers through a curated commercial storefront backed by Stratum&apos;s market intelligence team.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Link
              href="/contact?cta=STRATEGIC_PARTNER&service=06_DIGITAL_MARKET"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white font-semibold text-sm transition-colors"
            >
              <Store className="size-4" />
              <span>Apply as a Seller</span>
            </Link>
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-[2px] border border-white/30 bg-white/10 hover:bg-white/20 text-white font-medium text-sm transition-colors"
            >
              <span>Looking for Research Reports?</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Detail Quick-View Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-background border border-border border-t-[3px] border-t-[#002B49] max-w-3xl w-full max-h-[90vh] overflow-y-auto grid grid-cols-1 md:grid-cols-12 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProduct(null)}
              aria-label="Close product details"
              className="absolute top-4 right-4 z-10 size-9 bg-background/90 border border-border flex items-center justify-center text-foreground hover:bg-muted cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <div className="md:col-span-5 relative min-h-[240px] bg-[#F4F7FA]">
              <Image
                src={selectedProduct.image}
                alt={selectedProduct.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 40vw"
              />
            </div>

            <div className="md:col-span-7 p-6 sm:p-8 space-y-5">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
                  <span className="text-[#004B87] font-semibold">{selectedProduct.sku}</span>
                  <span>&middot;</span>
                  <span>{selectedProduct.categoryLabel}</span>
                </div>
                <h3 className="text-xl sm:text-2xl font-semibold text-foreground leading-snug">
                  {selectedProduct.name}
                </h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span>
                    Sold by <strong className="text-foreground">{selectedProduct.seller}</strong>
                  </span>
                  <span>&middot;</span>
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5 text-[#167D3C]" />
                    {selectedProduct.origin}
                  </span>
                </div>
              </div>

              <div className="py-3 border-y border-border flex items-baseline justify-between">
                <div>
                  <div className="text-2xl font-semibold font-mono text-foreground tabular-nums">
                    {formatPrice(selectedProduct)}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Unit: {selectedProduct.unit} &middot; MOQ: {selectedProduct.moq}
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#167D3C]">In Stock</span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                {selectedProduct.summary}
              </p>

              <div className="space-y-2">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground">
                  Product Specifications
                </div>
                <ul className="space-y-1.5">
                  {selectedProduct.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="size-4 text-[#167D3C] shrink-0 mt-0.5" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct, 1);
                    setSelectedProduct(null);
                    setCartOpen(true);
                  }}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ShoppingCart className="size-4" />
                  <span>Add to Cart</span>
                </button>
                <Link
                  href={`/contact?cta=STRATEGIC_PARTNER&service=06_DIGITAL_MARKET&product=${encodeURIComponent(
                    `${selectedProduct.name} (${selectedProduct.sku})`
                  )}`}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] border border-border hover:border-[#004B87] text-sm font-semibold text-foreground transition-colors"
                >
                  <span>Bulk / Wholesale Quote</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over Cart & Order Drawer */}
      {cartOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end"
          onClick={() => setCartOpen(false)}
        >
          <div
            className="w-full max-w-md bg-background border-l border-border h-full flex flex-col justify-between shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="px-6 py-5 border-b border-border flex items-center justify-between bg-[#002B49] text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingCart className="size-5 text-sky-200" />
                <div>
                  <h3 className="text-base font-semibold">Marketplace Cart</h3>
                  <p className="text-xs text-slate-300">
                    {totalItems} {totalItems === 1 ? "item" : "items"} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setCartOpen(false)}
                aria-label="Close cart"
                className="p-2 text-slate-300 hover:text-white cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {orderSubmitted ? (
                <div className="p-6 border border-border border-t-[3px] border-t-[#167D3C] bg-[#F4F7FA] dark:bg-card text-center space-y-3">
                  <CheckCircle2 className="size-8 text-[#167D3C] mx-auto" />
                  <h4 className="text-lg font-semibold text-foreground">Order Request Submitted</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Thank you, <strong className="text-foreground">{buyerName}</strong>. Our fulfillment desk in Nairobi has logged your order request and will confirm delivery &amp; payment details shortly on{" "}
                    <span className="font-mono text-foreground">{buyerPhone}</span>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderSubmitted(false);
                      setCartOpen(false);
                    }}
                    className="mt-2 px-5 py-2.5 rounded-[2px] bg-[#002B49] text-white text-sm font-semibold cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <Package className="size-10 text-muted-foreground/60 mx-auto" />
                  <h4 className="text-base font-semibold text-foreground">Your cart is empty</h4>
                  <p className="text-sm text-muted-foreground max-w-xs mx-auto">
                    Add products from the marketplace catalog to place an order or request wholesale delivery.
                  </p>
                </div>
              ) : (
                <>
                  <div className="divide-y divide-border border border-border">
                    {cart.map(({ product, quantity }) => (
                      <div key={product.id} className="p-4 flex gap-3.5 items-start bg-card">
                        <div className="relative size-16 shrink-0 bg-muted border border-border">
                          <Image
                            src={product.image}
                            alt={product.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0 space-y-1.5">
                          <div className="flex items-start justify-between gap-2">
                            <h4 className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                              {product.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() => removeFromCart(product.id)}
                              aria-label="Remove item"
                              className="text-muted-foreground hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                          <div className="text-xs text-muted-foreground">{product.unit}</div>
                          <div className="flex items-center justify-between pt-1">
                            <div className="inline-flex items-center border border-border bg-background">
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, -1)}
                                className="px-2 py-1 hover:bg-muted cursor-pointer"
                              >
                                <Minus className="size-3" />
                              </button>
                              <span className="px-2.5 text-xs font-mono font-semibold">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQuantity(product.id, 1)}
                                className="px-2 py-1 hover:bg-muted cursor-pointer"
                              >
                                <Plus className="size-3" />
                              </button>
                            </div>
                            <span className="text-sm font-mono font-semibold text-foreground tabular-nums">
                              {formatPrice(product, quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Quick Order Request Form */}
                  <form onSubmit={handleCheckoutSubmit} className="space-y-3.5 pt-2 border-t border-border">
                    <h4 className="text-xs font-semibold uppercase tracking-[0.12em] text-[#004B87]">
                      Delivery &amp; Order Details
                    </h4>
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name *"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone / M-Pesa / WhatsApp Number *"
                      value={buyerPhone}
                      onChange={(e) => setBuyerPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                    />
                    <input
                      type="text"
                      required
                      placeholder="Delivery Location (e.g., Westlands, Nairobi) *"
                      value={buyerLocation}
                      onChange={(e) => setBuyerLocation(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-[2px] border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-1 focus:ring-[#004B87]"
                    />

                    <div className="pt-2 space-y-2.5">
                      <button
                        type="submit"
                        className="w-full py-3 px-4 rounded-[2px] bg-[#002B49] hover:bg-[#003E6B] text-white text-sm font-semibold transition-colors cursor-pointer"
                      >
                        Place Order Request
                      </button>
                      <a
                        href={whatsappSummaryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-[2px] bg-[#167D3C] hover:bg-[#126630] text-white text-sm font-semibold transition-colors"
                      >
                        <MessageSquare className="size-4" />
                        <span>Order via WhatsApp</span>
                      </a>
                    </div>
                  </form>
                </>
              )}
            </div>

            {/* Drawer Footer Subtotal */}
            {cart.length > 0 && !orderSubmitted && (
              <div className="px-6 py-4 border-t border-border bg-[#F4F7FA] dark:bg-card flex items-center justify-between">
                <span className="text-sm font-medium text-muted-foreground">Estimated Subtotal</span>
                <span className="text-lg font-mono font-semibold text-foreground tabular-nums">
                  {currency === "KES"
                    ? `KES ${subtotalKes.toLocaleString()}`
                    : `USD $${subtotalUsd.toFixed(2)}`}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
      <MobilePwaBar />
    </div>
  );
}
