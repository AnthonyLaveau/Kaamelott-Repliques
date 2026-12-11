"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { urlLot, type Lot, type SourceLots } from "./pagination";

export function useListeProgressive<T>(initial: Lot<T>, source: SourceLots) {
  const [elements, setElements] = useState(initial.elements);
  const [suivant, setSuivant] = useState(initial.suivant);
  const [chargement, setChargement] = useState(false);
  const [erreur, setErreur] = useState(false);
  const liste = useRef<HTMLDivElement>(null);
  const requete = useRef<AbortController | null>(null);
  const cibleFocus = useRef<number | null>(null);
  const url = suivant === null ? null : urlLot(source, suivant);

  const charger = useCallback(async (manuel = false) => {
    if (!url || requete.current) return;
    const controle = new AbortController();
    requete.current = controle;
    setChargement(true);
    setErreur(false);
    try {
      const reponse = await fetch(url, { signal: controle.signal });
      if (!reponse.ok) throw new Error("Lot indisponible");
      const lot: Lot<T> = await reponse.json();
      if (controle.signal.aborted) return;
      if (manuel && lot.elements.length) cibleFocus.current = elements.length;
      setElements((anciens) => [...anciens, ...lot.elements]);
      setSuivant(lot.suivant);
    } catch {
      if (!controle.signal.aborted) setErreur(true);
    } finally {
      if (!controle.signal.aborted) {
        requete.current = null;
        setChargement(false);
      }
    }
  }, [elements.length, url]);

  useEffect(() => () => {
    requete.current?.abort();
    requete.current = null;
  }, []);

  useEffect(() => {
    if (cibleFocus.current === null) return;
    liste.current?.querySelector<HTMLElement>(`[data-position="${cibleFocus.current}"]`)?.focus({ preventScroll: true });
    cibleFocus.current = null;
  }, [elements.length]);

  useEffect(() => {
    const contenu = liste.current;
    if (!contenu || suivant === null || chargement || erreur) return;
    let animation = 0;
    function mesurer() {
      cancelAnimationFrame(animation);
      animation = requestAnimationFrame(() => {
        if (!contenu) return;
        const { top, height } = contenu.getBoundingClientRect();
        if (top + height * 0.75 <= window.innerHeight) void charger();
      });
    }
    const observer = new ResizeObserver(mesurer);
    observer.observe(contenu);
    window.addEventListener("scroll", mesurer, { passive: true });
    window.addEventListener("resize", mesurer);
    mesurer();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", mesurer);
      window.removeEventListener("resize", mesurer);
      cancelAnimationFrame(animation);
    };
  }, [charger, chargement, erreur, suivant]);

  return { elements, suivant, erreur, chargement, charger, liste };
}
