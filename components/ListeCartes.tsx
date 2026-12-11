"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

export default function ListeCartes({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);

  useLayoutEffect(() => {
    const element = list.current;
    if (!element) return;
    const names = element.querySelectorAll("h2, h3");
    function alignNames() {
      const height = Math.max(0, ...Array.from(names, name => name.getBoundingClientRect().height));
      element?.style.setProperty("--name-height", `${height}px`);
    }
    alignNames();
    const observer = new ResizeObserver(alignNames);
    names.forEach(name => observer.observe(name));
    return () => observer.disconnect();
  }, [children]);

  return <ul ref={list} aria-label="Personnages" className="personnage-list flex flex-wrap gap-4">{children}</ul>;
}

