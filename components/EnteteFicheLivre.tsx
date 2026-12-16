import RetourCatalogue from "./RetourCatalogue";

export default function EnteteFicheLivre({ titre, compteurs }: { titre: string; compteurs?: string }) {
  return (
    <header className="flex flex-col gap-4 border-b border-secondary pb-8 md:flex-row md:items-end md:justify-between md:gap-6 lg:pb-12">
      <div className="space-y-2">
        <h1 className="text-[2rem] leading-tight md:text-5xl">{titre}</h1>
        <p className="text-pretty lg:text-lg">Retrouvez les répliques de ce livre, regroupées par personnage.</p>
        {compteurs && <p className="text-xs font-semibold text-muted tabular-nums">{compteurs}</p>}
      </div>
      <RetourCatalogue catalogue="livre" />
    </header>
  );
}
