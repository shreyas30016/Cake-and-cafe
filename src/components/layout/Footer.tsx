import { CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-dark-border pt-10 md:py-16 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src={SITE_ASSETS.logo.src}
            alt={SITE_ASSETS.logo.alt}
            width={SITE_ASSETS.logo.width}
            height={SITE_ASSETS.logo.height}
            loading="lazy"
            className="w-11 h-11 rounded-full object-cover bg-pure-white border border-brand-orange shrink-0"
          />
          <div>
            <p className="font-headline text-headline-md text-pure-white leading-none">
              {CONTACT.brandName}
            </p>
            <p className="text-[16px] text-cream mt-1">
              {CONTACT.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-label-lg">
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="min-h-[44px] inline-flex items-center text-cream hover:text-brand-orange transition-colors duration-state-change"
          >
            {CONTACT.instagramHandle}
          </a>
          <a
            href={CONTACT.phoneHref}
            className="min-h-[44px] inline-flex items-center text-brand-orange hover:text-cream transition-colors duration-state-change"
          >
            Call: {CONTACT.phoneDisplay}
          </a>
          <span className="text-cream text-body-sm font-normal">
            {SITE.footer.credit}
          </span>
        </div>
      </div>
    </footer>
  );
}
