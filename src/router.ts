import { useEffect, useState } from 'react';

export type PageRoute =
  | { page: 'home' }
  | { page: 'products' }
  | { page: 'product-detail'; productId: string }
  | { page: 'services' }
  | { page: 'training' }
  | { page: 'about' }
  | { page: 'contact' };

export function parsePathname(pathname: string): PageRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (clean === '/') return { page: 'home' };
  if (clean === '/products') return { page: 'products' };
  if (clean.startsWith('/products/')) {
    const productId = decodeURIComponent(clean.slice('/products/'.length));
    return productId ? { page: 'product-detail', productId } : { page: 'products' };
  }
  if (clean === '/services') return { page: 'services' };
  if (clean === '/training') return { page: 'training' };
  if (clean === '/about') return { page: 'about' };
  if (clean === '/contact') return { page: 'contact' };
  return { page: 'home' };
}

export function navigate(path: string) {
  if (window.location.pathname !== path) {
    window.history.pushState({}, '', path);
    window.dispatchEvent(new PopStateEvent('popstate'));
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function useRoute(): PageRoute {
  const [route, setRoute] = useState<PageRoute>(() =>
    parsePathname(window.location.pathname),
  );

  useEffect(() => {
    const onPopState = () => {
      setRoute(parsePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  return route;
}
