import React, { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Eye, Search, ShieldCheck } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS } from '../data/catalog';
import type { ProductCategory, ProductItem } from '../types';
import { ProductBadge } from './ProductBadge';

interface ProductShowroomProps {
  onInspectProduct: (product: ProductItem) => void;
  onInquireProduct: (productName: string) => void;
}

export const ProductShowroom: React.FC<ProductShowroomProps> = ({
  onInspectProduct,
  onInquireProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCategory = activeCategory === 'All' || product.category === activeCategory;
      if (!matchesCategory) return false;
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
    <section id="products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
        <div className="max-w-2xl">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
            Product &amp; Project Portfolio
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Proven Products Built by Dosagel Systems
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Every platform below is engineered from real-world requirements—combining offline
            reliability, clean UX, and domain-deep intelligence.
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search apps, tech (e.g. OCR, POS, LaTeX)..."
            className="w-full rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-slate-900/70 py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="mb-10 flex flex-wrap gap-2">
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
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition ${
                isActive
                  ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-blue-500/25'
                  : 'border border-slate-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-slate-700 dark:text-slate-300 hover:border-sky-400/50'
              }`}
            >
              <span>{category}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-200/80 dark:bg-white/10 text-slate-600 dark:text-slate-300'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="aero-glass rounded-3xl p-12 text-center">
          <p className="text-lg font-bold text-slate-900 dark:text-white">
            No matching products found for "{searchQuery}"
          </p>
          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Try clearing your search or switching back to "All" categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setActiveCategory('All');
            }}
            className="mt-4 rounded-xl bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600 transition"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="aero-card flex flex-col justify-between rounded-3xl p-6 relative overflow-hidden"
            >
              {/* Subtle top accent line */}
              <div
                className="absolute inset-x-0 top-0 h-1 opacity-80"
                style={{ backgroundColor: product.accentColor }}
              />

              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <ProductBadge product={product} size="md" />
                    <div className="min-w-0">
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400">
                        {product.category}
                      </span>
                      <h3 className="truncate text-xl font-extrabold text-slate-900 dark:text-white">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    {product.status}
                  </span>
                </div>

                <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-2">
                  {product.tagline}
                </p>

                <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400 mb-4">
                  {product.summary}
                </p>

                {/* Top 3 features */}
                <ul className="space-y-2 mb-5">
                  {product.keyFeatures.slice(0, 3).map((feat) => (
                    <li
                      key={feat.title}
                      className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-500 dark:text-cyan-400 mt-0.5" />
                      <span>
                        <strong className="font-semibold text-slate-900 dark:text-white">
                          {feat.title}:
                        </strong>{' '}
                        {feat.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {product.platforms.map((platform) => (
                    <span
                      key={platform}
                      className="rounded-md bg-slate-900/5 dark:bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
                    >
                      {platform}
                    </span>
                  ))}
                  {product.techHighlights.slice(0, 2).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 dark:border-white/10 px-2 py-0.5 text-[11px] font-mono text-slate-500 dark:text-slate-400"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions */}
              <div className="pt-4 border-t border-slate-200/80 dark:border-white/10 flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onInspectProduct(product)}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-600 dark:hover:bg-cyan-500/25 dark:hover:text-cyan-300 transition"
                >
                  <Eye className="h-3.5 w-3.5" />
                  Inspect Details
                </button>

                <div className="flex items-center gap-2">
                  {product.privacyUrl && (
                    <a
                      href={product.privacyUrl}
                      target="_blank"
                      rel="noreferrer"
                      title="Verified Privacy Policy"
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 dark:border-white/10 px-2.5 py-2 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:border-sky-400/50 transition"
                    >
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-500" />
                      Privacy
                    </a>
                  )}

                  {product.liveUrl ? (
                    <a
                      href={product.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl border border-sky-500/35 bg-sky-500/10 px-3 py-2 text-xs font-bold text-sky-700 dark:text-cyan-300 hover:bg-sky-500/20 transition"
                    >
                      Live App
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onInquireProduct(product.name)}
                      className="inline-flex items-center gap-1 rounded-xl border border-sky-500/35 bg-sky-500/10 px-3 py-2 text-xs font-bold text-sky-700 dark:text-cyan-300 hover:bg-sky-500/20 transition"
                    >
                      Request Access
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
