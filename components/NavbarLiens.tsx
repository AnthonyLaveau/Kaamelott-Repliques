import Link from "next/link";

const links = [
  { segment: "personnage", label: "Personnage" },
  { segment: "livre", label: "Livre" },
];

export default function NavbarLiens({ section = null, fermer }: {
  section?: string | null;
  fermer: () => void;
}) {
  return (
    <>
      {links.map(({ segment, label }) => (
        <li key={segment}>
          <Link
            href={"/" + segment}
            aria-current={section === segment ? "location" : undefined}
            onClick={fermer}
            className="flex min-h-11 items-center px-3 underline-offset-4 hover:underline aria-[current=location]:text-primary aria-[current=location]:underline aria-[current=location]:decoration-secondary aria-[current=location]:decoration-2"
          >
            {label}
          </Link>
        </li>
      ))}
    </>
  );
}
