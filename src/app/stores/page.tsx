import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DIRECTORY_NOTICE, SAMPLE_STORES } from '@/data/stores';
import { PageHeader } from '@/components/PageHeader';
import { DisclosureBanner } from '@/components/DisclosureBanner';
import { StoreDirectoryClient } from '@/components/StoreDirectoryClient';

export const metadata: Metadata = {
  title: 'Store Directory',
  description:
    'Search and filter the Ashritha Supermarket informational store directory. Currently featuring fictional sample entries Demo Market A and Demo Market B.',
};

export default function StoresPage() {
  return (
    <div className="space-y-10 pb-6">
      <PageHeader
        eyebrow="Informational Directory"
        heading="Find an Ashritha Supermarket store"
        lead="Search by branch name or filter by local area to preview our store directory layout."
      />

      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title={DIRECTORY_NOTICE.title}
          body={DIRECTORY_NOTICE.body}
        />

        <StoreDirectoryClient stores={SAMPLE_STORES} />

        <section className="rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6 sm:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h2 className="font-heading text-xl font-bold text-[#14583F]">
                Need assistance before visiting?
              </h2>
              <p className="text-base text-[#3B5247]">
                Review our customer assistance and visit-support guidance on the Contact page.
              </p>
            </div>
            <Link
              href="/contact/"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl border border-[#14583F]/30 px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
            >
              <span>Go to Contact & Assistance</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
