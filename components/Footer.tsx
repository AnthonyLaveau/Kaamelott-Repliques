// import AnneeCopyright from "./AnneeCopyright";

import { cacheLife } from "next/cache";

export async function AnneeCopyright() {
  "use cache";
  cacheLife("hours");

  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="border-t border-secondary bg-panel text-sm text-muted">
      <div className="site-width flex flex-col items-center gap-2 py-6 text-center md:flex-row md:justify-between md:text-left">
        <p>
          © Kaamelott Réplique - Archive de la Table Ronde -&nbsp;
          <AnneeCopyright />
        </p>

        <div className="flex flex-wrap justify-center gap-x-4 gap-y-1">
          <span>Projet d’étude par Anthony Laveau</span>
        </div>
      </div>
    </footer>
  );
}
