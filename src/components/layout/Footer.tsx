import { Instagram, Phone } from 'lucide-react';
import { CONTACT } from '../../data/contact';
import { SITE_ASSETS } from '../../data/images';
import { SITE } from '../../data/site';

export function Footer() {
  return (
    <footer className="bg-charcoal text-cream border-t border-dark-border pt-12 md:pt-16 pb-[calc(5.25rem+env(safe-area-inset-bottom))] md:pb-12">
      <div className="max-w-[1200px] mx-auto px-5 md:px-6 flex flex-col gap-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Column 1: Brand & Story */}
          <div className="md:col-span-5 flex flex-col gap-3">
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
                <p className="font-script text-[20px] text-brand-orange mt-1 leading-none">
                  {CONTACT.tagline}
                </p>
              </div>
            </div>
            <p className="text-[15px] text-cream max-w-sm leading-relaxed">
              Fresh cakes, desserts, burgers, shakes, and warm evenings in {CONTACT.city}. Home delivery available.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="md:col-span-3 flex flex-col gap-2">
            <span className="font-label text-label-sm text-brand-orange">Explore</span>
            <nav aria-label="Footer navigation" className="flex flex-col">
              {SITE.navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="min-h-[44px] inline-flex items-center text-[15px] text-cream hover:text-pure-white transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Column 3: Direct Contact & Branches */}
          <div className="md:col-span-4 flex flex-col gap-2">
            <span className="font-label text-label-sm text-brand-orange">Connect</span>
            <a
              href={CONTACT.phoneHref}
              className="min-h-[44px] inline-flex items-center gap-2 text-[15px] font-semibold text-pure-white hover:text-brand-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <Phone className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>Call {CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CONTACT.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 text-[15px] text-cream hover:text-brand-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <Instagram className="w-4 h-4 text-brand-orange shrink-0" aria-hidden="true" />
              <span>{CONTACT.instagramHandle}</span>
            </a>
            <a
              href={CONTACT.kudalBranchUrl}
              target="_blank"
              rel="noreferrer"
              className="min-h-[44px] inline-flex items-center gap-2 text-[15px] text-cream hover:text-brand-orange transition-colors duration-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-sm"
            >
              <Instagram className="w-4 h-4 text-deep-brick shrink-0" aria-hidden="true" />
              <span>Kudal Branch: {CONTACT.kudalBranchHandle}</span>
            </a>
          </div>
        </div>

        <div className="pt-6 border-t border-dark-border flex flex-wrap items-center justify-between gap-3 text-[14px] text-cream">
          <span>{CONTACT.brandName}</span>
          <span>{SITE.footer.credit}</span>
        </div>
      </div>
    </footer>
  );
}
