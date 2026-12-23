import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, HelpCircle, Mail, MapPin, Phone } from 'lucide-react';
import { CONTACT_CONTENT } from '@/data/site';
import { PageHeader } from '@/components/PageHeader';
import { DisclosureBanner } from '@/components/DisclosureBanner';
import { SectionHeading } from '@/components/SectionHeading';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Customer assistance guidance, in-store visit help topics, and verified contact placeholders for Ashritha Supermarket.',
};

const CHANNEL_ICONS = [Phone, Mail, MapPin] as const;

export default function ContactPage() {
  return (
    <div className="space-y-12 pb-6">
      <PageHeader
        eyebrow={CONTACT_CONTENT.eyebrow}
        heading={CONTACT_CONTENT.heading}
        lead={CONTACT_CONTENT.lead}
        action={{ label: 'Browse store directory', href: '/stores/' }}
      />

      <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title="Informational Support Guidance"
          body={CONTACT_CONTENT.informationalNotice}
        />

        <section className="space-y-6">
          <SectionHeading
            eyebrow="Contact Channels"
            title="Verified channels published upon client approval"
            description="Phone numbers, email addresses, and store directions links appear here only once officially confirmed by Ashritha Supermarket."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {CONTACT_CONTENT.channels.map((channel, index) => {
              const Icon = CHANNEL_ICONS[index] ?? HelpCircle;
              return (
                <article
                  key={channel.label}
                  className="flex flex-col gap-3 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#14583F]"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h2 className="font-heading text-xl font-bold text-[#14583F]">
                    {channel.label}
                  </h2>
                  <p className="inline-flex self-start rounded-lg bg-[#FFF1CC] px-3 py-1 text-xs font-bold text-[#192E25]">
                    {channel.status}
                  </p>
                  <p className="text-base text-[#3B5247]">{channel.detail}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <SectionHeading
            eyebrow="In-Store Help Topics"
            title="Common ways visitors prepare for a store visit"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {CONTACT_CONTENT.helpTopics.map((topic) => (
              <article
                key={topic.title}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6"
              >
                <div className="space-y-2">
                  <h3 className="font-heading text-xl font-bold text-[#192E25]">
                    {topic.title}
                  </h3>
                  <p className="text-base text-[#3B5247]">{topic.description}</p>
                </div>
                <Link
                  href={topic.href}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#14583F] hover:text-[#0F4631]"
                >
                  <span>{topic.cta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
