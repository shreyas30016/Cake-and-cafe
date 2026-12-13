import { ArrowRight } from 'lucide-react';
import { buildWhatsAppUrl } from '../../data/contact';
import type { MenuItem } from '../../data/menu';
import { DemoImage } from './DemoImage';

export interface MenuCardProps {
  item: MenuItem;
  onSelect?: (item: MenuItem) => void;
  className?: string;
}

export function MenuCard({ item, onSelect, className = '' }: MenuCardProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hi 7th Heaven Kankavli! What is the price for ${item.name}?`
  );
  const isVeg = item.diet === 'veg';
  const iconKind =
    item.category === 'coffee' || item.category === 'shakes'
      ? 'drink'
      : item.category === 'burgers'
        ? 'food'
        : 'cake';

  return (
    <article
      className={`group rounded-md bg-charcoal-card border border-dark-border overflow-hidden flex flex-col justify-between transition-[border-color,box-shadow] duration-state-change ease-out-strong hover:border-brand-orange hover:shadow-card-hover ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-inset"
      >
        <div className="relative h-48 sm:h-52 overflow-hidden border-b border-dark-border bg-charcoal">
          <DemoImage
            imageKey={item.image}
            label={item.name}
            iconKind={iconKind}
            className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-105"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-charcoal-card/90 to-transparent"
          />
        </div>
      </button>

      <div className="p-gutter-md sm:p-gutter-lg flex-1 flex flex-col justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelect?.(item)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-title text-title-md text-pure-white group-hover:text-brand-orange transition-colors duration-state-change">
              {item.name}
            </h3>
            <span
              className={`inline-flex items-center justify-center w-5 h-5 rounded-sm border bg-pure-white shrink-0 mt-1 ${
                isVeg ? 'border-veg-green' : 'border-nonveg-red'
              }`}
              aria-label={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
              title={isVeg ? 'Vegetarian' : 'Non-vegetarian'}
            >
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  isVeg ? 'bg-veg-green' : 'bg-nonveg-red'
                }`}
              />
            </span>
          </div>
          <p className="text-body-sm text-cream mt-2">{item.description}</p>
        </button>

        <div className="pt-3 border-t border-dark-border flex items-center justify-between gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-brand-orange text-charcoal px-gutter-md py-1.5 font-label text-label-sm interactive-press hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
          >
            <span>Ask on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onSelect?.(item)}
            aria-label={`View details for ${item.name}`}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-brand-orange hover:bg-charcoal interactive-press focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
