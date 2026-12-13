import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PRODUCTS, TRAINING_TRACKS } from '../data/catalog';
import { navigate } from '../router';
import { ProductBadge } from '../components/ProductBadge';

const SHOWCASE_SLIDES = [
  {
    productId: 'el-dosage-church',
    label: 'El-Dosage Church Suite',
    meta: 'Multi-Tenant Cloud & Android',
    image: '/assets/products/eldosage-church-hero.webp',
    caption: 'Multi-tenant administration, pastoral care, treasury, and live projection.',
  },
  {
    productId: 'dosagel-published-books',
    label: 'Additional Mathematics (LaTeX)',
    meta: 'High-Quality Automated Book Typesetting',
    image: '/assets/products/book-math-latex-unit-opener.webp',
    caption: 'Real LaTeX-typeset interior page from Volume 1 — Sets and Real-Life Classification.',
  },
  {
    productId: 'dosagel-published-books',
    label: 'Effective Communication Skills',
    meta: 'Print & eBook Publication',
    image: '/assets/products/book-communication-cover.webp',
    caption: 'A Biblical Guide for the Home, the Church and Everyday Life — available for purchase.',
  },
  {
    productId: 'prokey-keyboard',
    label: 'ProKey Smart Keyboard',
    meta: 'Native Android Kotlin / Compose IME',
    image: '/assets/products/prokey-math.webp',
    caption: 'System-wide Android keyboard with live calculator and KaTeX equation solver.',
  },
];

export const HomePage: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);
  const featured = PRODUCTS.filter((p) => p.featuredOnHome);
  const currentSlide = SHOWCASE_SLIDES[activeSlide];

  return (
    <div>
      {/* Executive Split Hero */}
      <section className="border-b border-dosagel-line dark:border-dosagel-darkLine">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="eyebrow">Dosagel Systems &bull; Software &amp; Technical Studio</div>

              <h1 className="text-3xl sm:text-5xl font-extrabold text-dosagel-ink dark:text-white leading-[1.1]">
                Dependable software systems and applied engineering training.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-dosagel-muted dark:text-slate-300 max-w-xl">
                We build offline-resilient mobile apps, multi-tenant institutional platforms, and
                automated STEM publications—and train teams in{' '}
                <strong className="font-semibold text-dosagel-ink dark:text-white">
                  agentic coding
                </strong>
                ,{' '}
                <strong className="font-semibold text-dosagel-ink dark:text-white">
                  UI/UX product craft
                </strong>
                , and{' '}
                <strong className="font-semibold text-dosagel-ink dark:text-white">
                  visual prompt engineering
                </strong>
                .
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="btn-primary"
                >
                  Explore Products ({PRODUCTS.length})
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('/training')}
                  className="btn-secondary"
                >
                  Dosagel Trainings
                </button>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-dosagel-line dark:border-dosagel-darkLine">
                <div>
                  <div className="text-2xl font-display font-extrabold text-dosagel-ink dark:text-white">
                    {PRODUCTS.length}
                  </div>
                  <div className="text-xs text-dosagel-muted dark:text-slate-400 mt-0.5">
                    Apps, Books &amp; Media Packs
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-display font-extrabold text-dosagel-ink dark:text-white">
                    Offline-First
                  </div>
                  <div className="text-xs text-dosagel-muted dark:text-slate-400 mt-0.5">
                    SQLite &amp; Outbox Sync
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-display font-extrabold text-dosagel-ink dark:text-white">
                    {TRAINING_TRACKS.length} Tracks
                  </div>
                  <div className="text-xs text-dosagel-muted dark:text-slate-400 mt-0.5">
                    Practitioner Bootcamps
                  </div>
                </div>
              </div>
            </div>

            {/* Authentic Product Visual Switcher */}
            <div className="lg:col-span-6">
              <div className="surface-panel rounded-2xl overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-dosagel-line dark:border-dosagel-darkLine px-4 py-3 bg-[#FAF9F5] dark:bg-dosagel-darkBg/60">
                  <div className="flex items-center gap-1.5">
                    {SHOWCASE_SLIDES.map((slide, idx) => (
                      <button
                        key={`${slide.productId}-${idx}`}
                        type="button"
                        onClick={() => setActiveSlide(idx)}
                        className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                          idx === activeSlide
                            ? 'bg-dosagel-pine text-white dark:bg-dosagel-gold dark:text-[#111714] font-semibold'
                            : 'text-dosagel-muted dark:text-slate-400 hover:text-dosagel-ink dark:hover:text-white'
                        }`}
                      >
                        {idx === 0 ? 'Church' : idx === 1 ? 'Maths Books' : idx === 2 ? 'Comm. Book' : 'ProKey'}
                      </button>
                    ))}
                  </div>
                  <span className="font-mono text-[11px] text-dosagel-muted dark:text-slate-400">
                    {currentSlide.meta}
                  </span>
                </div>

                <div className="aspect-[16/10] w-full bg-[#10161D] flex items-center justify-center overflow-hidden p-3">
                  <img
                    src={currentSlide.image}
                    alt={currentSlide.label}
                    className="max-h-full max-w-full object-contain rounded-lg"
                  />
                </div>

                <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-t border-dosagel-line dark:border-dosagel-darkLine">
                  <div>
                    <div className="text-sm font-bold text-dosagel-ink dark:text-white">
                      {currentSlide.label}
                    </div>
                    <p className="text-xs text-dosagel-muted dark:text-slate-400">
                      {currentSlide.caption}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate(`/products/${currentSlide.productId}`)}
                    className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                  >
                    Case study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Flagship Systems */}
      <section className="border-b border-dosagel-line dark:border-dosagel-darkLine py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="eyebrow">Selected Work</div>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-dosagel-ink dark:text-white">
                Flagship Software Platforms
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('/products')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
            >
              View full product directory ({PRODUCTS.length})
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {featured.map((product) => (
              <div
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') navigate(`/products/${product.id}`);
                }}
                role="button"
                tabIndex={0}
                className="surface-panel group cursor-pointer rounded-xl p-6 transition-colors hover:border-dosagel-pine/60 dark:hover:border-dosagel-gold/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <ProductBadge product={product} size="md" />
                    <div>
                      <span className="font-mono text-[11px] uppercase tracking-wider text-dosagel-muted dark:text-slate-400">
                        {product.category}
                      </span>
                      <h3 className="text-lg font-bold text-dosagel-ink dark:text-white group-hover:text-dosagel-pine dark:group-hover:text-dosagel-gold transition-colors">
                        {product.name}
                      </h3>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-dosagel-muted group-hover:text-dosagel-pine dark:group-hover:text-dosagel-gold transition-colors shrink-0 mt-1" />
                </div>

                <p className="mt-3.5 text-sm leading-relaxed text-dosagel-muted dark:text-slate-300">
                  {product.summary}
                </p>

                <div className="mt-4 pt-4 border-t border-dosagel-line dark:border-dosagel-darkLine flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {product.platforms.map((plat) => (
                      <span
                        key={plat}
                        className="rounded bg-[#F2F3EE] dark:bg-white/5 px-2 py-0.5 font-mono text-[11px] text-dosagel-ink dark:text-slate-300"
                      >
                        {plat}
                      </span>
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-dosagel-pine dark:text-dosagel-gold">
                    Inspect platform &rarr;
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Practice & Training Directory Strip */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="surface-panel rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="eyebrow">01 / Engineering Practice</div>
                <h3 className="mt-2 text-xl font-bold text-dosagel-ink dark:text-white">
                  Custom Software &amp; Institutional Rollout
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-dosagel-muted dark:text-slate-300">
                  Native Android systems, offline-first SQLite mobile apps, multi-tenant web
                  portals, retail POS, and publication-grade XeLaTeX/Manim engineering.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-dosagel-line dark:border-dosagel-darkLine">
                <button
                  type="button"
                  onClick={() => navigate('/services')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                >
                  Explore 5 service lines
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="surface-panel rounded-xl p-6 flex flex-col justify-between">
              <div>
                <div className="eyebrow">02 / Dosagel Trainings</div>
                <h3 className="mt-2 text-xl font-bold text-dosagel-ink dark:text-white">
                  Agentic Coding, Publishing &amp; Design Craft
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-dosagel-muted dark:text-slate-300">
                  Hands-on technical enablement covering {TRAINING_TRACKS.length} tracks: agentic
                  coding, UI/UX considerations, visual prompting, automated book typesetting, and
                  programmatic STEM animation making.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-dosagel-line dark:border-dosagel-darkLine">
                <button
                  type="button"
                  onClick={() => navigate('/training')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-dosagel-pine dark:text-dosagel-gold hover:underline"
                >
                  View training syllabus
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-dosagel-pine text-white p-6 flex flex-col justify-between">
              <div>
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-dosagel-gold">
                  03 / Direct Engagement
                </div>
                <h3 className="mt-2 text-xl font-bold text-white">
                  Ready to deploy a suite or book a team workshop?
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/80">
                  Reach our engineering desk directly via email or WhatsApp to scope an
                  institutional deployment, custom build, or training cohort.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-dosagel-gold hover:underline"
                >
                  Open inquiry configurator
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
