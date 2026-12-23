import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ABOUT_CONTENT } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { DisclosureBanner } from '@/components/DisclosureBanner';

export const metadata: Metadata = {
  title: 'About',
  description:
    'Learn about Ashritha Supermarket, part of Ashritha Group, our brand purpose, grocery departments, and welcoming store experience.',
};

export default function AboutPage() {
  return (
    <div className="space-y-12 pb-6">
      <PageHeader
        eyebrow={ABOUT_CONTENT.eyebrow}
        heading={ABOUT_CONTENT.heading}
        lead={ABOUT_CONTENT.lead}
        action={{ label: 'Explore our departments', href: '/departments/' }}
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title="Corporate Copy Pending Client Verification"
          body={ABOUT_CONTENT.pendingNote}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {ABOUT_CONTENT.sections.map((section) => (
            <article
              key={section.title}
              className="space-y-3 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6"
            >
              <h2 className="font-heading text-xl font-bold text-[#14583F]">
                {section.title}
              </h2>
              <p className="text-base text-[#3B5247]">{section.body}</p>
            </article>
          ))}
        </div>

        <section className="rounded-3xl border border-[#192E25]/12 bg-[#FFFFFF] p-7 sm:p-10">
          <div className="space-y-4">
            <h2 className="font-heading text-2xl font-extrabold text-[#192E25]">
              Continue exploring Ashritha Supermarket
            </h2>
            <p className="max-w-2xl text-base text-[#3B5247]">
              Discover our six grocery aisles, review how our stores welcome visitors, locate a sample branch, or read our informational privacy disclosure.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/experience/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14583F] px-5 py-2.5 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
              >
                <span>In-store experience</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/stores/"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/30 px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
              >
                Store directory
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/30 px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
              >
                Contact assistance
              </Link>
              <Link
                href="/privacy/"
                className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/30 px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
              >
                Privacy notice
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
