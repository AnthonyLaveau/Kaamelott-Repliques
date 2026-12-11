import RetourLivres from "@/components/RetourLivres";

export default function LivreIntrouvable() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl">Livre introuvable</h1>
      <RetourLivres />
    </div>
  );
}
