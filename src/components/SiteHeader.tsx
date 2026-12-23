'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, X } from 'lucide-react';
import { PRIMARY_NAV, SITE_BRAND } from '@/data/site';
import { isNavLinkActive } from '@/lib/navigation';
import { BrandMark } from '@/components/BrandMark';

export function SiteHeader() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenForPath(null);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  const toggleMenu = () => {
    setOpenForPath((current) => (current === pathname ? null : pathname));
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#192E25]/12 bg-[#FFFAEF]/95 backdrop-blur-sm">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:inline-flex focus:min-h-[44px] focus:items-center focus:rounded-lg focus:bg-[#14583F] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#FFFAEF]"
      >
        Skip to main content
      </a>

      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label={`${SITE_BRAND.name} — ${SITE_BRAND.groupIdentity}, Home`}
          onClick={() => setOpenForPath(null)}
          className="inline-flex min-h-[44px] min-w-0 items-center rounded-xl py-1 pr-1 transition-opacity hover:opacity-90 sm:pr-2"
        >
          <BrandMark />
        </Link>

        {/* Desktop primary navigation (6 links) */}
        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV.map((item) => {
            const active = isNavLinkActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`inline-flex min-h-[44px] items-center rounded-lg px-3.5 py-2 text-base font-medium transition-colors ${
                  active
                    ? 'bg-[#14583F] text-[#FFFAEF]'
                    : 'text-[#192E25] hover:bg-[#EAF3EE] hover:text-[#14583F]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile/tablet controls: visible Stores shortcut + accessible menu toggle */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 lg:hidden">
          <Link
            href="/stores/"
            onClick={() => setOpenForPath(null)}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#14583F] px-3 py-2 text-sm font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631] sm:px-3.5"
          >
            <MapPin className="h-4 w-4 shrink-0 text-[#FFBF38]" aria-hidden="true" />
            <span>Stores</span>
          </Link>

          <button
            ref={toggleButtonRef}
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-panel"
            aria-label="Toggle navigation menu"
            onClick={toggleMenu}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl border border-[#192E25]/18 bg-[#FFFFFF] text-[#192E25] transition-colors hover:bg-[#EAF3EE] hover:text-[#14583F]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation-panel"
          aria-label="Mobile navigation"
          className="border-t border-[#192E25]/12 bg-[#FFFAEF] px-4 py-4 sm:px-6 lg:hidden"
        >
          <ul className="flex flex-col gap-1.5">
            {PRIMARY_NAV.map((item) => {
              const active = isNavLinkActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    onClick={() => setOpenForPath(null)}
                    className={`flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-medium transition-colors ${
                      active
                        ? 'bg-[#14583F] text-[#FFFAEF]'
                        : 'text-[#192E25] hover:bg-[#EAF3EE] hover:text-[#14583F]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
