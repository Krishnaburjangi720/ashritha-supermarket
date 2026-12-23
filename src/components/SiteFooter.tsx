import Link from 'next/link';
import { FOOTER_NAV, SITE_BRAND } from '@/data/site';
import { BrandMark } from '@/components/BrandMark';

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-[#14583F] bg-[#14583F] text-[#FFFAEF]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.35fr_1fr]">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center rounded-xl focus-visible:outline-[#FFBF38]"
            >
              <BrandMark inverted />
            </Link>
            <p className="max-w-md text-base text-[#FFFAEF]/90">
              {SITE_BRAND.description}
            </p>
            <p className="inline-flex items-center rounded-full bg-[#FFFAEF]/12 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-[#FFBF38]">
              {SITE_BRAND.groupIdentity}
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="font-heading text-lg font-bold text-[#FFFAEF]">
              Explore
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="grid grid-cols-2 gap-x-4 gap-y-1 sm:grid-cols-3">
                {FOOTER_NAV.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center rounded-lg px-2 text-base font-medium text-[#FFFAEF]/90 transition-colors hover:bg-[#FFFAEF]/10 hover:text-[#FFBF38] focus-visible:outline-[#FFBF38]"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#FFFAEF]/18 pt-6 text-sm text-[#FFFAEF]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            {SITE_BRAND.name} · {SITE_BRAND.groupIdentity}
          </p>
          <p>
            Static informational brand website with sample store entries and illustrative visuals pending client verification.
          </p>
        </div>
      </div>
    </footer>
  );
}
