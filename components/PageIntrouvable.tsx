import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import illustration from "@/public/404.jpg";

export default function PageIntrouvable({
  titre = "Cette page n’existe pas",
  retour,
}: {
  titre?: string;
  retour?: ReactNode;
}) {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl">{titre}</h1>
      <p>La ressource demandée est introuvable.</p>
      <Image
        src={illustration}
        alt="Je me suis gourré"
        unoptimized
        loading="eager"
        className="h-auto max-w-full"
      />
      {retour ?? <Link href="/">Retour à l’accueil</Link>}
    </div>
  );
}
