import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import {
  EXPERIENCE_HERO,
  EXPERIENCE_PILLARS,
  KITCHEN_STORIES,
} from '@/data/experience';
import { PageHeader } from '@/components/PageHeader';
import { SectionHeading } from '@/components/SectionHeading';
import { DisclosureBanner } from '@/components/DisclosureBanner';
import { StoryCard } from '@/components/StoryCard';

export const metadata: Metadata = {
  title: 'In-Store Experience',
  description:
    'Discover the welcoming store atmosphere, quality approach, and everyday kitchen inspiration at Ashritha Supermarket.',
};

export default function ExperiencePage() {
  return (
    <div className="space-y-14 pb-6">
      <PageHeader
        eyebrow={EXPERIENCE_HERO.eyebrow}
        heading={EXPERIENCE_HERO.heading}
        lead={EXPERIENCE_HERO.lead}
        action={{ label: 'Plan a store visit', href: '/stores/' }}
      />

      <div className="mx-auto max-w-7xl space-y-14 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title="Illustrative Brand Storytelling"
          body={EXPERIENCE_HERO.note}
        />

        <section className="grid gap-8 rounded-3xl border border-[#192E25]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F5EEDB]">
            <Image
          loading="eager"
              src={EXPERIENCE_HERO.image.src}
              alt={EXPERIENCE_HERO.image.alt}
              width={EXPERIENCE_HERO.image.width}
              height={EXPERIENCE_HERO.image.height}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <p className="text-sm font-bold uppercase tracking-wider text-[#14583F]">
              Store Environment & Layout
            </p>
            <h2 className="font-heading text-2xl font-extrabold text-[#192E25] sm:text-3xl">
              Thoughtful aisles built around calm neighbourhood visits.
            </h2>
            <p className="text-base text-[#3B5247]">
              From wide, uncluttered walkways to clear section transitions between produce, dry staples, chilled dairy, and household essentials, our store layout helps households browse comfortably without hurry.
            </p>
            <p className="text-base text-[#3B5247]">
              As part of Ashritha Group, our priority is straightforward hospitality and welcoming stores that fit naturally into daily neighbourhood routines.
            </p>
            <div className="pt-2">
              <Link
                href="/departments/"
                className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#14583F] hover:text-[#0F4631]"
              >
                <span>Browse our six departments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section className="space-y-8">
          <SectionHeading
            eyebrow="Store Pillars"
            title="What shapes a visit to Ashritha Supermarket"
            description="Approved brand principles and placeholder standards awaiting client confirmation prior to live release."
          />

          <div className="grid gap-6 sm:grid-cols-2">
            {EXPERIENCE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex gap-4 rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF3EE] text-[#14583F]"
                >
                  <Sparkles className="h-5 w-5" />
                </span>
                <div className="space-y-1.5">
                  <h3 className="font-heading text-xl font-bold text-[#14583F]">
                    {pillar.title}
                  </h3>
                  <p className="text-base text-[#3B5247]">{pillar.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="kitchen-inspiration" className="space-y-8">
          <SectionHeading
            eyebrow="Everyday Kitchen Inspiration"
            title="Familiar home dishes connected to our aisles"
            description="Editorial storytelling celebrating timeless kitchen favourites — shared purely as warm culinary inspiration without checklists, quantities, or pricing."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {KITCHEN_STORIES.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-[#14583F]/20 bg-[#EAF3EE]/70 p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-heading text-2xl font-extrabold text-[#14583F]">
                Ready to visit a store near you?
              </h2>
              <p className="text-base text-[#192E25]">
                Open our Store Directory to search sample store cards by name or area and review available branch details.
              </p>
            </div>
            <Link
              href="/stores/"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-xl bg-[#14583F] px-6 py-3 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
            >
              <MapPin className="h-4 w-4 text-[#FFBF38]" aria-hidden="true" />
              <span>Find a store</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
