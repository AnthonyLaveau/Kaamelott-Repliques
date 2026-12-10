import Link from "next/link";
import { notFound } from "next/navigation";
const API = "https://kaamelott.chaudie.re/api";

export default async function PersonnagesPage() {
  const response = await fetch(`${API}/personnage/all`);

  if (!response.ok) {
    throw new Error("Impossible de charger les personnages.");
  }

  const { characters }: { characters: string[] } = await response.json();

  return (
    <main className="mx-auto max-w-7xl p-4">
      <h1 className="mb-6 text-3xl font-bold">Les personnages</h1>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        {characters.map((nom) => {
          const nomEncode = encodeURIComponent(nom);
          if (!characters.includes(nom)) {
            notFound();
          }
          return (
            <Link
              key={nom}
              href={`/personnage/${nomEncode}`}
              className="rounded-lg border p-2 text-center hover:underline"
            >
              <img
                src={`${API}/personnage/${nomEncode}/pic`}
                alt=""
                width={150}
                height={150}
                loading="lazy"
                className="mx-auto mb-2 aspect-square w-full max-w-[150px] rounded object-cover"
              />
              <span className="font-semibold">{nom}</span>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
