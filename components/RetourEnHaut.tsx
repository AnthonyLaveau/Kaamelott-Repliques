export default function RetourEnHaut() {
  return (
    <a
      href="#haut-de-page"
      aria-label="Retour en haut de page"
      className="retour-en-haut fixed z-20 flex size-11 items-center justify-center rounded-full border-2 border-primary bg-panel text-primary"
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="size-5">
        <path d="M12 19V5m-6 6 6-6 6 6" />
      </svg>
    </a>
  );
}
