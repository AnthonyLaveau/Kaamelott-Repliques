import type { ReactNode } from "react";

const coins = [
  "top-1.5 left-1.5",
  "top-1.5 right-1.5 rotate-90",
  "right-1.5 bottom-1.5 rotate-180",
  "bottom-1.5 left-1.5 -rotate-90",
];

export default function CadreReplique({
  children,
  interieur,
}: {
  children: ReactNode;
  interieur: string;
}) {
  return (
    <article className="relative flex h-full flex-col rounded-sm border-2 border-secondary bg-[#FCEFD7] p-4">
      {coins.map((position) => (
        <svg
          key={position}
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`pointer-events-none absolute size-3.5 text-primary md:size-4 ${position}`}
          fill="none"
        >
          <path d="M1 15V1H15" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="3.5" cy="3.5" r="1.5" className="fill-secondary" />
        </svg>
      ))}
      <div className={`flex flex-1 flex-col rounded-sm border border-primary bg-background ${interieur}`}>
        {children}
      </div>
    </article>
  );
}

