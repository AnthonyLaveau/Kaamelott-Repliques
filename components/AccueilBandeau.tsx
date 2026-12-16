import Image from "next/image";
import tableRonde from "@/public/header-home-kaamelott-replique.webp";
import AccueilRepliqueDuMoment from "./AccueilRepliqueDuMoment";
import IconeAccueil from "./IconeAccueil";
import Link from "next/link";

export default function AccueilBandeau() {
  return (
    <section
      aria-labelledby="titre-accueil"
      className="flex flex-col gap-6 border-b border-secondary pt-2 pb-8 lg:flex-row lg:gap-8 lg:pt-6 lg:pb-12"
    >
      <div className="space-y-4 md:order-1 lg:min-w-0 lg:flex-1 lg:self-center">
        <p className="text-xs font-semibold tracking-widest text-[#775A19] uppercase">
          Chroniques de Logres
        </p>
        <h1
          id="titre-accueil"
          className="text-[2rem] leading-tight text-balance md:text-5xl"
        >
          Les Répliques de la Table Ronde
        </h1>
        <p className="max-w-prose text-pretty md:text-lg">
          <span className="md:hidden">
            Retrouvez les tirades cultes de Kaamelott, classées par chevalier et
            par Livre.
          </span>
          <span className="hidden md:inline">
            Retrouvez les tirades les plus cultes de Kaamelott, classées par
            chevalier et par Livre, dans leur écrin de parchemin.
          </span>
        </p>
        <nav
          aria-label="Explorer les répliques"
          className="flex flex-col gap-2 md:flex-row md:flex-wrap md:gap-4"
        >
          <Link
            href="/personnage"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-secondary bg-primary px-6 py-2 font-semibold text-[#FCEFD7] hover:bg-[#601315]"
          >
            <IconeAccueil nom="personnages" className="size-5 shrink-0" />
            Par personnage
          </Link>
          <Link
            href="/livre"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-sm border border-primary bg-panel px-6 py-2 font-semibold text-primary hover:underline"
          >
            <IconeAccueil nom="livre" className="size-5 shrink-0" />
            Par livre
          </Link>
        </nav>
      </div>
      <div className="contents lg:order-2 lg:flex lg:min-w-0 lg:flex-1 lg:flex-col lg:gap-4">
        <div className="rounded-sm border-2 border-secondary bg-panel p-1 order-first md:order-2 md:p-2 lg:order-none">
          <Image
            src={tableRonde}
            alt="La Table Ronde de Kaamelott éclairée à la bougie"
            sizes="(min-width: 1280px) 600px, (min-width: 1024px) 50vw, 100vw"
            preload
            className="h-48 w-full rounded-sm border border-primary object-cover md:h-72"
          />
        </div>
        <div id="citation-honneur" className="order-3 lg:order-none">
          <AccueilRepliqueDuMoment />
        </div>
      </div>
    </section>
  );
}
