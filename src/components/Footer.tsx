import React from 'react';
import { COMPANY_INFO, PRODUCTS } from '../data/catalog';
import { navigate } from '../router';

interface FooterProps {
  isDark: boolean;
}

export const Footer: React.FC<FooterProps> = ({ isDark }) => {
  const go = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <footer className="border-t border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 pb-10 border-b border-dosagel-line dark:border-dosagel-darkLine">
          <div className="md:col-span-4 space-y-4">
            <a href="/" onClick={(e) => go(e, '/')} className="inline-block">
              <img
                src={isDark ? '/assets/brand/dosagel-logo-dark.png' : '/assets/brand/dosagel-logo.png'}
                alt="Dosagel Systems"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="text-sm leading-relaxed text-dosagel-muted dark:text-slate-400 max-w-sm">
              Offline-first software engineering, institutional platforms, STEM publishing, and
              practitioner-led training in agentic coding, UI/UX craft, and visual AI.
            </p>
            <p className="text-xs font-mono text-dosagel-muted dark:text-slate-400">
              {COMPANY_INFO.location}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3.5">
              Site Directory
            </h3>
            <ul className="space-y-2.5 text-sm text-dosagel-muted dark:text-slate-400">
              {[
                { label: 'Overview', path: '/' },
                { label: 'Products & Platforms', path: '/products' },
                { label: 'Engineering Services', path: '/services' },
                { label: 'Dosagel Trainings', path: '/training' },
                { label: 'About & Standards', path: '/about' },
                { label: 'Contact & Inquiries', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => go(e, link.path)}
                    className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3.5">
              Selected Platforms
            </h3>
            <ul className="space-y-2.5 text-sm text-dosagel-muted dark:text-slate-400">
              {PRODUCTS.slice(0, 6).map((p) => (
                <li key={p.id}>
                  <a
                    href={`/products/${p.id}`}
                    onClick={(e) => go(e, `/products/${p.id}`)}
                    className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-dosagel-ink dark:text-white mb-3.5">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-dosagel-muted dark:text-slate-400">
              <li>
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors break-all"
                >
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                >
                  WhatsApp Direct
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.privacyHubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                >
                  Legal &amp; Privacy Hub
                </a>
              </li>
              <li>
                <a
                  href={COMPANY_INFO.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-dosagel-pine dark:hover:text-dosagel-gold transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-dosagel-muted dark:text-slate-400">
          <p>&copy; 2026 {COMPANY_INFO.legalOwner}. All rights reserved.</p>
          <p className="font-mono">Offline-First &bull; Local-Privacy &bull; Built in Ghana</p>
        </div>
      </div>
    </footer>
  );
};
