import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Department } from '@/data/departments';

interface DepartmentCardProps {
  readonly department: Department;
  readonly variant?: 'preview' | 'detailed';
}

export function DepartmentCard({
  department,
  variant = 'preview',
}: DepartmentCardProps) {
  const isDetailed = variant === 'detailed';

  return (
    <article
      id={isDetailed ? department.id : undefined}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF] transition-colors hover:border-[#14583F]/35"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[#F5EEDB]">
        <Image
          loading="eager"
          src={department.image.src}
          alt={department.image.alt}
          width={department.image.width}
          height={department.image.height}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="space-y-2.5">
          <h3 className="font-heading text-xl font-bold text-[#14583F]">
            {department.name}
          </h3>
          <p className="text-base text-[#3B5247]">
            {isDetailed
              ? department.editorialDescription
              : department.shortSummary}
          </p>

          {isDetailed ? (
            <ul className="space-y-1.5 pt-2 text-sm text-[#192E25]">
              {department.aisleHighlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFBF38]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        {!isDetailed ? (
          <div>
            <Link
              href={`/departments/#${department.id}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-semibold text-[#14583F] transition-colors hover:text-[#0F4631]"
            >
              <span>Explore {department.name.toLowerCase()}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
