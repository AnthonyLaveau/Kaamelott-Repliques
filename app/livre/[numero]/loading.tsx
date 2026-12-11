import RetourLivres from "./RetourLivres";

export default function Loading() {
  return (
    <div className="space-y-4">
      <p role="status">Chargement de la fiche livre…</p>
      <RetourLivres />
    </div>
  );
}

