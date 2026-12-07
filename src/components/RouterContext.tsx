import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { resolveRouteMeta, safeJsonLdStringify } from '../utils/seo';
import { initializeAnalytics } from '../utils/analytics';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function syncClientHeadMetadata(pathname: string): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  const origin = window.location.origin;
  const meta = resolveRouteMeta(pathname, origin);
  const canonicalUrl = `${origin}${meta.path === '/' ? '' : meta.path}`;

  document.title = meta.title;

  const setMetaTag = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMetaTag('name', 'description', meta.description);
  setMetaTag('name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large');
  setMetaTag('property', 'og:title', meta.title);
  setMetaTag('property', 'og:description', meta.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:type', meta.ogType || 'website');
  setMetaTag('name', 'twitter:title', meta.title);
  setMetaTag('name', 'twitter:description', meta.description);

  let canonicalLink = document.querySelector('link[rel="canonical"]');
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Sync structured data JSON-LD scripts cleanly
  document.querySelectorAll('script[data-sunvera-jsonld="true"]').forEach((n) => n.remove());
  // Also remove initial SSR JSON-LD once client navigates so schemas never duplicate
  document.querySelectorAll('script[type="application/ld+json"]').forEach((n) => n.remove());
  for (const schema of meta.jsonLd) {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-sunvera-jsonld', 'true');
    script.textContent = safeJsonLdStringify(schema);
    document.head.appendChild(script);
  }
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname: typeof window !== 'undefined' ? window.location.pathname || '/' : '/',
    search: typeof window !== 'undefined' ? window.location.search || '' : '',
  }));

  useEffect(() => {
    initializeAnalytics();
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname: window.location.pathname || '/',
        search: window.location.search || '',
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    syncClientHeadMetadata(locationState.pathname);
  }, [locationState.pathname]);

  const navigate = useCallback((to: string) => {
    if (typeof window === 'undefined') return;
    if (/^https?:\/\//i.test(to) || to.startsWith('mailto:') || to.startsWith('tel:')) {
      window.location.href = to;
      return;
    }

    const [pathAndQuery, hash] = to.split('#');
    const [rawPath, rawSearch] = pathAndQuery.split('?');
    const targetPath = rawPath || '/';
    const targetSearch = rawSearch ? `?${rawSearch}` : '';
    const fullUrl = `${targetPath}${targetSearch}${hash ? `#${hash}` : ''}`;

    if (window.location.pathname !== targetPath || window.location.search !== targetSearch) {
      window.history.pushState({}, '', fullUrl);
      setLocationState({ pathname: targetPath, search: targetSearch });
    }

    if (hash) {
      requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const value = useMemo(
    () => ({
      pathname: locationState.pathname,
      search: locationState.search,
      navigate,
    }),
    [locationState.pathname, locationState.search, navigate]
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function Link({ to, onClick, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
