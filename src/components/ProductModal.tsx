import React, { useEffect } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Layers,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { ProductItem } from '../types';
import { ProductBadge } from './ProductBadge';

interface ProductModalProps {
  product: ProductItem | null;
  onClose: () => void;
  onRequestDemo: (productName: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onRequestDemo,
}) => {
  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-md p-4 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl border border-slate-200 dark:border-white/15 bg-white dark:bg-obsidian-900 shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="sticky top-0 float-right flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-white/20 transition"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Modal Header */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4 border-b border-slate-200 dark:border-white/10 pb-6 pr-10">
          <ProductBadge product={product} size="lg" />
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-sky-600 dark:text-cyan-400">
                {product.category}
              </span>
              <span className="rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                {product.status}
              </span>
            </div>
            <h3
              id="product-modal-title"
              className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white"
            >
              {product.name}
            </h3>
            <p className="text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 mt-1">
              {product.tagline}
            </p>
          </div>
        </div>

        {/* Highlights row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-6">
          {product.metrics.map((metric) => (
            <div
              key={metric}
              className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.04] px-4 py-3 text-sm font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2"
            >
              <Layers className="h-4 w-4 text-sky-500 dark:text-cyan-400 shrink-0" />
              <span>{metric}</span>
            </div>
          ))}
        </div>

        {/* Problem Solved */}
        <div className="rounded-2xl border border-sky-500/20 bg-sky-500/5 p-5 mb-6">
          <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-sky-700 dark:text-cyan-300 mb-1.5">
            Challenge &amp; Architectural Solution
          </h4>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
            {product.problemSolved}
          </p>
        </div>

        {/* Core Capabilities */}
        <div className="mb-6">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            Core Capabilities
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {product.keyFeatures.map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-50/70 dark:bg-white/[0.03] p-4"
              >
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-sky-500 dark:text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="text-sm font-bold text-slate-900 dark:text-white">
                      {feat.title}
                    </h5>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400 mt-1">
                      {feat.detail}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Screenshots gallery if available */}
        {product.screenshots && product.screenshots.length > 0 && (
          <div className="mb-6">
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Real Device Captures
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.screenshots.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-2xl border border-slate-200 dark:border-white/10 bg-slate-950"
                >
                  <img
                    src={shot.src}
                    alt={shot.caption}
                    className="w-full h-64 object-contain bg-slate-950 p-2"
                    loading="lazy"
                  />
                  <figcaption className="border-t border-white/10 px-3 py-2 text-xs text-slate-300">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {/* Tech stack */}
        <div className="mb-8">
          <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
            <Cpu className="h-4 w-4 text-indigo-500 dark:text-indigo-400" />
            Technology &amp; Platform Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {product.platforms.map((p) => (
              <span
                key={p}
                className="rounded-lg bg-sky-500/15 border border-sky-500/30 px-3 py-1 text-xs font-bold text-sky-700 dark:text-cyan-300"
              >
                {p}
              </span>
            ))}
            {product.techHighlights.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 px-3 py-1 text-xs font-mono text-slate-700 dark:text-slate-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 dark:border-white/10 pt-5">
          <div className="flex flex-wrap items-center gap-3">
            {product.liveUrl && (
              <a
                href={product.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-white/15 px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-white hover:border-sky-500 transition"
              >
                Open Live Platform
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
            {product.privacyUrl && (
              <a
                href={product.privacyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-700 dark:text-emerald-300 hover:bg-emerald-500/20 transition"
              >
                <ShieldCheck className="h-4 w-4" />
                Privacy Policy
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              const name = product.name;
              onClose();
              onRequestDemo(name);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-500/25 hover:brightness-110 transition"
          >
            Request Demo / Deploy for Organization
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
