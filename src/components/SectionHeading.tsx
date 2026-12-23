import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

interface SectionHeadingProps {
  readonly eyebrow?: string;
  readonly title: string;
  readonly description?: string;
  readonly action?: {
    readonly label: string;
    readonly href: string;
  };
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <p className="text-sm font-bold uppercase tracking-wider text-[#14583F]">
            {eyebrow}
          </p>
        ) : null}
        <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[#192E25] sm:text-3xl">
          {title}
        </h2>
        {description ? (
          <p className="text-base text-[#3B5247]">{description}</p>
        ) : null}
      </div>

      {action ? (
        <Link
          href={action.href}
          className="inline-flex min-h-[44px] shrink-0 items-center gap-2 self-start rounded-xl border border-[#14583F]/25 bg-[#FFFFFF] px-4 py-2 text-base font-semibold text-[#14583F] transition-colors hover:bg-[#EAF3EE] sm:self-auto"
        >
          <span>{action.label}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      ) : null}
    </div>
  );
}
