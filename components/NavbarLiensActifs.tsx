"use client";

import { useSelectedLayoutSegment } from "next/navigation";
import NavbarLiens from "./NavbarLiens";

export default function NavbarLiensActifs({ fermer }: { fermer: () => void }) {
  const section = useSelectedLayoutSegment();
  return <NavbarLiens section={section} fermer={fermer} />;
}
