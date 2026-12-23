import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Compass, HeartHandshake, MapPin, Sparkles } from 'lucide-react';
import { CORPORATE_INTRO, SITE_BRAND } from '@/data/site';
import { DEPARTMENTS } from '@/data/departments';
import { EXPERIENCE_PILLARS, KITCHEN_STORIES } from '@/data/experience';
import { SAMPLE_STORES } from '@/data/stores';
import { SectionHeading } from '@/components/SectionHeading';
import { DepartmentCard } from '@/components/DepartmentCard';
import { StoryCard } from '@/components/StoryCard';
import { StoreCard } from '@/components/StoreCard';

export const metadata: Metadata = {
  title: `${SITE_BRAND.name} | ${SITE_BRAND.groupIdentity}`,
  description: SITE_BRAND.description,
};

export default function HomePage() {
  return (
    <div className="space-y-16 pb-4 sm:space-y-20">
      <section className="border-b border-[#192E25]/10 bg-[#F5EEDB]/55">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 lg:px-8 lg:py-20">
          <div className="space-y-6">
            <p className="inline-flex items-center rounded-full bg-[#FFBF38] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#192E25]">
              {SITE_BRAND.groupIdentity}
            </p>

            <h1 className="font-heading text-4xl font-extrabold leading-[1.12] tracking-tight text-[#14583F] sm:text-5xl lg:text-[3.35rem]">
              {SITE_BRAND.headline}
            </h1>

            <p className="max-w-xl text-base text-[#192E25]/90 sm:text-lg">
              {SITE_BRAND.heroSupporting}
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <Link
                href="/stores/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14583F] px-6 py-3 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
              >
                <MapPin className="h-4 w-4 text-[#FFBF38]" aria-hidden="true" />
                <span>Find a store</span>
              </Link>

              <Link
                href="/departments/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#14583F]/30 bg-[#FFFFFF] px-6 py-3 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
              >
                <span>Explore departments</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <p className="text-sm text-[#3B5247]">
              Editorial brand preview featuring illustrative visuals and sample store entries until verified client details are supplied.
            </p>
          </div>

          <div className="overflow-hidden rounded-3xl border border-[#192E25]/12 bg-[#FFFFFF] p-2">
            <div className="aspect-[3/2] overflow-hidden rounded-2xl bg-[#F5EEDB]">
              <Image
                src={SITE_BRAND.heroImage.src}
                alt={SITE_BRAND.heroImage.alt}
                width={SITE_BRAND.heroImage.width}
                height={SITE_BRAND.heroImage.height}
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#192E25]/12 bg-[#FFFFFF] p-7 sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[1.35fr_1fr] lg:items-center">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-[#14583F]">
                {CORPORATE_INTRO.eyebrow}
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#192E25] sm:text-3xl">
                {CORPORATE_INTRO.heading}
              </h2>
              <p className="text-base text-[#3B5247]">{CORPORATE_INTRO.body}</p>
            </div>

            <div className="space-y-4 rounded-2xl border border-[#192E25]/10 bg-[#FFFAEF] p-6">
              <p className="font-heading text-lg font-bold text-[#14583F]">
                Editorial & Informational Brand Presence
              </p>
              <p className="text-sm text-[#3B5247]">{CORPORATE_INTRO.note}</p>
              <Link
                href="/about/"
                className="inline-flex min-h-[44px] items-center gap-2 text-base font-semibold text-[#14583F] hover:text-[#0F4631]"
              >
                <span>About Ashritha Supermarket</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Core Grocery Departments"
          title="Six everyday aisles, thoughtfully curated."
          description="Explore the breadth of our neighbourhood stores across fresh produce, kitchen grains, chilled dairy, cooking essentials, snacks, and home care."
          action={{ label: 'Explore all departments', href: '/departments/' }}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((department) => (
            <DepartmentCard key={department.id} department={department} variant="preview" />
          ))}
        </div>
      </section>

      <section className="border-y border-[#192E25]/10 bg-[#EAF3EE]/60 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="In-Store Experience"
            title="Designed for calm, dependable everyday visits."
            description="Illustrative brand pillars highlighting how store spaces welcome households (placeholder editorial messaging pending client verification)."
            action={{ label: 'See the store experience', href: '/experience/' }}
          />

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {EXPERIENCE_PILLARS.map((pillar) => (
              <article
                key={pillar.id}
                className="flex flex-col gap-3 rounded-2xl border border-[#192E25]/10 bg-[#FFFFFF] p-6"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF1CC] text-[#192E25]"
                >
                  <Sparkles className="h-5 w-5" />
                </span>
                <h3 className="font-heading text-lg font-bold text-[#14583F]">
                  {pillar.title}
                </h3>
                <p className="text-base text-[#3B5247]">{pillar.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Kitchen Inspiration"
          title="Stories from everyday family kitchens."
          description="Static editorial stories celebrating familiar home-cooked dishes and how our aisles connect naturally with daily meals."
          action={{ label: 'Read kitchen stories', href: '/experience/#kitchen-inspiration' }}
        />

        <div className="grid gap-6 md:grid-cols-3">
          {KITCHEN_STORIES.map((story) => (
            <StoryCard key={story.id} story={story} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Store Directory Preview"
          title="Locate an Ashritha Supermarket branch."
          description="Previewing fictional sample store entries (Demo Market A and Demo Market B) until verified addresses, hours, and map links are supplied."
          action={{ label: 'Open store directory', href: '/stores/' }}
        />

        <div className="grid gap-6 md:grid-cols-2">
          {SAMPLE_STORES.map((store) => (
            <StoreCard key={store.id} store={store} headingLevel="h3" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#14583F] bg-[#14583F] p-8 text-[#FFFAEF] sm:p-12">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div className="space-y-3">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FFBF38]">
                <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                <span>Visit Us & Store Support</span>
              </p>
              <h2 className="font-heading text-2xl font-extrabold text-[#FFFAEF] sm:text-3xl">
                Planning an in-store visit or looking for assistance?
              </h2>
              <p className="max-w-2xl text-base text-[#FFFAEF]/90">
                Browse our sample store directory or review our customer assistance page to see where verified phone numbers, support channels, and store directions will appear.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Link
                href="/contact/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#FFBF38] px-5 py-3 text-base font-bold text-[#192E25] transition-colors hover:bg-[#ffca5c] focus-visible:outline-[#FFFAEF]"
              >
                <span>Contact guidance</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/stores/"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#FFFAEF]/35 px-5 py-3 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#FFFAEF]/12 focus-visible:outline-[#FFBF38]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                <span>Find a store</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
