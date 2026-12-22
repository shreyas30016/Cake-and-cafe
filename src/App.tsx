import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { AmbienceSection } from './components/ambience/AmbienceSection';
import { CakeBuilderSection } from './components/builder/CakeBuilderSection';
import { FindUsSection } from './components/findus/FindUsSection';
import { HeroSection } from './components/hero/HeroSection';
import { ActionBar, HeroMarqueeStrip, OfferBanner, RevealBlock } from './components/kit';
import { Footer } from './components/layout/Footer';
import { Navbar } from './components/layout/Navbar';
import { SmoothScroll } from './components/layout/SmoothScroll';
import { MenuSection } from './components/menu/MenuSection';
import { OffersAndCustomersSection } from './components/offers/OffersAndCustomersSection';
import type { MenuCategoryId } from './data/menu';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId | 'all'>('all');

  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll />
      <div id="top" className="min-h-screen flex flex-col bg-charcoal text-pure-white">
        <a
          href="#main-content"
          className="sr-only px-4 py-2 font-label text-label-sm focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-brand-orange focus:text-charcoal"
        >
          Skip to main content
        </a>

        <OfferBanner />
        <Navbar />

        <main id="main-content" className="flex-1 flex flex-col">
          <HeroSection />
          <HeroMarqueeStrip />
          <RevealBlock>
            <MenuSection
              activeCategory={activeCategory}
              onChangeCategory={setActiveCategory}
            />
          </RevealBlock>
          <RevealBlock>
            <CakeBuilderSection />
          </RevealBlock>
          <RevealBlock>
            <AmbienceSection />
          </RevealBlock>
          <RevealBlock>
            <OffersAndCustomersSection />
          </RevealBlock>
          <RevealBlock>
            <FindUsSection />
          </RevealBlock>
        </main>

        <Footer />
        <ActionBar />
      </div>
    </MotionConfig>
  );
}
