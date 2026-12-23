'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { RotateCcw, Search, Store } from 'lucide-react';
import type { StoreEntry } from '@/data/stores';
import {
  ALL_AREAS_VALUE,
  filterStores,
  getUniqueAreas,
} from '@/lib/stores';
import { StoreCard } from '@/components/StoreCard';

interface StoreDirectoryClientProps {
  readonly stores: readonly StoreEntry[];
}

export function StoreDirectoryClient({ stores }: StoreDirectoryClientProps) {
  const [query, setQuery] = useState('');
  const [selectedArea, setSelectedArea] = useState(ALL_AREAS_VALUE);

  const areas = useMemo(() => getUniqueAreas(stores), [stores]);

  const filteredStores = useMemo(
    () => filterStores(stores, query, selectedArea),
    [stores, query, selectedArea],
  );

  const hasActiveFilter =
    query.trim().length > 0 || selectedArea !== ALL_AREAS_VALUE;

  const resetFilters = () => {
    setQuery('');
    setSelectedArea(ALL_AREAS_VALUE);
  };

  return (
    <div className="space-y-8">
      <div
        role="search"
        aria-label="Filter sample store directory"
        className="rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-5 sm:p-6"
      >
        <div className="grid gap-4 md:grid-cols-[1.4fr_1fr_auto] md:items-end">
          <div className="space-y-1.5">
            <label
              htmlFor="store-search-input"
              className="block text-sm font-bold text-[#192E25]"
            >
              Search by store name or area
            </label>
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#3B5247]"
              />
              <input
                id="store-search-input"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Try Demo Market A or North"
                className="min-h-[44px] w-full rounded-xl border border-[#192E25]/22 bg-[#FFFAEF] pl-10 pr-4 text-base text-[#192E25] placeholder:text-[#3B5247]/70 focus:border-[#14583F]"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="store-area-select"
              className="block text-sm font-bold text-[#192E25]"
            >
              Filter by local area
            </label>
            <select
              id="store-area-select"
              value={selectedArea}
              onChange={(event) => setSelectedArea(event.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[#192E25]/22 bg-[#FFFAEF] px-3.5 text-base text-[#192E25] focus:border-[#14583F]"
            >
              <option value={ALL_AREAS_VALUE}>All sample areas</option>
              {areas.map((area) => (
                <option key={area} value={area}>
                  {area}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center">
            <button
              type="button"
              onClick={resetFilters}
              disabled={!hasActiveFilter}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#192E25]/20 bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#192E25] transition-colors hover:bg-[#EAF3EE] disabled:cursor-not-allowed disabled:opacity-50 md:w-auto"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Clear filters</span>
            </button>
          </div>
        </div>

        <p
          aria-live="polite"
          className="mt-4 border-t border-[#192E25]/10 pt-3 text-sm font-medium text-[#3B5247]"
        >
          Showing {filteredStores.length} of {stores.length} sample stores
        </p>
      </div>

      {filteredStores.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      ) : (
        <div
          role="status"
          className="rounded-2xl border border-[#B63824]/30 bg-[#FCECE9] p-8 text-center"
        >
          <div className="mx-auto max-w-md space-y-4">
            <span
              aria-hidden="true"
              className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#B63824] text-[#FFFAEF]"
            >
              <Store className="h-6 w-6" />
            </span>
            <div className="space-y-2">
              <h2 className="font-heading text-2xl font-extrabold text-[#192E25]">
                No matching sample stores found
              </h2>
              <p className="text-base text-[#192E25]/90">
                No sample stores matched your current search or local area filter. Try clearing the filters to see both Demo Market A and Demo Market B, or reach out via our Contact guidance page.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14583F] px-5 py-2.5 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Show all sample stores</span>
              </button>
              <Link
                href="/contact/"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/30 bg-[#FFFFFF] px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
              >
                Store assistance
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
