"use client";

import { useState, useRef, useEffect } from "react";
import Header from "@/components/Header";
import ProductCard from "@/components/ProductCard";
import ProductDetailModal from "@/components/ProductDetailModal";
import MakerProfile from "@/components/MakerProfile";
import BasketDrawer from "@/components/BasketDrawer";
import { BENEFITS, CATEGORIES, PRODUCTS } from "@/data/products";
import type { BasketItem, Category, Product } from "@/types/marketplace";

type SortOption = "featured" | "price-asc" | "price-desc";

const SORT_OPTIONS: { value: SortOption; label: string; badge: string }[] = [
  { value: "featured", label: "Featured Curated Order", badge: "✦" },
  { value: "price-asc", label: "Price: Low to High", badge: "↑" },
  { value: "price-desc", label: "Price: High to Low", badge: "↓" },
];

const INQUIRY_TOPICS = [
  { value: "commission", label: "Custom Handmade Commission", icon: "🪵" },
  { value: "maker", label: "Apply to Sell as a Maker", icon: "🌱" },
  { value: "order", label: "Product Question", icon: "📦" },
  { value: "other", label: "Other", icon: "💬" },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<Category | "All">("All");
  const [sortOrder, setSortOrder] = useState<SortOption>("featured");
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const sortMenuRef = useRef<HTMLDivElement>(null);
  const [favoriteIds, setFavoriteIds] = useState<number[]>([1, 3]);
  const [basket, setBasket] = useState<BasketItem[]>([
    { product: PRODUCTS[0], quantity: 1 },
  ]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBasketOpen, setIsBasketOpen] = useState(false);

  // Contact form & custom rounded dropdown state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState(INQUIRY_TOPICS[0]);
  const [topicMenuOpen, setTopicMenuOpen] = useState(false);
  const topicMenuRef = useRef<HTMLDivElement>(null);

  const currentSort =
    SORT_OPTIONS.find((opt) => opt.value === sortOrder) ?? SORT_OPTIONS[0];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        topicMenuRef.current &&
        !topicMenuRef.current.contains(event.target as Node)
      ) {
        setTopicMenuOpen(false);
      }
      if (
        sortMenuRef.current &&
        !sortMenuRef.current.contains(event.target as Node)
      ) {
        setSortMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleToggleFavorite(productId: number) {
    setFavoriteIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }

  function handleAddToBasket(product: Product) {
    setBasket((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
  }

  function handleUpdateBasketQty(productId: number, delta: number) {
    setBasket((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  // Filter by category and search (title or materials), then sort by price
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      product.title.toLowerCase().includes(query) ||
      product.materials.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    if (sortOrder === "price-asc") return a.price - b.price;
    if (sortOrder === "price-desc") return b.price - a.price;
    return a.id - b.id;
  });

  const favoriteProducts = PRODUCTS.filter((p) => favoriteIds.includes(p.id));
  const totalBasketCount = basket.reduce((sum, item) => sum + item.quantity, 0);

  function getBasketQty(productId: number): number {
    return basket.find((item) => item.product.id === productId)?.quantity ?? 0;
  }

  return (
    <div id="top" className="flex min-h-screen flex-col">
      {/* 1. HEADER */}
      <Header
        favoritesCount={favoriteIds.length}
        basketCount={totalBasketCount}
        onOpenBasket={() => setIsBasketOpen(true)}
      />

      <main className="flex-1">
        {/* 2. HERO SECTION */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-[var(--color-border)] bg-gradient-to-br from-[#eaf5f3] via-[#f6fbfa] to-[#fef4eb] px-5 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#F4A261]/25 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-[#1c2526] sm:text-sm">
              Independent Artisans · Small-Batch Goods
            </span>
            <h1
              id="hero-heading"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight text-[var(--color-text)] sm:text-5xl"
            >
              Thoughtfully Crafted Objects by{" "}
              <span className="text-[#2A9D8F]">Local Makers</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--color-text-muted)] sm:text-lg">
              Explore wheel-thrown ceramics, handwoven linens, salvaged hardwoods, and
              forged jewelry crafted with respect for nature.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
              <a
                href="#catalogue"
                className="rounded-lg bg-[#2A9D8F] px-6 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#218074]"
              >
                Explore Catalogue
              </a>
              <a
                href="#maker"
                className="rounded-lg bg-[#F4A261] px-6 py-3 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#e08b45]"
              >
                Meet Featured Maker
              </a>
            </div>
          </div>
        </section>

        {/* 3. CATEGORIES SECTION */}
        <section id="categories" aria-labelledby="categories-heading" className="craft-section pb-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A9D8F]">
                Browse by Craft
              </p>
              <h2
                id="categories-heading"
                className="mt-1 text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
              >
                Workshop Categories
              </h2>
            </div>
            <p className="text-sm text-[var(--color-text-muted)]">
              Showing {filteredProducts.length} of {PRODUCTS.length} handmade pieces
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter products by category"
            className="mt-5 flex flex-wrap gap-2.5"
          >
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              aria-pressed={selectedCategory === "All"}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                selectedCategory === "All"
                  ? "bg-[#2A9D8F] text-white"
                  : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[#2A9D8F]"
              }`}
            >
              All ({PRODUCTS.length})
            </button>

            {CATEGORIES.map((category) => {
              const count = PRODUCTS.filter((p) => p.category === category).length;
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#2A9D8F] text-white"
                      : "border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[#2A9D8F]"
                  }`}
                >
                  {category} ({count})
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. PRODUCT CATALOGUE SECTION */}
        <section id="catalogue" aria-labelledby="catalogue-heading" className="craft-section pt-4">
          <h2 id="catalogue-heading" className="sr-only">
            Product Catalogue
          </h2>

          {/* Search & Price Sorting Controls */}
          <div className="mb-7 grid gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:grid-cols-12 sm:items-end">
            <div className="sm:col-span-7">
              <label
                htmlFor="product-search"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]"
              >
                Search Handmade Pieces
              </label>
              <input
                id="product-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by item or material (e.g., walnut, linen, silver)..."
                className="mt-1.5 w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-sm text-[var(--color-text)]"
              />
            </div>

            <div ref={sortMenuRef} className="relative sm:col-span-5">
              <span
                id="price-sort-label"
                className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]"
              >
                Sort by Price
              </span>

              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={sortMenuOpen}
                aria-labelledby="price-sort-label"
                onClick={() => setSortMenuOpen((prev) => !prev)}
                className={`mt-1.5 flex w-full items-center justify-between rounded-full border bg-[var(--color-bg)] px-4 py-2 text-left text-sm transition-all ${
                  sortMenuOpen
                    ? "border-[#2A9D8F] ring-2 ring-[#2A9D8F]/20"
                    : "border-[var(--color-border)] hover:border-[#2A9D8F]"
                }`}
              >
                <span className="flex items-center gap-2.5 font-medium text-[var(--color-text)]">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#F4A261]/20 text-xs font-bold text-[#e08b45]">
                    {currentSort.badge}
                  </span>
                  <span>{currentSort.label}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2A9D8F]/10 text-xs font-bold text-[#2A9D8F] transition-transform duration-200 ${
                    sortMenuOpen ? "rotate-180 bg-[#2A9D8F] text-white" : ""
                  }`}
                >
                  ▾
                </span>
              </button>

              {sortMenuOpen && (
                <ul
                  role="listbox"
                  aria-labelledby="price-sort-label"
                  className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-3xl border border-[#2A9D8F]/30 bg-[var(--color-surface)] p-1.5 shadow-xl"
                >
                  {SORT_OPTIONS.map((opt) => {
                    const isSelected = opt.value === sortOrder;
                    return (
                      <li key={opt.value} role="option" aria-selected={isSelected}>
                        <button
                          type="button"
                          onClick={() => {
                            setSortOrder(opt.value);
                            setSortMenuOpen(false);
                          }}
                          className={`flex w-full items-center justify-between rounded-full px-4 py-2 text-left text-sm transition-colors ${
                            isSelected
                              ? "bg-[#2A9D8F] font-semibold text-white"
                              : "text-[var(--color-text)] hover:bg-[var(--color-surface-alt)] hover:text-[#2A9D8F]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <span className="text-xs font-bold">{opt.badge}</span>
                            <span>{opt.label}</span>
                          </span>
                          {isSelected && <span aria-hidden="true">✓</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>

          {/* Responsive Product Grid */}
          {filteredProducts.length === 0 ? (
            <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-10 text-center">
              <p className="text-base font-semibold text-[var(--color-text)]">
                No handmade items matched your current filters.
              </p>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">
                Try clearing the search query or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("All");
                  setSortOrder("featured");
                }}
                className="mt-4 rounded-lg bg-[#2A9D8F] px-4 py-2 text-sm font-semibold text-white"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  isFavorite={favoriteIds.includes(product.id)}
                  inBasketQty={getBasketQty(product.id)}
                  onToggleFavorite={handleToggleFavorite}
                  onAddToBasket={handleAddToBasket}
                  onUpdateBasketQty={handleUpdateBasketQty}
                  onSelectProduct={setSelectedProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* 5. MAKER PROFILE SECTION (Danil Derevo) */}
        <MakerProfile
          onExploreEcoGoods={() => {
            setSelectedCategory("Woodwork");
            setSearchQuery("");
          }}
        />

        {/* 6. BENEFITS SECTION */}
        <section id="benefits" aria-labelledby="benefits-heading" className="craft-section">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2A9D8F]">
              Craftsmanship &amp; Eco Standards
            </p>
            <h2
              id="benefits-heading"
              className="mt-2 text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
            >
              Why Shop on CraftMarket
            </h2>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENEFITS.map((benefit) => (
              <div
                key={benefit.title}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-colors hover:border-[#2A9D8F]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F4A261]/25 text-2xl"
                >
                  {benefit.icon}
                </span>
                <h3 className="mt-3.5 text-base font-bold text-[var(--color-text)]">
                  {benefit.title}
                </h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">
                  {benefit.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. FAVORITES SECTION */}
        <section
          id="favorites"
          aria-labelledby="favorites-heading"
          className="border-t border-[var(--color-border)] bg-[var(--color-surface-alt)]"
        >
          <div className="craft-section">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#2A9D8F]">
                  Saved Shortlist
                </p>
                <h2
                  id="favorites-heading"
                  className="mt-1 text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
                >
                  Your Favorite Pieces ({favoriteProducts.length})
                </h2>
              </div>
              {favoriteProducts.length > 0 && (
                <button
                  type="button"
                  onClick={() => setFavoriteIds([])}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text-muted)] hover:border-[#2A9D8F] hover:text-[var(--color-text)]"
                >
                  Clear Favorites
                </button>
              )}
            </div>

            {favoriteProducts.length === 0 ? (
              <p className="mt-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 text-sm text-[var(--color-text-muted)]">
                No favorites saved yet. Click the heart button (♡) on any product card to
                bookmark pieces here.
              </p>
            ) : (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {favoriteProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={true}
                    inBasketQty={getBasketQty(product.id)}
                    onToggleFavorite={handleToggleFavorite}
                    onAddToBasket={handleAddToBasket}
                    onUpdateBasketQty={handleUpdateBasketQty}
                    onSelectProduct={setSelectedProduct}
                  />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 8. CONTACTS SECTION */}
        <section id="contacts" aria-labelledby="contacts-heading" className="craft-section">
          <div className="grid gap-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="text-xs font-bold uppercase tracking-wider text-[#2A9D8F]">
                Studio Inquiries &amp; Commissions
              </p>
              <h2
                id="contacts-heading"
                className="mt-2 text-2xl font-bold text-[var(--color-text)] sm:text-3xl"
              >
                Get in Touch with CraftMarket
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
                Interested in custom dimensions, wholesale studio orders, or joining as a
                local maker? Send a message to our curation team.
              </p>

              <ul className="mt-5 space-y-2 text-sm text-[var(--color-text)]">
                <li>
                  <strong>Showroom:</strong> Pushkina 48, Petropavlovsk, Kazakhstan
                </li>
                <li>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:mail@craftmarket.kz" className="text-link underline">
                    mail@craftmarket.kz
                  </a>
                </li>
                <li>
                  <strong>Hours:</strong> Monday-Friday, 10:00 - 19:00
                </li>
              </ul>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContactSubmitted(true);
              }}
              className="space-y-4 md:col-span-7"
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    placeholder="Alexey Sherbakov"
                    className="mt-1.5 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm transition-colors focus:border-[#2A9D8F]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm transition-colors focus:border-[#2A9D8F]"
                  />
                </div>
              </div>

              {/* Custom Rounded Inquiry Topic Dropdown */}
              <div ref={topicMenuRef} className="relative">
                <label
                  id="contact-topic-label"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]"
                >
                  Inquiry Topic
                </label>
                <input type="hidden" name="topic" value={inquiryTopic.value} />
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={topicMenuOpen}
                  aria-labelledby="contact-topic-label"
                  onClick={() => setTopicMenuOpen((prev) => !prev)}
                  className={`mt-1.5 flex w-full items-center justify-between rounded-full border bg-[var(--color-bg)] px-4 py-2.5 text-left text-sm transition-all ${
                    topicMenuOpen
                      ? "border-[#2A9D8F] ring-2 ring-[#2A9D8F]/20"
                      : "border-[var(--color-border)] hover:border-[#2A9D8F]"
                  }`}
                >
                  <span className="flex items-center gap-2.5 font-medium text-[var(--color-text)]">
                    <span aria-hidden="true">{inquiryTopic.icon}</span>
                    <span>{inquiryTopic.label}</span>
                  </span>
                  <span
                    aria-hidden="true"
                    className={`inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#2A9D8F]/10 text-xs font-bold text-[#2A9D8F] transition-transform duration-200 ${
                      topicMenuOpen ? "rotate-180 bg-[#2A9D8F] text-white" : ""
                    }`}
                  >
                    ▾
                  </span>
                </button>

                {topicMenuOpen && (
                  <ul
                    role="listbox"
                    aria-labelledby="contact-topic-label"
                    className="absolute left-0 right-0 z-20 mt-2 overflow-hidden rounded-3xl border border-[#2A9D8F]/30 bg-[var(--color-surface)] p-1.5 shadow-xl"
                  >
                    {INQUIRY_TOPICS.map((topic) => {
                      const isSelected = topic.value === inquiryTopic.value;
                      return (
                        <li
                          key={topic.value}
                          role="option"
                          aria-selected={isSelected}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setInquiryTopic(topic);
                              setTopicMenuOpen(false);
                            }}
                            className={`flex w-full items-center justify-between rounded-full px-4 py-2.5 text-left text-sm transition-colors ${
                              isSelected
                                ? "bg-[#2A9D8F] font-semibold text-white"
                                : "text-[var(--color-text)] hover:bg-[var(--color-surface-alt)] hover:text-[#2A9D8F]"
                            }`}
                          >
                            <span className="flex items-center gap-2.5">
                              <span aria-hidden="true">{topic.icon}</span>
                              <span>{topic.label}</span>
                            </span>
                            {isSelected && <span aria-hidden="true">✓</span>}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-text)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={3}
                  required
                  placeholder="Describe your custom request or question..."
                  className="mt-1.5 w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm transition-colors focus:border-[#2A9D8F]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  className="rounded-full bg-[#F4A261] px-7 py-2.5 text-sm font-bold text-white shadow-xs transition-colors hover:bg-[#e08b45]"
                >
                  Send Inquiry
                </button>
                {contactSubmitted && (
                  <p role="status" className="text-sm font-semibold text-[#2A9D8F]">
                    ✓ Message received ({inquiryTopic.label})! Our studio coordinator will reply shortly.
                  </p>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      {/* 9. FOOTER */}
      <footer className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-8 text-sm text-[var(--color-text-muted)]">
        <div className="mx-auto flex max-w-[75rem] flex-col items-center justify-between gap-4 sm:flex-row">
          <p>&copy; 2026 CraftMarket - Local Makers Marketplace. All rights reserved.</p>
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-5">
            <a href="#categories" className="text-link">Categories</a>
            <a href="#catalogue" className="text-link">Catalogue</a>
            <a href="#maker" className="text-link">Maker Profile</a>
            <a href="#contacts" className="text-link">Contacts</a>
          </nav>
        </div>
      </footer>

      {/* Interactive Product Details Modal & Basket Drawer */}
      <ProductDetailModal
        product={selectedProduct}
        isFavorite={selectedProduct ? favoriteIds.includes(selectedProduct.id) : false}
        inBasketQty={selectedProduct ? getBasketQty(selectedProduct.id) : 0}
        onClose={() => setSelectedProduct(null)}
        onToggleFavorite={handleToggleFavorite}
        onAddToBasket={handleAddToBasket}
        onUpdateBasketQty={handleUpdateBasketQty}
      />

      <BasketDrawer
        isOpen={isBasketOpen}
        items={basket}
        onClose={() => setIsBasketOpen(false)}
        onUpdateQuantity={handleUpdateBasketQty}
        onClearBasket={() => setBasket([])}
      />
    </div>
  );
}
