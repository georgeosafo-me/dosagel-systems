import React from 'react';
import { COMPANY_INFO, PRODUCTS, SERVICES } from '../data/catalog';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-slate-200/80 dark:border-white/10 bg-white dark:bg-obsidian-950 py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4 pb-10 border-b border-slate-200/80 dark:border-white/10">
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center gap-2.5">
              <img src="/favicon.svg" alt="Dosagel Systems" className="h-7 w-7" />
              <span className="text-base font-extrabold text-slate-900 dark:text-white">
                Dosagel Systems
              </span>
            </div>
            <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {COMPANY_INFO.tagline}. {COMPANY_INFO.location}.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Flagship Products
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              {PRODUCTS.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <a href="#products" className="hover:text-sky-600 dark:hover:text-cyan-400 transition">
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Services
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-sky-600 dark:hover:text-cyan-400 transition">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-3">
              Connect &amp; Legal
            </h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-sky-600 dark:hover:text-cyan-400 transition"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="hover:text-sky-600 dark:hover:text-cyan-400 transition"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-600 dark:hover:text-cyan-400 transition"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-600 dark:hover:text-cyan-400 transition"
                >
                  GitHub Portfolio
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.privacyHubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-sky-600 dark:hover:text-cyan-400 transition"
                >
                  Privacy &amp; Legal Directory
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <p>&copy; 2026 Dosagel Systems &bull; {COMPANY_INFO.legalOwner}. All rights reserved.</p>
          <p>Engineered with React 19, TypeScript &amp; Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};
