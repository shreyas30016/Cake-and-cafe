import { CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-dark-border py-10 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-gutter-md md:px-gutter-xl flex flex-wrap items-center justify-between gap-6">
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
            <p className="font-headline text-headline-md text-pure-white leading-none uppercase">
              {CONTACT.brandName}
            </p>
            <p className="font-script text-title-md text-brand-orange">
              {CONTACT.tagline}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-label text-label-lg">
          <a
            href={CONTACT.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="text-cream hover:text-brand-orange transition-colors duration-state-change"
          >
            {CONTACT.instagramHandle}
          </a>
          <a
            href={CONTACT.phoneHref}
            className="text-brand-orange hover:text-cream transition-colors duration-state-change"
          >
            Call: {CONTACT.phoneDisplay}
          </a>
          <span className="text-cream/85 text-body-sm font-normal">
            {SITE.footer.credit}
          </span>
        </div>
      </div>
    </footer>
  );
}
