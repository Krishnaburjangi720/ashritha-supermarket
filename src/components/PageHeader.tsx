import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface PageHeaderProps {
  readonly eyebrow?: string;
  readonly heading: string;
  readonly lead: string;
  readonly action?: {
    readonly label: string;
    readonly href: string;
  };
}

export function PageHeader({ eyebrow, heading, lead, action }: PageHeaderProps) {
  return (
    <section className="border-b border-[#192E25]/10 bg-[#F5EEDB]/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="max-w-3xl space-y-4">
          {eyebrow ? (
            <p className="inline-flex items-center rounded-full bg-[#FFBF38] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#192E25]">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-[#14583F] sm:text-4xl lg:text-5xl">
            {heading}
          </h1>
          <p className="text-base text-[#3B5247] sm:text-lg">{lead}</p>
          {action ? (
            <div className="pt-2">
              <Link
                href={action.href}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#14583F] px-5 py-2.5 text-base font-semibold text-[#FFFAEF] transition-colors hover:bg-[#0F4631]"
              >
                <span>{action.label}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
