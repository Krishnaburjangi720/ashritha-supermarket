import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page Not Found',
  description: 'The requested Ashritha Supermarket page could not be found.',
};

export default function NotFoundPage() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="rounded-3xl border border-[#B63824]/25 bg-[#FFFFFF] p-8 text-center sm:p-12">
        <p className="inline-flex items-center rounded-full bg-[#FCECE9] px-4 py-1 text-xs font-bold uppercase tracking-wider text-[#B63824]">
          404 — Page Not Found
        </p>

        <h1 className="mt-4 font-heading text-3xl font-extrabold text-[#14583F] sm:text-4xl">
          We couldn’t find that page.
        </h1>

        <p className="mx-auto mt-3 max-w-xl text-base text-[#3B5247]">
          The page you visited may have moved or the web address may be mistyped. Explore our departments or locate a store from the links below.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14583F] px-5 py-2.5 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/stores/"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#14583F]/30 bg-[#FFFFFF] px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
          >
            <MapPin className="h-4 w-4" aria-hidden="true" />
            <span>Find a store</span>
          </Link>
          <Link
            href="/departments/"
            className="inline-flex min-h-[44px] items-center rounded-xl border border-[#14583F]/30 bg-[#FFFFFF] px-5 py-2.5 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE]"
          >
            Explore departments
          </Link>
        </div>
      </div>
    </section>
  );
}
