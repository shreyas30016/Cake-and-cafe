import { SITE } from '../../data/site';

export function OfferBanner() {
  return (
    <div
      role="region"
      aria-label="Cafe delivery notice"
      className="bg-brand-orange text-charcoal px-gutter-md md:px-gutter-lg py-1.5 md:py-2 flex items-center justify-center text-center"
    >
      <span className="font-label text-label-sm md:hidden">
        {SITE.announcementMobile}
      </span>
      <span className="hidden md:inline font-label text-label-lg">
        {SITE.announcementDesktop}
      </span>
    </div>
  );
}
