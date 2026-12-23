import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';
import { PRIVACY_CONTENT } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { DisclosureBanner } from '@/components/DisclosureBanner';

export const metadata: Metadata = {
  title: 'Privacy Notice (Draft)',
  description:
    'Draft informational privacy notice for the static Ashritha Supermarket brand website: no personal data collection, no shopping-list storage, and no tracking.',
};

export default function PrivacyPage() {
  return (
    <div className="space-y-12 pb-6">
      <PageHeader
        eyebrow={PRIVACY_CONTENT.eyebrow}
        heading={PRIVACY_CONTENT.heading}
        lead={PRIVACY_CONTENT.lead}
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title="Draft Policy — Subject to Client Approval"
          body={PRIVACY_CONTENT.draftBanner}
          tone="tomato"
        />

        <div className="grid gap-6 md:grid-cols-2">
          {PRIVACY_CONTENT.commitments.map((item) => (
            <article
              key={item.title}
              className="flex gap-4 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#14583F]"
              >
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div className="space-y-2">
                <h2 className="font-heading text-xl font-bold text-[#14583F]">
                  {item.title}
                </h2>
                <p className="text-base text-[#3B5247]">{item.body}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-base text-[#3B5247]">{PRIVACY_CONTENT.verificationFooter}</p>
          <Link
            href="/contact/"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-xl bg-[#14583F] px-5 py-2.5 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
          >
            Contact guidance
          </Link>
        </div>
      </div>
    </div>
  );
}
