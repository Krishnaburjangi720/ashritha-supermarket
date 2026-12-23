import Link from 'next/link';
import { Clock, Compass, Info, MapPin, Store } from 'lucide-react';
import type { StoreEntry } from '@/data/stores';

interface StoreCardProps {
  readonly store: StoreEntry;
  readonly headingLevel?: 'h2' | 'h3';
}

export function StoreCard({ store, headingLevel = 'h2' }: StoreCardProps) {
  const HeadingTag = headingLevel;

  return (
    <article
      data-testid={`store-card-${store.id}`}
      className="flex flex-col justify-between gap-5 rounded-2xl border border-[#192E25]/14 bg-[#FFFFFF] p-6"
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <HeadingTag className="font-heading text-2xl font-extrabold text-[#14583F]">
                {store.name}
              </HeadingTag>
              {store.isSample ? (
                <span className="inline-flex items-center rounded-full bg-[#FFBF38] px-3 py-0.5 text-xs font-bold uppercase tracking-wide text-[#192E25]">
                  {store.sampleLabel}
                </span>
              ) : null}
            </div>
            <p className="inline-flex items-center gap-1.5 text-sm font-medium text-[#3B5247]">
              <MapPin className="h-4 w-4 text-[#14583F]" aria-hidden="true" />
              <span>{store.area}</span>
            </p>
          </div>
        </div>

        <p className="text-base text-[#192E25]">{store.summary}</p>

        <dl className="space-y-3 rounded-xl border border-[#192E25]/10 bg-[#FFFAEF] p-4 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#14583F]" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-[#192E25]">Address</dt>
              <dd className="text-[#3B5247]">{store.address ?? store.addressPlaceholder}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#14583F]" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-[#192E25]">Opening hours</dt>
              <dd className="text-[#3B5247]">{store.openingHours ?? store.hoursPlaceholder}</dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Store className="mt-0.5 h-4 w-4 shrink-0 text-[#14583F]" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-[#192E25]">In-store facilities</dt>
              <dd className="text-[#3B5247]">
                {store.facilities ? store.facilities.join(' · ') : store.facilitiesPlaceholder}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Compass className="mt-0.5 h-4 w-4 shrink-0 text-[#14583F]" aria-hidden="true" />
            <div>
              <dt className="font-semibold text-[#192E25]">Directions</dt>
              <dd className="text-[#3B5247]">
                {store.directionsUrl ? (
                  <a
                    href={store.directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="font-semibold text-[#14583F] underline underline-offset-2"
                  >
                    Open verified directions
                  </a>
                ) : (
                  store.directionsPlaceholder
                )}
              </dd>
            </div>
          </div>
        </dl>

        <ul className="space-y-1.5 text-sm text-[#3B5247]">
          {store.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#14583F]" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#192E25]/10 pt-4">
        <Link
          href="/departments/"
          className="inline-flex min-h-[44px] items-center text-base font-semibold text-[#14583F] hover:text-[#0F4631]"
        >
          View store departments
        </Link>
        <Link
          href="/contact/"
          className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/25 px-4 py-2 text-sm font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
        >
          Store assistance
        </Link>
      </div>
    </article>
  );
}
