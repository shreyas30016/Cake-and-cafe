import { SITE } from '../../data/site';

export function OfferBanner() {
  return (
    <div
      role="region"
      aria-label="Cafe delivery notice"
      className="hidden md:flex bg-brand-orange text-charcoal px-5 py-2 items-center justify-center text-center"
    >
      <span className="font-label text-label-lg">{SITE.announcementDesktop}</span>
    </div>
  );
}
