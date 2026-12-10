import Link from "next/link";
// import audios from "lib/audios.json";
import { notFound } from "next/navigation";
const API = "https://kaamelott.chaudie.re/api";

type Citation = {
  citation: string;
  infos: {
    personnage: string;
    saison: string;
    episode: string;
  };
};

type ExtraitAudio = {
  personnage: string;
  livre: string;
  episode: string;
  citation: string;
  fichier: string;
};

// const extraits: ExtraitAudio[] = audios;

function CarteCitation({ item }: { item: Citation }) {
  const texte = item.citation.trim();
  const personnage = item.infos.personnage.trim();
  const livre = item.infos.saison.trim();
  const episode = item.infos.episode.trim();

  // const audio = extraits.find(
  //   (extrait) =>
  //     extrait.personnage === personnage &&
  //     extrait.livre === livre &&
  //     extrait.episode === episode &&
  //     extrait.citation === texte,
  // );

  return (
    <article className="flex min-w-0 flex-col gap-4 rounded-xl border border-stone-300 bg-amber-50 p-5 text-stone-900 shadow-sm">
      <header className="flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="rounded bg-red-900 px-2 py-1 text-sm font-semibold text-white">
          {livre}
        </span>

        <h3 className="font-semibold">{episode}</h3>
      </header>

      <blockquote className="whitespace-pre-line break-words font-serif text-lg leading-relaxed">
        « {texte} »
      </blockquote>

      <footer className="mt-auto border-t border-stone-300 pt-4">
        {/* {audio ? (
          <audio
            controls
            preload="none"
            aria-label={`Écouter ${personnage} dans ${episode}`}
            src={`${API}/sounds/${encodeURIComponent(audio.fichier)}`}
            className="w-full min-w-0"
          />
        ) : (
          <p className="text-sm italic text-stone-600">
            Extrait audio indisponible
          </p>
        )} */}
      </footer>
    </article>
  );
}

export default async function PersonnagePage({
  params,
}: {
  params: Promise<{ nom: string }>;
}) {
  const { nom } = await params;
  const personnage = decodeURIComponent(nom);

  const response = await fetch(
    `${API}/all/personnage/${encodeURIComponent(personnage)}`,
  );

  if (!response.ok) {
    throw new Error("Impossible de charger les citations.");
  }

  const data: { status: number; citation?: Citation[] } = await response.json();

  if (data.status !== 1 || !Array.isArray(data.citation)) {
    notFound();
  }

  // Le champ « saison » contient le nom du livre.
  const parLivre = new Map<string, Citation[]>();

  for (const item of data.citation) {
    const livre = item.infos.saison.trim();
    const groupe = parLivre.get(livre) ?? [];
    groupe.push(item);
    parLivre.set(livre, groupe);
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8">
      <Link href="/personnage" className="underline">
        ← Tous les personnages
      </Link>

      <h1 className="mt-4 font-serif text-3xl font-bold">
        Les citations de {personnage}
      </h1>

      {data.citation.length === 0 && (
        <p className="mt-4">Aucune citation disponible.</p>
      )}

      {Array.from(parLivre, ([livre, citations]) => (
        <section key={livre} className="mt-8">
          <h2 className="mb-4 font-serif text-2xl font-bold">{livre}</h2>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {citations.map((item, index) => (
              <CarteCitation key={index} item={item} />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
