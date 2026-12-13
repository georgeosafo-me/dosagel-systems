import React from 'react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { navigate } from '../router';
import { ProductBadge } from '../components/ProductBadge';

interface ProductDetailPageProps {
  productId: string;
  onRequestDemo: (productName: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  productId,
  onRequestDemo,
}) => {
  const product = PRODUCTS.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-dosagel-ink dark:text-white">
          Platform not found
        </h1>
        <p className="mt-2 text-sm text-dosagel-muted dark:text-slate-400">
          The requested product page could not be located.
        </p>
        <button
          type="button"
          onClick={() => navigate('/products')}
          className="btn-primary mt-6"
        >
          Back to Products
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={() => navigate('/products')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-dosagel-muted dark:text-slate-400 hover:text-dosagel-pine dark:hover:text-dosagel-gold mb-8 transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Product Directory
      </button>

      {/* Header */}
      <div className="surface-panel rounded-2xl p-7 sm:p-10 mb-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          <div className="flex items-start sm:items-center gap-5">
            <ProductBadge product={product} size="lg" />
            <div>
              <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                <span className="eyebrow">{product.category}</span>
                <span className="rounded border border-dosagel-line dark:border-dosagel-darkLine bg-[#F6F6F2] dark:bg-dosagel-darkBg px-2 py-0.5 font-mono text-[11px] text-dosagel-pine dark:text-dosagel-gold">
                  {product.status}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-dosagel-ink dark:text-white">
                {product.name}
              </h1>
              <p className="mt-1.5 text-base text-dosagel-muted dark:text-slate-300 max-w-2xl">
                {product.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {product.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary"
              >
                Open Live App
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onRequestDemo(product.name)}
              className="btn-primary"
            >
              {product.ctaLabel ?? 'Request Demo / Deploy'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-6 border-t border-dosagel-line dark:border-dosagel-darkLine">
          {product.metrics.map((metric) => (
            <div key={metric} className="text-sm font-semibold text-dosagel-ink dark:text-white">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400 mb-1">
                Highlight
              </span>
              {metric}
            </div>
          ))}
        </div>
      </div>

      {/* Screenshots if present */}
      {product.screenshots && product.screenshots.length > 0 && (
        <section className="mb-10">
          <h2 className="eyebrow mb-4">Product Interface Captures</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {product.screenshots.map((shot) => (
              <figure key={shot.src} className="surface-panel rounded-2xl overflow-hidden">
                <div className="bg-[#10161D] p-3 flex items-center justify-center min-h-[280px]">
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    className="max-h-96 w-auto object-contain rounded-lg"
                  />
                </div>
                <figcaption className="px-4 py-3 text-xs font-medium text-dosagel-muted dark:text-slate-300 border-t border-dosagel-line dark:border-dosagel-darkLine">
                  {shot.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <div className="surface-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-dosagel-ink dark:text-white mb-3">
              Problem &amp; Architectural Approach
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-dosagel-muted dark:text-slate-300">
              {product.problemSolved}
            </p>
          </div>

          <div className="surface-panel rounded-2xl p-6 sm:p-8">
            <h2 className="text-xl font-bold text-dosagel-ink dark:text-white mb-5">
              Core Capabilities
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {product.keyFeatures.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-dosagel-line dark:border-dosagel-darkLine bg-[#FAF9F5] dark:bg-dosagel-darkBg/60 p-4"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-dosagel-pine dark:text-dosagel-gold mt-0.5" />
                    <div>
                      <h3 className="text-sm font-bold text-dosagel-ink dark:text-white">
                        {feat.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-dosagel-muted dark:text-slate-400">
                        {feat.detail}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="surface-panel rounded-2xl p-6">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3">
              Supported Platforms
            </h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {product.platforms.map((p) => (
                <span
                  key={p}
                  className="rounded bg-dosagel-pine/10 dark:bg-dosagel-gold/15 px-2.5 py-1 font-mono text-xs font-semibold text-dosagel-pine dark:text-dosagel-gold"
                >
                  {p}
                </span>
              ))}
            </div>

            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3">
              Technology Stack
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {product.techHighlights.map((t) => (
                <span
                  key={t}
                  className="rounded border border-dosagel-line dark:border-dosagel-darkLine px-2.5 py-1 font-mono text-xs text-dosagel-muted dark:text-slate-300"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {product.privacyUrl && (
            <div className="surface-panel rounded-2xl p-6">
              <div className="flex items-center gap-2 text-dosagel-pine dark:text-dosagel-gold font-bold text-sm mb-2">
                <ShieldCheck className="h-4 w-4" />
                Verified Privacy Policy
              </div>
              <p className="text-xs leading-relaxed text-dosagel-muted dark:text-slate-400 mb-4">
                Built with local-first data minimization and zero third-party ad tracking SDKs.
              </p>
              <a
                href={product.privacyUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-secondary w-full py-2 text-xs"
              >
                Read Privacy Policy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <div className="rounded-2xl bg-dosagel-pine text-white p-6">
            <h3 className="text-base font-bold">
              {product.status === 'For Sale / Licensing'
                ? `Order or License ${product.name}`
                : `Deploy ${product.name}`}
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-white/80">
              {product.status === 'For Sale / Licensing'
                ? 'Request individual pricing, school bulk quotes, sample previews, or institutional licensing.'
                : 'Need custom configuration, data migration, or staff onboarding for your organization?'}
            </p>
            <button
              type="button"
              onClick={() => onRequestDemo(product.name)}
              className="mt-4 w-full rounded-lg bg-dosagel-gold px-4 py-2.5 text-xs font-bold text-[#111714] hover:bg-[#E0AA5C] transition-colors"
            >
              {product.ctaLabel ?? 'Request Deployment Scope'}
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};
