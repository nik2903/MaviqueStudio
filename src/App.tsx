/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'motion/react';
import { Suspense, lazy, useEffect, useState } from 'react';
import { CustomCursor } from './components/CustomCursor';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';

const AboutPage = lazy(() =>
  import('./components/AboutPage').then((module) => ({ default: module.AboutPage }))
);

function AboutPageFallback() {
  return (
    <section
      aria-label="Loading about page"
      className="w-full bg-white dark:bg-[#0E0E11] transition-colors duration-200"
    >
      <div className="max-w-[1260px] mx-auto px-5 sm:px-10 lg:px-14 pt-8 pb-20">
        <div className="h-5 w-32 rounded-md bg-black/8 dark:bg-white/10 animate-pulse mb-12" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <div className="h-14 sm:h-16 w-4/5 rounded-xl bg-black/8 dark:bg-white/10 animate-pulse" />
            <div className="h-14 sm:h-16 w-3/4 rounded-xl bg-black/8 dark:bg-white/10 animate-pulse" />
            <div className="h-20 w-full max-w-[480px] rounded-xl bg-black/5 dark:bg-white/[0.06] animate-pulse mt-4" />
            <div className="h-12 w-56 rounded-[12px] bg-[#F85633]/25 animate-pulse mt-6" />
          </div>
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="w-full max-w-[340px] sm:max-w-[430px] aspect-[4/4.6] rounded-[28px] bg-[#B7E3FF]/45 dark:bg-[#B7E3FF]/15 animate-pulse" />
          </div>
        </div>
      </div>
    </section>
  );
}

function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3.5px] bg-black/[0.04] dark:bg-white/[0.08] pointer-events-none"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full w-full origin-left bg-gradient-to-r from-[#F85633] via-[#FF7A45] to-[#FFD43B]"
      />
    </div>
  );
}

interface PageSeoConfig {
  path: string;
  title: string;
  description: string;
  ogType: 'website' | 'profile';
  ogImage: string;
  ogImageAlt: string;
}

const PAGE_METADATA: Record<'home' | 'about', PageSeoConfig> = {
  home: {
    path: '/',
    title: 'Mavique — Brands & Websites for Ambitious Businesses',
    description:
      'Mavique crafts custom brand identities and fast, responsive websites for small businesses and founders. Explore projects, packages, and client reviews.',
    ogType: 'website',
    ogImage: '/og-home.jpg',
    ogImageAlt: 'Mavique Studio portfolio preview featuring custom brand and web design',
  },
  about: {
    path: '/about',
    title: 'About Naitik — Brand & Web Designer at Mavique',
    description:
      'Meet Naitik, the freelance brand and web designer behind Mavique Studio. Explore his story, design workflow, experience, and start a project.',
    ogType: 'profile',
    ogImage: '/og-about.jpg',
    ogImageAlt: 'About Naitik — Brand and Web Designer at Mavique Studio',
  },
};

function getSiteOrigin(): string {
  const configured = (import.meta.env.VITE_SITE_URL as string | undefined)?.trim();
  if (configured) {
    return configured.replace(/\/+$/, '');
  }
  return window.location.origin.replace(/\/+$/, '');
}

function updateMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function updateCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function updateJsonLd(page: 'home' | 'about', canonicalUrl: string, imageUrl: string) {
  let script = document.querySelector<HTMLScriptElement>('script#mavique-jsonld');
  if (!script) {
    script = document.createElement('script');
    script.id = 'mavique-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }

  const schema =
    page === 'about'
      ? {
          '@context': 'https://schema.org',
          '@type': 'ProfilePage',
          url: canonicalUrl,
          name: PAGE_METADATA.about.title,
          description: PAGE_METADATA.about.description,
          primaryImageOfPage: imageUrl,
          mainEntity: {
            '@type': 'Person',
            name: 'Naitik',
            jobTitle: 'Brand & Web Designer',
            worksFor: {
              '@type': 'Organization',
              name: 'Mavique Studio',
            },
          },
        }
      : {
          '@context': 'https://schema.org',
          '@type': 'ProfessionalService',
          url: canonicalUrl,
          name: 'Mavique Studio',
          description: PAGE_METADATA.home.description,
          image: imageUrl,
          founder: {
            '@type': 'Person',
            name: 'Naitik',
          },
        };

  script.textContent = JSON.stringify(schema);
}

export default function App() {
  const [page, setPage] = useState<'home' | 'about'>(() => {
    try {
      return window.location.pathname.replace(/\/+$/, '') === '/about' ? 'about' : 'home';
    } catch {
      return 'home';
    }
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      return window.localStorage.getItem('mavique_theme') === 'dark';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const handlePopState = () => {
      const nextPage = window.location.pathname.replace(/\/+$/, '') === '/about' ? 'about' : 'home';
      setPage(nextPage);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('mavique_theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage write errors
    }
  }, [isDark]);

  useEffect(() => {
    const meta = PAGE_METADATA[page];
    const origin = getSiteOrigin();
    const canonicalUrl = `${origin}${meta.path}`;
    const ogImageUrl = `${origin}${meta.ogImage}`;

    document.title = meta.title;
    updateCanonicalLink(canonicalUrl);
    updateMetaTag('meta[name="description"]', 'name', 'description', meta.description);
    updateMetaTag('meta[property="og:type"]', 'property', 'og:type', meta.ogType);
    updateMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', 'Mavique Studio');
    updateMetaTag('meta[property="og:title"]', 'property', 'og:title', meta.title);
    updateMetaTag('meta[property="og:description"]', 'property', 'og:description', meta.description);
    updateMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    updateMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    updateMetaTag('meta[property="og:image:width"]', 'property', 'og:image:width', '1200');
    updateMetaTag('meta[property="og:image:height"]', 'property', 'og:image:height', '630');
    updateMetaTag('meta[property="og:image:alt"]', 'property', 'og:image:alt', meta.ogImageAlt);
    updateMetaTag('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    updateMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
    updateMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);
    updateMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
    updateMetaTag('meta[name="twitter:image:alt"]', 'name', 'twitter:image:alt', meta.ogImageAlt);
    updateJsonLd(page, canonicalUrl, ogImageUrl);
  }, [page]);

  const handleOpenAboutPage = () => {
    setPage('about');
    if (window.location.pathname.replace(/\/+$/, '') !== '/about') {
      window.history.pushState({}, '', '/about');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSection = (sectionId: string) => {
    if (sectionId === 'about') {
      handleOpenAboutPage();
      return;
    }

    if (page !== 'home') {
      setPage('home');
      const targetUrl = sectionId === 'top' ? '/' : `/#${sectionId}`;
      window.history.pushState({}, '', targetUrl);
      setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    if (sectionId === 'top') {
      if (window.location.pathname !== '/' || window.location.hash) {
        window.history.pushState({}, '', '/');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white dark:bg-[#0E0E11] text-[#141414] dark:text-[#F5F5F7] overflow-x-clip transition-colors duration-200">
        <CustomCursor isDark={isDark} />
        <ScrollProgressBar />
        <Navbar
          activePage={page}
          isDark={isDark}
          onToggleTheme={() => setIsDark((prev) => !prev)}
          onNavigateSection={handleNavigateSection}
          onOpenContact={handleOpenAboutPage}
        />
        <main>
          <ErrorBoundary>
            <AnimatePresence mode="wait">
              {page === 'about' ? (
                <motion.div
                  key="about-page"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Suspense fallback={<AboutPageFallback />}>
                    <AboutPage onBackHome={() => handleNavigateSection('top')} />
                  </Suspense>
                </motion.div>
              ) : (
                <motion.div
                  key="home-page"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <Hero onInquire={handleOpenAboutPage} />
                  <PortfolioSections onOpenAboutPage={handleOpenAboutPage} />
                </motion.div>
              )}
            </AnimatePresence>
          </ErrorBoundary>
        </main>
        <Footer
          onNavigateSection={handleNavigateSection}
          onOpenContact={handleOpenAboutPage}
        />
      </div>
    </MotionConfig>
  );
}
