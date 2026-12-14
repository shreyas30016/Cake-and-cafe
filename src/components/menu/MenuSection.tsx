import { lazy, Suspense, useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategoryId, type MenuItem } from '../../data/menu';
import { SITE } from '../../data/site';
import { MenuCard, SectionHeading } from '../kit';

const LazyMenuItemModal = lazy(() =>
  import('./MenuItemModal').then((m) => ({ default: m.MenuItemModal }))
);

export interface MenuSectionProps {
  activeCategory: MenuCategoryId | 'all';
  onChangeCategory: (category: MenuCategoryId | 'all') => void;
}

const ALL_TABS: Array<{ id: MenuCategoryId | 'all'; label: string; shortLabel: string }> = [
  { id: 'all', label: 'All Highlights', shortLabel: 'All' },
  ...MENU_CATEGORIES,
];

export function MenuSection({ activeCategory, onChangeCategory }: MenuSectionProps) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [brokenIds, setBrokenIds] = useState<Set<string>>(() => new Set());

  const filteredItems = (
    activeCategory === 'all'
      ? MENU_ITEMS.filter((item) => item.popular)
      : MENU_ITEMS.filter((item) => item.category === activeCategory)
  ).filter((item) => !brokenIds.has(item.id));

  const markBroken = (id: string) => {
    setBrokenIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    e.preventDefault();
    const nextIdx =
      e.key === 'ArrowRight'
        ? (idx + 1) % ALL_TABS.length
        : (idx - 1 + ALL_TABS.length) % ALL_TABS.length;
    const nextTab = ALL_TABS[nextIdx];
    onChangeCategory(nextTab.id);
    const btn = document.getElementById(`menu-tab-${nextTab.id}`);
    btn?.focus();
  };

  return (
    <section
      id="menu"
      className="relative overflow-x-clip scroll-mt-16 md:scroll-mt-20 bg-charcoal py-12 border-t border-dark-border"
    >
      <div className="max-w-7xl mx-auto px-5 flex flex-col gap-6 md:gap-8 min-w-0">
        <SectionHeading
          title={SITE.menuSection.heading}
          subtitle={SITE.menuSection.subheading}
          rightSlot={
            <div
              role="tablist"
              aria-label="Menu categories"
              className="flex flex-wrap items-center gap-2 lg:justify-end"
            >
              {ALL_TABS.map((tab, idx) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    id={`menu-tab-${tab.id}`}
                    role="tab"
                    type="button"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    onClick={() => onChangeCategory(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className={`shrink-0 min-h-[44px] rounded-full px-4 py-2 font-label text-label-sm interactive-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                      isSelected
                        ? 'bg-brand-orange text-charcoal'
                        : 'bg-charcoal-card text-cream border border-dark-border hover:border-brand-orange'
                    }`}
                  >
                    <span className="sm:hidden">{tab.shortLabel}</span>
                    <span className="hidden sm:inline">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        <div
          key={activeCategory}
          role="tabpanel"
          aria-labelledby={`menu-tab-${activeCategory}`}
          className="animate-tab-enter grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch"
        >
          {filteredItems.map((item) => (
            <MenuCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
              onBroken={() => markBroken(item.id)}
            />
          ))}
        </div>
      </div>

      {selectedItem && (
        <Suspense fallback={null}>
          <LazyMenuItemModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        </Suspense>
      )}
    </section>
  );
}
