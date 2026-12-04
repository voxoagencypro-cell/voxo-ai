import Image from "next/image";
import { Button } from "@/components/ui/button";
import { InnerPage } from "@/components/inner-page";
import { PhotoWithCredit } from "@/components/photo-with-credit";
import { VoxoIllustration } from "@/components/voxo-illustration";
import type { MarketingPhoto } from "@/lib/marketing-images";
import {
  VOXO_ILLUSTRATIONS,
  type VoxoIllustrationKey,
} from "@/lib/voxo-marketing-assets";

export type ServiceSection = {
  title: string;
  difficulty: string;
  solution: string;
  benefit: string;
  id?: string;
};

export function ServicePage({
  locale,
  eyebrow,
  title,
  intro,
  sections,
  photo,
  illustration,
  teamPhotoSrc,
}: {
  locale: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: ServiceSection[];
  photo?: MarketingPhoto;
  illustration?: VoxoIllustrationKey;
  teamPhotoSrc?: string;
}) {
  return (
    <InnerPage locale={locale} eyebrow={eyebrow} title={title} text={intro}>
      {teamPhotoSrc ? (
        <figure className="mb-10 sm:mb-12">
          <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-white/10 sm:aspect-[2.4/1]">
            <Image
              src={teamPhotoSrc}
              alt="Équipe VOXO AI"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1024px"
            />
          </div>
        </figure>
      ) : illustration ? (
        <VoxoIllustration
          asset={VOXO_ILLUSTRATIONS[illustration]}
          hero
          className="mb-10 sm:mb-12"
        />
      ) : photo ? (
        <PhotoWithCredit
          photo={photo}
          hero
          className="mb-10 sm:mb-12"
          aspect="aspect-[21/9] sm:aspect-[2.4/1]"
        />
      ) : null}

      <div className="space-y-6">
        {sections.map((section) => (
          <article
            key={section.title}
            id={section.id}
            className="voxo-card scroll-mt-28 p-5 sm:p-7"
          >
            <h2 className="text-lg font-semibold text-white sm:text-xl">
              {section.title}
            </h2>
            <dl className="mt-4 space-y-4 text-sm leading-6">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Difficulté
                </dt>
                <dd className="mt-1 text-zinc-300">{section.difficulty}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-brand-300">
                  Solution VOXO AI
                </dt>
                <dd className="mt-1 text-zinc-300">{section.solution}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wide text-zinc-500">
                  Intérêt pour votre entreprise
                </dt>
                <dd className="mt-1 text-zinc-400">{section.benefit}</dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap gap-3 sm:mt-12">
        <Button href={`/${locale}/demo`} className="h-11 px-7 sm:h-12 sm:px-8">
          Réserver une démo gratuite
        </Button>
        <Button
          href={`/${locale}/contact`}
          variant="outline"
          className="h-11 px-7 sm:h-12 sm:px-8"
        >
          Contact
        </Button>
      </div>
    </InnerPage>
  );
}
