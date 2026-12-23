import Image from 'next/image';
import type { KitchenStory } from '@/data/experience';

interface StoryCardProps {
  readonly story: KitchenStory;
}

export function StoryCard({ story }: StoryCardProps) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-[#192E25]/12 bg-[#FFFFFF]">
      <div className="aspect-[16/10] w-full overflow-hidden bg-[#F5EEDB]">
        <Image
          loading="eager"
          src={story.image.src}
          alt={story.image.alt}
          width={story.image.width}
          height={story.image.height}
          className="h-full w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between gap-4 p-5 sm:p-6">
        <div className="space-y-2.5">
          <p className="text-xs font-bold uppercase tracking-wider text-[#14583F]">
            {story.subtitle}
          </p>
          <h3 className="font-heading text-xl font-bold text-[#192E25]">
            {story.title}
          </h3>
          <p className="text-base text-[#3B5247]">{story.story}</p>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-[#192E25]/10 pt-4">
          {story.connectedDepartments.map((dept) => (
            <span
              key={dept}
              className="inline-flex items-center rounded-full bg-[#EAF3EE] px-3 py-1 text-xs font-semibold text-[#14583F]"
            >
              {dept}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
