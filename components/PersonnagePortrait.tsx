"use client";

import Image from "next/image";

export default function PersonnagePortrait({
  nom,
  sizes,
  className,
  eager = false,
}: {
  nom: string;
  sizes: string;
  className: string;
  eager?: boolean;
}) {
  const slug = encodeURIComponent(nom);

  return (
    <div className={`rounded-sm border-2 border-secondary bg-background p-1 ${className}`}>
      <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-sm border border-primary bg-panel">
        <svg aria-hidden="true" viewBox="0 0 64 64" className="w-1/2 fill-muted opacity-50">
          <circle cx="32" cy="21" r="11" />
          <path d="M10 56a22 22 0 0 1 44 0z" />
        </svg>
        <Image
          key={slug}
          fill
          sizes={sizes}
          src={`https://kaamelott.chaudie.re/api/personnage/${slug}/pic`}
          alt=""
          loading={eager ? "eager" : "lazy"}
          className="object-cover"
          ref={(img) => { if (img?.complete && !img.naturalWidth) img.hidden = true; }}
          onError={(event) => { event.currentTarget.hidden = true; }}
        />
      </div>
    </div>
  );
}
