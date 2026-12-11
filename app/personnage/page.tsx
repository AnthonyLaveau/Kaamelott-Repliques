import type { Metadata } from "next";
import { Suspense } from "react";
import PersonnagesContenu from "@/components/PersonnagesContenu";

export const metadata: Metadata = {
  title: "Personnages | Kaamelott Répliques",
  description: "Retrouvez les personnages de Kaamelott et ouvrez leurs fiches de répliques.",
};

export default function PersonnagesPage({ searchParams }: PageProps<"/personnage">) {
  return (
    <>
      <h1 className="mb-6 text-3xl">Les personnages</h1>
      <Suspense>
        <PersonnagesContenu searchParams={searchParams} />
      </Suspense>
    </>
  );
}
