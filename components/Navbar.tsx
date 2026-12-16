"use client";

import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import LienAnticipe from "./LienAnticipe";

const liens = [
  { segment: "personnage", label: "Personnage" },
  { segment: "livre", label: "Livre" },
];

function afficherLiens(section: string | null, fermer: () => void) {
  return liens.map(({ segment, label }) => (
    <li key={segment}>
      <LienAnticipe
        href={`/${segment}`}
        aria-current={section === segment ? "location" : undefined}
        onClick={fermer}
        className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline aria-[current=location]:text-primary aria-[current=location]:underline aria-[current=location]:decoration-secondary aria-[current=location]:decoration-2"
      >
        {label}
      </LienAnticipe>
    </li>
  ));
}

function LiensActifs({ fermer }: { fermer: () => void }) {
  const section = useSelectedLayoutSegment();
  return afficherLiens(section, fermer);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const fermer = () => setOpen(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnResize = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnResize);
    return () => desktop.removeEventListener("change", closeOnResize);
  }, [open]);

  return (
    <nav
      aria-label="Navigation principale"
      className="site-width relative flex items-center justify-between gap-2 py-4"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <Link
        href="/"
        onClick={fermer}
        className="flex min-w-0 items-center gap-2 font-headline text-xl text-primary md:text-2xl"
      >
        <span
          aria-hidden="true"
          className="rounded border border-secondary bg-primary px-2 py-1 text-panel"
        >
          ♜
        </span>
        Kaamelott Réplique
      </Link>
      <button
        ref={trigger}
        type="button"
        aria-controls="menu"
        aria-expanded={open}
        aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        onClick={() => setOpen(!open)}
        className="menu-toggle flex min-h-11 min-w-11 shrink-0 items-center justify-center gap-2 rounded border border-secondary px-2 text-primary"
      >
        <span className="burger" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        Menu
      </button>
      <ul id="menu" className="nav-links" data-open={open}>
        <Suspense fallback={afficherLiens(null, fermer)}>
          <LiensActifs fermer={fermer} />
        </Suspense>
      </ul>
    </nav>
  );
}
