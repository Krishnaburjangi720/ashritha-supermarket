import { SITE_BRAND } from '@/data/site';

interface BrandMarkProps {
  readonly inverted?: boolean;
  readonly showGroupSubtitle?: boolean;
}

export function BrandMark({
  inverted = false,
  showGroupSubtitle = true,
}: BrandMarkProps) {
  const titleColor = inverted ? 'text-[#FFFAEF]' : 'text-[#14583F]';
  const subtitleColor = inverted ? 'text-[#FFFAEF]/85' : 'text-[#3B5247]';

  return (
    <span className="inline-flex min-w-0 items-center gap-2 sm:gap-3">
      <span
        aria-hidden="true"
        className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl ${
          inverted
            ? 'border border-[#FFFAEF]/20 bg-[#FFFAEF]/15 text-[#FFBF38]'
            : 'bg-[#14583F] text-[#FFFAEF]'
        }`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
          <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
          <circle cx="15.5" cy="8.5" r="1.5" fill="#FFBF38" stroke="none" />
        </svg>
      </span>
      <span className="flex min-w-0 flex-col leading-tight text-left">
        <span
          className={`font-heading truncate text-[15px] font-extrabold tracking-tight sm:text-xl ${titleColor}`}
        >
          {SITE_BRAND.name}
        </span>
        {showGroupSubtitle ? (
          <span className={`truncate text-[11px] font-medium tracking-wide sm:text-xs ${subtitleColor}`}>
            {SITE_BRAND.groupIdentity}
          </span>
        ) : null}
      </span>
    </span>
  );
}
