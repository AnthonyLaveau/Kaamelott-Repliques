"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, type ComponentProps } from "react";

type Props = Pick<ComponentProps<typeof Link>, "children" | "className" | "onClick" | "aria-label" | "aria-current"> & {
  href: string;
};

export default function LienAnticipe({ href, ...props }: Props) {
  const router = useRouter();
  const delai = useRef<ReturnType<typeof setTimeout> | null>(null);

  function preparer() {
    router.prefetch(href, { kind: "full" });
  }

  function annuler() {
    if (delai.current !== null) clearTimeout(delai.current);
    delai.current = null;
  }

  useEffect(() => annuler, [href]);

  return (
    <Link
      {...props}
      href={href}
      prefetch={false}
      onPointerEnter={(event) => {
        if (event.pointerType !== "mouse") return;
        delai.current = setTimeout(preparer, 150);
      }}
      onPointerLeave={annuler}
      onFocus={(event) => {
        if (event.currentTarget.matches(":focus-visible")) preparer();
      }}
    />
  );
}
