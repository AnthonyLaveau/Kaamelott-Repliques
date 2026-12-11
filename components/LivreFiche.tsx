import { lireNumero } from "@/lib/parametresFiche";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import EnteteFicheLivre from "./EnteteFicheLivre";
import LivreContenu from "./LivreContenu";

type Props = PageProps<"/livre/[numero]">;

export default async function LivreFiche({ params, searchParams }: Props) {
  const livre = await lireNumero(params);
  if (!livre) notFound();

  return (
    <Suspense fallback={<EnteteFicheLivre titre={livre.titre} />}>
      <LivreContenu livre={livre} searchParams={searchParams} />
    </Suspense>
  );
}
