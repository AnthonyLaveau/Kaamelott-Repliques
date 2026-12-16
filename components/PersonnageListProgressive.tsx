"use client";

import type { Lot, PersonnageResume } from "@/lib/pagination";
import { useListeProgressive } from "@/lib/useListeProgressive";
import PersonnageCartes from "./PersonnageCartes";
import SuiteListe from "./SuiteListe";

export default function PersonnageListProgressive({ initial }: { initial: Lot<PersonnageResume> }) {
  const { liste, elements, ...suite } = useListeProgressive(initial, { type: "personnages" });

  return (
    <>
      <div ref={liste}><PersonnageCartes personnages={elements} prioriserPremier /></div>
      <SuiteListe {...suite} />
    </>
  );
}
