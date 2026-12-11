import Link from "next/link";
import type { Livre } from "@/lib/livres";

export default function LivreCard({
  livre,
  total,
}: {
  livre: Livre;
  total?: number;
}) {
  const { numero, romain, titre } = livre;

  return (
    <Link
      href={`/livre/${numero}`}
      aria-label={titre}
      className="flex h-full flex-col rounded-sm border-2 border-secondary bg-panel p-1 transition-colors hover:border-primary focus-visible:border-primary motion-reduce:transition-none lg:p-2"
    >
      <div className="flex flex-1 flex-col items-center justify-between gap-2 rounded-sm border border-primary bg-background px-2 py-4 text-center lg:gap-4">
        <span
          aria-hidden="true"
          className="flex size-12 items-center justify-center rounded-full border-2 border-secondary bg-panel font-headline text-lg text-primary lg:size-14 lg:text-2xl"
        >
          {romain}
        </span>
        <h3 className="text-lg">{titre}</h3>
        <p className="w-full border-t border-secondary pt-1 text-xs font-semibold text-primary tabular-nums">
          {total === undefined ? "—" : `${total} ${total === 1 ? "réplique" : "répliques"}`}
        </p>
      </div>
    </Link>
  );
}

