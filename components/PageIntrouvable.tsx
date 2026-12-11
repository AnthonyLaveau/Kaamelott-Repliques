import Image from "next/image";
import Link from "next/link";
import illustration from "@/public/404.jpg";

export default function PageIntrouvable() {
  return (
    <div className="space-y-4">
      <h1>Cette page n’existe pas</h1>
      <p>La ressource demandée est introuvable.</p>
      <Image src={illustration} alt="" className="h-auto max-w-full" />
      <Link href="/">Retour à l’accueil</Link>
    </div>
  );
}
