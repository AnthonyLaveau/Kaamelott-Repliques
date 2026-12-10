"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
// import { REPLIQUES } from "@/lib/repliques";

// const LINKS = [
//   { href: "/", label: "Accueil" },
//   ...REPLIQUES.map((replique) => ({
//     href: `/replique/${replique.slug}`,
//     label: replique.title,
//   })),
// ];

export default function Navbar() {
  const [open, setOpen] = useState(false); // état du menu sur petit écran
  const pathname = usePathname(); // URL courante, pour signaler le lien actif

  return (
    <nav className="border-b border-gray-200 bg-gray-50">
      <div className="container mx-auto flex flex-wrap items-center justify-between px-4 py-2">
        <Link href="/" className="py-2 text-xl font-bold">
          Kaamelott Repliques
        </Link>

        {/* Bouton d’ouverture : visible sous lg uniquement, cible tactile de 44 px */}
        <button
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-md border border-gray-300 lg:hidden"
          aria-controls="main-menu"
          aria-expanded={open}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen(!open)}
        >
          <span aria-hidden="true">{open ? "✕" : "☰"}</span>
        </button>

        <div
          id="main-menu"
          className={`${open ? "block" : "hidden"} w-full lg:block lg:w-auto`}
        >
          <ul className="flex flex-col py-2 lg:flex-row lg:gap-1 lg:py-0">
            {/* {{LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`block rounded-md px-3 py-2 ${active ? "font-semibold text-gray-900" : "text-gray-600 hover:text-gray-900"}`}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })} */}
          </ul>
        </div>
      </div>
    </nav>
  );
}
