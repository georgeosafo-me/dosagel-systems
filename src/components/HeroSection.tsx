import React from 'react';
import {
  ArrowRight,
  Cpu,
  Database,
  Layers,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import type { ProductItem } from '../types';
import { ProductBadge } from './ProductBadge';

interface HeroSectionProps {
  featuredProducts: ProductItem[];
  onExploreProducts: () => void;
  onRequestCustom: () => void;
  onSelectProduct: (product: ProductItem) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  featuredProducts,
  onExploreProducts,
  onRequestCustom,
  onSelectProduct,
}) => {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-200/70 dark:border-white/10 bg-grid-blueprint"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl animate-pulse-slow" />
      <div className="pointer-events-none absolute bottom-0 right-1/5 h-80 w-80 rounded-full bg-indigo-600/15 blur-3xl animate-pulse-slow" />

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-500/30 bg-sky-500/10 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider text-sky-700 dark:text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              Software Engineering &bull; Applied AI &bull; Institutional Platforms
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              Engineering{' '}
              <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 dark:from-cyan-300 dark:via-sky-400 dark:to-indigo-400 bg-clip-text text-transparent">
                Intelligent Systems
              </span>{' '}
              for Education, Enterprise &amp; Community.
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              <strong>Dosagel Systems</strong> designs and ships production-grade mobile apps,
              multi-tenant cloud platforms, offline-first POS &amp; school suites, and practical
              AI innovations—built for real-world resilience across Africa and global teams.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <button
                type="button"
                onClick={onExploreProducts}
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-blue-600/25 hover:brightness-110 transition"
              >
                Explore Product Suite
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onRequestCustom}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-white/15 bg-white/80 dark:bg-white/5 px-6 py-3.5 text-sm font-bold text-slate-800 dark:text-white hover:border-sky-500/50 transition"
              >
                Request Custom Solution
              </button>
            </div>

            {/* Key stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {[
                { icon: Layers, label: '10+ Systems', sub: 'Shipped & Active' },
                { icon: WifiOff, label: 'Offline-First', sub: 'SQLite & Outbox Sync' },
                { icon: Cpu, label: 'Applied AI', sub: 'OCR, Tutors & Solvers' },
                { icon: ShieldCheck, label: 'Local-First', sub: 'Zero Ad-Tracking' },
              ].map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.03] p-3 backdrop-blur-md"
                  >
                    <Icon className="h-4 w-4 text-sky-600 dark:text-cyan-400 mb-1.5" />
                    <div className="text-sm font-bold text-slate-900 dark:text-white">
                      {stat.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {stat.sub}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Interactive Ecosystem Bento */}
          <div className="lg:col-span-5">
            <div className="aero-glass rounded-3xl p-5 sm:p-6 relative">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/10 pb-4 mb-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-sky-600 dark:text-cyan-400">
                    Dosagel Ecosystem Showroom
                  </span>
                  <h2 className="text-base font-bold text-slate-900 dark:text-white">
                    Flagship Production Platforms
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  Live Suite
                </span>
              </div>

              <div className="space-y-3">
                {featuredProducts.slice(0, 5).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectProduct(item)}
                    className="w-full text-left group flex items-center gap-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.04] p-3 hover:border-sky-400/60 dark:hover:border-cyan-400/45 hover:bg-white dark:hover:bg-white/[0.08] transition"
                  >
                    <ProductBadge product={item} size="sm" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-sm font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-cyan-300 transition-colors">
                          {item.name}
                        </span>
                        <span className="shrink-0 rounded-md bg-slate-200/80 dark:bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-slate-700 dark:text-slate-300">
                          {item.platforms[0]}
                        </span>
                      </div>
                      <p className="truncate text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        {item.tagline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between rounded-2xl bg-slate-100/80 dark:bg-obsidian-950/70 border border-slate-200/70 dark:border-white/10 px-4 py-3 text-xs">
                <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                  <Database className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
                  <span>Click any product to inspect architecture</span>
                </div>
                <button
                  type="button"
                  onClick={onExploreProducts}
                  className="font-bold text-sky-600 dark:text-cyan-400 hover:underline"
                >
                  View all 10 &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
