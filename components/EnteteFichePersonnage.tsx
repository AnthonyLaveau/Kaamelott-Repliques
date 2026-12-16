import PersonnagePortrait from "./PersonnagePortrait";
import RetourCatalogue from "./RetourCatalogue";

export default function EnteteFichePersonnage({ nom, compteurs }: { nom: string; compteurs?: string }) {
  return (
    <header className="flex flex-col gap-4 border-b border-secondary pb-6 md:flex-row md:items-center md:justify-between md:gap-6 lg:pb-8">
      <div className="flex min-w-0 items-center gap-4 md:gap-6">
        <PersonnagePortrait
          nom={nom}
          sizes="(min-width: 1024px) 112px, (min-width: 768px) 96px, 80px"
          className="w-20 shrink-0 md:w-24 lg:w-28"
          eager
        />
        <div className="min-w-0">
          <h1 className="text-[2rem] leading-tight [overflow-wrap:anywhere] md:text-5xl">
            {nom}
          </h1>
          {compteurs && <p className="mt-2 text-sm text-muted">{compteurs}</p>}
        </div>
      </div>
      <RetourCatalogue catalogue="personnage" />
    </header>
  );
}
