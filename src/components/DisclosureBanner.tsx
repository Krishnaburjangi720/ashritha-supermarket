import { Info } from 'lucide-react';

interface DisclosureBannerProps {
  readonly title: string;
  readonly body: string;
  readonly tone?: 'mango' | 'tomato';
}

export function DisclosureBanner({
  title,
  body,
  tone = 'mango',
}: DisclosureBannerProps) {
  const containerStyles =
    tone === 'tomato'
      ? 'border-[#B63824]/30 bg-[#FCECE9]'
      : 'border-[#FFBF38]/70 bg-[#FFF1CC]/70';

  const iconStyles =
    tone === 'tomato'
      ? 'bg-[#B63824] text-[#FFFAEF]'
      : 'bg-[#FFBF38] text-[#192E25]';

  return (
    <aside
      aria-label={title}
      className={`rounded-2xl border p-4 sm:p-5 ${containerStyles}`}
    >
      <div className="flex items-start gap-3.5">
        <span
          aria-hidden="true"
          className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconStyles}`}
        >
          <Info className="h-4 w-4" />
        </span>
        <div className="space-y-1">
          <p className="font-heading text-base font-bold text-[#192E25]">
            {title}
          </p>
          <p className="text-base text-[#192E25]/90">{body}</p>
        </div>
      </div>
    </aside>
  );
}
