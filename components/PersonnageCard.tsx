"use client";

import Image from "next/image";
import Link from "next/link";

export default function PersonnageCard({ nom, total }: { nom: string; total: number }) {
  const slug = encodeURIComponent(nom);
  return (
    <Link aria-label={nom} href={`/personnage/${slug}`} className="flex h-full min-w-0 flex-col items-center gap-2 rounded-sm border-2 border-secondary bg-[#FCEFD7] p-2 text-center transition-colors hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
      <div className="w-full rounded-sm border-2 border-secondary bg-background p-1">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-sm border border-primary bg-panel">
          <svg aria-hidden="true" viewBox="0 0 64 64" className="w-1/2 fill-muted opacity-50">
            <circle cx="32" cy="21" r="11" /><path d="M10 56a22 22 0 0 1 44 0z" />
          </svg>
          <Image fill sizes="(max-width: 288px) 100vw, (max-width: 767px) 50vw, (max-width: 1023px) 25vw, (max-width: 1279px) 16.67vw, 192px" key={slug} src={`https://kaamelott.chaudie.re/api/personnage/${slug}/pic`} alt="" loading="lazy"
            className="absolute inset-0 size-full object-cover"
            ref={(img) => { if (img?.complete && !img.naturalWidth) img.hidden = true; }}
            onError={(event) => { event.currentTarget.hidden = true; }} />
        </div>
      </div>
      <div className="w-full pb-1">
        <div className="flex min-h-[var(--name-height,2.5em)] items-center justify-center">
          <h2 className="font-body text-lg leading-tight [overflow-wrap:anywhere]">{nom}</h2>
        </div>
        <p className="text-sm text-muted">{total} {total === 1 ? "réplique" : "répliques"}</p>
      </div>
    </Link>
  );
}




