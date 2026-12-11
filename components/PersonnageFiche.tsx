import { nomPersonnage } from "@/lib/parametresFiche";
import { Suspense } from "react";
import EnteteFichePersonnage from "./EnteteFichePersonnage";
import PersonnageContenu from "./PersonnageContenu";

type Props = PageProps<"/personnage/[nom]">;

export default async function PersonnageFiche({ params, searchParams }: Props) {
  const nom = await nomPersonnage(params);

  return (
    <div className="mx-auto max-w-7xl">
      <Suspense fallback={<EnteteFichePersonnage nom={nom} />}>
        <PersonnageContenu nom={nom} searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
