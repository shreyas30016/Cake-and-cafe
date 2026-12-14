import { CONTACT } from '../../data/contact';

export function OfferBanner() {
  return (
    <div
      role="region"
      aria-label="Cafe delivery notice"
      className="hidden md:flex bg-brand-orange text-charcoal px-5 py-1.5 items-center justify-center text-center text-[13px] font-semibold"
    >
      <span>
        Fresh Custom Cakes &amp; Home Delivery in {CONTACT.city} · Order on WhatsApp or Call{' '}
        <a href={CONTACT.phoneHref} className="underline font-bold">
          {CONTACT.phoneDisplay}
        </a>
      </span>
    </div>
  );
}
