const formes = {
  livre: "M12 6.5c-3-2.2-6.5-2.3-10-1v12.8c3.5-1.3 7-1.2 10 1 3-2.2 6.5-2.3 10-1V5.5c-3.5-1.3-7-1.2-10 1v12.8",
  personnages: "M15 7a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM6 10a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm16 0a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM6 19v-2a6 6 0 0 1 12 0v2H6Zm-4-1.5v-1a3 3 0 0 1 3-3m14 0a3 3 0 0 1 3 3v1",
};

export default function IconeAccueil({
  nom,
  className,
}: {
  nom: keyof typeof formes;
  className: string;
}) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={formes[nom]} />
    </svg>
  );
}

