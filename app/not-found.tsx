import Link from "next/link";

export default function NotFound() {
  return (
    <div>
      <h2>Cette page n'existe pas</h2>
      <p>La ressource demandée est introuvable</p>
      <img
        src="/404.jpg"
        alt="erreur 404 - Je me suis gourré"
        // width={400}
        // height={300}
      />
      <Link href="/">Retour à l'accueil</Link>
    </div>
  );
}
