import React, { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { navigate, type PageRoute } from '../router';

interface NavbarProps {
  route: PageRoute;
  isDark: boolean;
  onToggleTheme: () => void;
}

const MENU_ITEMS: Array<{
  label: string;
  path: string;
  match: PageRoute['page'][];
}> = [
  { label: 'Overview', path: '/', match: ['home'] },
  { label: 'Products', path: '/products', match: ['products', 'product-detail'] },
  { label: 'Services', path: '/services', match: ['services'] },
  { label: 'Training', path: '/training', match: ['training'] },
  { label: 'About', path: '/about', match: ['about'] },
  { label: 'Contact', path: '/contact', match: ['contact'] },
];

export const Navbar: React.FC<NavbarProps> = ({ route, isDark, onToggleTheme }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-dosagel-line dark:border-dosagel-darkLine bg-[#F6F6F2]/95 dark:bg-dosagel-darkBg/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Official Dosagel Systems Logo */}
        <a
          href="/"
          onClick={(e) => handleNav(e, '/')}
          className="flex items-center focus:outline-none"
          aria-label="Dosagel Systems Home"
        >
          <img
            src={isDark ? '/assets/brand/dosagel-logo-dark.png' : '/assets/brand/dosagel-logo.png'}
            alt="Dosagel Systems"
            className="h-9 sm:h-10 w-auto object-contain"
          />
        </a>

        {/* Desktop Multi-Page Menu */}
        <nav className="hidden md:flex items-center h-full gap-1 lg:gap-2" aria-label="Main navigation">
          {MENU_ITEMS.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                className={`relative flex h-full items-center px-3.5 text-sm font-medium transition-colors ${
                  active
                    ? 'text-dosagel-pine dark:text-dosagel-gold font-semibold'
                    : 'text-dosagel-muted dark:text-slate-300 hover:text-dosagel-ink dark:hover:text-white'
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-[2.5px] bg-dosagel-pine dark:bg-dosagel-gold" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface text-dosagel-muted dark:text-slate-300 hover:text-dosagel-ink dark:hover:text-white transition-colors"
          >
            {isDark ? <Sun className="h-4 w-4 text-dosagel-gold" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href="/contact"
            onClick={(e) => handleNav(e, '/contact')}
            className="btn-primary py-2 px-4 text-xs sm:text-sm"
          >
            Inquire
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface"
          >
            {isDark ? <Sun className="h-4 w-4 text-dosagel-gold" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Open navigation menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          className="md:hidden border-t border-dosagel-line dark:border-dosagel-darkLine bg-white dark:bg-dosagel-darkSurface px-4 py-4 space-y-1"
          aria-label="Mobile navigation"
        >
          {MENU_ITEMS.map((item) => {
            const active = item.match.includes(route.page);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium ${
                  active
                    ? 'bg-dosagel-pine/10 text-dosagel-pine dark:bg-dosagel-gold/15 dark:text-dosagel-gold font-semibold'
                    : 'text-dosagel-ink dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <span>{item.label}</span>
                {active && <span className="h-1.5 w-1.5 rounded-full bg-dosagel-pine dark:bg-dosagel-gold" />}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
