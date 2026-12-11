import RetourLivres from "./RetourLivres";

export default function NotFound() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl">Livre introuvable</h1>
      <RetourLivres />
    </div>
  );
}

