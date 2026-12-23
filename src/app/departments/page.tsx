import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPin } from 'lucide-react';
import { DEPARTMENTS } from '@/data/departments';
import { PageHeader } from '@/components/PageHeader';
import { DepartmentCard } from '@/components/DepartmentCard';
import { DisclosureBanner } from '@/components/DisclosureBanner';

export const metadata: Metadata = {
  title: 'Departments',
  description:
    'Editorial overview of Ashritha Supermarket’s six core grocery departments: Produce, Rice and pulses, Dairy, Cooking essentials, Snacks, and Home care.',
};

export default function DepartmentsPage() {
  return (
    <div className="space-y-12 pb-6">
      <PageHeader
        eyebrow="Six Core Departments"
        heading="Everyday essentials across six thoughtfully arranged aisles."
        lead="Explore the breadth and freshness of Ashritha Supermarket. This editorial showcase highlights what awaits inside our stores without product catalogues, pricing, or online ordering."
        action={{ label: 'Locate a physical store', href: '/stores/' }}
      />

      <div className="mx-auto max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <DisclosureBanner
          title="Editorial Department Overview"
          body="Department photography and copy shown here are illustrative placeholders pending verified brand imagery and approved descriptions from Ashritha Supermarket."
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {DEPARTMENTS.map((department) => (
            <DepartmentCard
              key={department.id}
              department={department}
              variant="detailed"
            />
          ))}
        </div>

        <section className="rounded-3xl border border-[#192E25]/12 bg-[#FFFFFF] p-7 sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="max-w-2xl space-y-2">
              <h2 className="font-heading text-2xl font-extrabold text-[#14583F]">
                Experience our aisles in person
              </h2>
              <p className="text-base text-[#3B5247]">
                Looking for the nearest Ashritha Supermarket location? View our informational Store Directory to preview branch cards and search by area.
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
