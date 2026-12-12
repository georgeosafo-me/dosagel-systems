import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { SERVICES } from '../data/catalog';
import type { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], React.FC<{ className?: string }>> = {
  smartphone: Smartphone,
  sparkles: Sparkles,
  building: Building2,
  shoppingBag: ShoppingBag,
  bookOpen: BookOpen,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  return (
    <section
      id="services"
      className="border-y border-slate-200/70 dark:border-white/10 bg-slate-100/60 dark:bg-obsidian-900/55 py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
            Engineering &amp; Consulting Services
          </span>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            How Dosagel Systems Partners With You
          </h2>
          <p className="mt-3 text-base text-slate-600 dark:text-slate-300">
            Beyond our ready-to-deploy products, we build bespoke mobile &amp; cloud platforms,
            implement practical AI workflows, train staff, and engineer STEM publications.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-6">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            const spanClass = index < 2 ? 'lg:col-span-3' : 'lg:col-span-2';

            return (
              <div
                key={service.id}
                className={`aero-card ${spanClass} flex flex-col justify-between rounded-3xl p-6 sm:p-7`}
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${service.accentClass}`}
                    >
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="text-xs font-mono text-slate-400">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-sky-600 dark:text-cyan-400">
                    {service.subtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {service.description}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-200/80 dark:border-white/10 pt-4">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300"
                      >
                        <Check className="h-4 w-4 shrink-0 text-emerald-500 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-3">
                  <span className="text-[11px] text-slate-500 dark:text-slate-400">
                    <strong className="text-slate-700 dark:text-slate-200">Ideal for:</strong>{' '}
                    {service.idealFor}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 dark:bg-white/10 px-3.5 py-2 text-xs font-bold text-white hover:bg-sky-600 dark:hover:bg-cyan-500/25 dark:hover:text-cyan-300 transition"
                  >
                    Scope Service
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
