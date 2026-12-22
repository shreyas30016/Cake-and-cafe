import { buildWhatsAppUrl } from '../../data/contact';
import { MENU_CATEGORIES, type MenuItem } from '../../data/menu';
import { DemoImage } from './DemoImage';
import { WhatsAppIcon } from './WhatsAppIcon';

export interface MenuCardProps {
  item: MenuItem;
  featured?: boolean;
  onSelect?: (item: MenuItem) => void;
  onBroken?: () => void;
  className?: string;
}

export function MenuCard({
  item,
  featured = false,
  onSelect,
  onBroken,
  className = '',
}: MenuCardProps) {
  const whatsappHref = buildWhatsAppUrl(
    `Hello EditoLabs, we saw your website demo (checked ${item.name}) and we are interested in working with you for `
  );
  const isVeg = item.diet === 'veg';
  const categoryLabel =
    MENU_CATEGORIES.find((c) => c.id === item.category)?.shortLabel ?? item.category;

  if (featured) {
    return (
      <article
        className={`group rounded-lg bg-charcoal-card border border-dark-border overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-[transform,border-color,box-shadow] duration-state-change ease-out-strong hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-card-hover ${className}`}
      >
        <button
          type="button"
          onClick={() => onSelect?.(item)}
          className="md:col-span-7 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-inset"
        >
          <div className="relative h-56 sm:h-72 md:h-full md:min-h-[320px] overflow-hidden border-b md:border-b-0 md:border-r border-dark-border bg-charcoal">
            <DemoImage
              imageKey={item.image}
              label={item.name}
              loading="lazy"
              fetchPriority="low"
              sizes="(max-width: 767px) 92vw, 56vw"
              onBroken={onBroken}
              className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-[1.03]"
            />
          </div>
        </button>

        <div className="md:col-span-5 p-5 sm:p-7 flex flex-col justify-between gap-5">
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between gap-3">
              <span className="font-label text-label-sm text-brand-orange font-semibold">
                {categoryLabel}
              </span>
              <span
                className={`inline-flex items-center justify-center w-5 h-5 rounded-sm border bg-pure-white shrink-0 ${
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

            <button
              type="button"
              onClick={() => onSelect?.(item)}
              className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <h3 className="font-headline text-[28px] sm:text-[32px] leading-tight text-pure-white group-hover:text-brand-orange transition-colors duration-state-change">
                {item.name}
              </h3>
              <p className="text-[16px] leading-relaxed text-cream mt-2">{item.description}</p>
            </button>
          </div>

          <div className="pt-4 border-t border-dark-border flex flex-wrap items-center gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] rounded-full bg-brand-orange text-charcoal font-bold px-5 py-2 font-label text-label-sm interactive-press hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
            >
              <WhatsAppIcon className="w-4 h-4 shrink-0" />
              <span>Ask on WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => onSelect?.(item)}
              className="inline-flex items-center justify-center min-h-[44px] rounded-full border border-dark-border bg-charcoal text-cream px-4 py-2 font-label text-label-sm interactive-press hover:border-brand-orange hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              Details
            </button>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      className={`group rounded-lg bg-charcoal-card border border-dark-border overflow-hidden flex flex-col justify-between transition-[transform,border-color,box-shadow] duration-state-change ease-out-strong hover:-translate-y-0.5 hover:border-brand-orange hover:shadow-card-hover ${className}`}
    >
      <button
        type="button"
        onClick={() => onSelect?.(item)}
        className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange focus-visible:ring-inset"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden border-b border-dark-border bg-charcoal">
          <DemoImage
            imageKey={item.image}
            label={item.name}
            loading="lazy"
            fetchPriority="low"
            sizes="(max-width: 639px) 92vw, (max-width: 1023px) 46vw, 30vw"
            onBroken={onBroken}
            className="w-full h-full object-cover transition-transform duration-surface-enter ease-out-strong group-hover:scale-[1.03]"
          />
          <span
            style={{ backgroundColor: 'rgba(22, 15, 13, 0.84)' }}
            className="absolute bottom-3 left-3 rounded-full border border-dark-border px-2.5 py-0.5 text-[12px] font-medium text-cream"
          >
            {categoryLabel}
          </span>
        </div>
      </button>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelect?.(item)}
          className="text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-title text-[20px] font-bold text-pure-white group-hover:text-brand-orange transition-colors duration-state-change leading-snug">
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
          <p className="text-[16px] leading-relaxed text-cream mt-2">{item.description}</p>
        </button>

        <div className="pt-3.5 border-t border-dark-border flex items-center justify-between gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 min-h-[44px] rounded-full bg-brand-orange text-charcoal font-bold px-4 py-2 font-label text-label-sm interactive-press hover:bg-brand-orange-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pure-white"
          >
            <WhatsAppIcon className="w-4 h-4 shrink-0" />
            <span>Ask on WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onSelect?.(item)}
            className="inline-flex items-center justify-center min-h-[44px] rounded-full border border-dark-border bg-charcoal px-4 py-2 font-label text-label-sm text-cream interactive-press hover:border-brand-orange hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
}
