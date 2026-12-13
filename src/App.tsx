import { lazy, Suspense, useState } from 'react';
import { HeroSection } from './components/hero/HeroSection';
import { ActionBar, OfferBanner } from './components/kit';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { MenuSection } from './components/menu/MenuSection';
import { LoadIntro } from './components/polish/LoadIntro';
import type { MenuCategoryId } from './data/menu';

const AmbienceSection = lazy(() =>
  import('./components/ambience/AmbienceSection').then((m) => ({
    default: m.AmbienceSection,
  }))
);
const CakeBuilderSection = lazy(() =>
  import('./components/builder/CakeBuilderSection').then((m) => ({
    default: m.CakeBuilderSection,
  }))
);
const OffersAndCustomersSection = lazy(() =>
  import('./components/offers/OffersAndCustomersSection').then((m) => ({
    default: m.OffersAndCustomersSection,
  }))
);
const FindUsSection = lazy(() =>
  import('./components/findus/FindUsSection').then((m) => ({
    default: m.FindUsSection,
  }))
);

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');

  return (
    <div id="top" className="min-h-screen flex flex-col bg-charcoal text-pure-white">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-full focus:bg-brand-orange focus:text-charcoal focus:px-gutter-md focus:py-2 focus:font-label focus:text-label-sm"
      >
        Skip to main content
      </a>

      <LoadIntro />
      <SmoothScroll />
      <OfferBanner />
      <Navbar />

      <main id="main-content" className="flex-1 flex flex-col">
        <HeroSection />
        <MenuSection
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
        />

        <Suspense fallback={<div className="min-h-[320px] bg-deep-brick" aria-hidden="true" />}>
          <AmbienceSection />
        </Suspense>
        <Suspense fallback={<div className="min-h-[420px] bg-cream" aria-hidden="true" />}>
          <CakeBuilderSection />
        </Suspense>
        <Suspense fallback={<div className="min-h-[360px] bg-charcoal" aria-hidden="true" />}>
          <OffersAndCustomersSection />
        </Suspense>
        <Suspense fallback={<div className="min-h-[360px] bg-cream" aria-hidden="true" />}>
          <FindUsSection />
        </Suspense>
      </main>

      <Footer />
      <ActionBar />
    </div>
  );
}
