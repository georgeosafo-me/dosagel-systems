import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, ShieldCheck } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import { navigate } from '../router';
import type { ProductCategory } from '../types';
import { ProductBadge } from '../components/ProductBadge';

export const ProductsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const catMatch = activeCategory === 'All' || product.category === activeCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.summary.toLowerCase().includes(q) ||
        product.techHighlights.some((t) => t.toLowerCase().includes(q)) ||
        product.platforms.some((p) => p.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between border-b border-dosagel-line dark:border-dosagel-darkLine pb-8 mb-8">
        <div className="max-w-2xl">
          <div className="eyebrow">Product Directory</div>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
            Platforms &amp; Projects Built by Dosagel Systems
          </h1>
          <p className="mt-3 text-base text-dosagel-muted dark:text-slate-300">
            Select any platform below to open its full technical overview, authentic interface
            captures, live deployment link, and privacy documentation.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-dosagel-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by name, OCR, POS, LaTeX..."
            className="w-full rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface py-2.5 pl-10 pr-4 text-sm text-dosagel-ink dark:text-white placeholder:text-dosagel-muted/70 focus:border-dosagel-pine dark:focus:border-dosagel-gold focus:outline-none"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {PRODUCT_CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === 'All'
              ? PRODUCTS.length
              : PRODUCTS.filter((p) => p.category === category).length;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors border ${
                isActive
                  ? 'border-dosagel-pine bg-dosagel-pine text-white dark:border-dosagel-gold dark:bg-dosagel-gold dark:text-[#111714] font-semibold'
                  : 'border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface text-dosagel-ink dark:text-slate-300 hover:border-dosagel-pine/50 dark:hover:border-dosagel-gold/50'
              }`}
            >
              <span>{category}</span>
              <span
                className={`font-mono text-[11px] ${
                  isActive ? 'opacity-80' : 'text-dosagel-muted dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filtered.length === 0 ? (
        <div className="surface-panel rounded-xl p-12 text-center">
          <p className="text-base font-bold text-dosagel-ink dark:text-white">
            No platforms matched "{searchQuery}"
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
            className="btn-secondary mt-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="surface-panel flex flex-col justify-between rounded-xl p-6 transition-colors hover:border-dosagel-pine/60 dark:hover:border-dosagel-gold/50"
            >
              <div>
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ProductBadge product={product} size="md" />
                    <div className="min-w-0">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400">
                        {product.category}
                      </span>
                      <h2 className="truncate text-xl font-bold text-dosagel-ink dark:text-white">
                        {product.name}
                      </h2>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-md border border-dosagel-line dark:border-dosagel-darkLine bg-[#F6F6F2] dark:bg-dosagel-darkBg px-2 py-0.5 font-mono text-[11px] font-medium text-dosagel-pine dark:text-dosagel-gold">
                    {product.status}
                  </span>
                </div>

                <p className="text-sm font-semibold text-dosagel-ink dark:text-slate-200 mb-2">
                  {product.tagline}
                </p>
                <p className="text-sm leading-relaxed text-dosagel-muted dark:text-slate-400 mb-4">
                  {product.summary}
                </p>

                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded bg-[#F2F3EE] dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-dosagel-ink dark:text-slate-300"
                    >
                      {platform}
                    </span>
                  ))}
                  {product.techHighlights.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-dosagel-line dark:border-dosagel-darkLine px-2 py-0.5 font-mono text-[11px] text-dosagel-muted dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-dosagel-line dark:border-dosagel-darkLine flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => navigate(`/products/${product.id}`)}
                  className="btn-primary py-2 px-4 text-xs"
                >
                  {product.ctaLabel ?? 'Open Case Study'}
                </button>

                <div className="flex items-center gap-3">
                  {product.privacyUrl && (
                    <a
                      href={product.privacyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-dosagel-muted dark:text-slate-400 hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                    >
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Privacy
                    </a>
                  )}
                  {product.liveUrl && (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                    >
                      Live App
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
