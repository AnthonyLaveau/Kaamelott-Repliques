"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";

const links = [
  { href: "/personnage", label: "Personnage" },
  { href: "/livre", label: "Livre" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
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
        onClick={() => setOpen(false)}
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
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-11 items-center px-3 hover:underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
