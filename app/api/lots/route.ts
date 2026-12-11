import { listeLivre, listePersonnage, lotPersonnages, lotRepliques } from "@/lib/lots";
import { livres } from "@/lib/livres";
import { lirePage } from "@/lib/pagination";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const page = lirePage(params.get("page"));
  const type = params.get("type");

  try {
    if (type === "personnages") return Response.json(await lotPersonnages(page));

    if (type === "personnage") {
      const nom = params.get("nom");
      if (!nom?.trim() || nom.length > 200) return new Response(null, { status: 400 });
      const liste = await listePersonnage(nom);
      if (!liste) return new Response(null, { status: 404 });
      return Response.json(lotRepliques(liste.repliques, page));
    }

    if (type === "livre") {
      const numero = params.get("numero");
      const livre = livres.find((entree) => String(entree.numero) === numero);
      if (!livre) return new Response(null, { status: 404 });
      const liste = await listeLivre(livre.numero);
      return Response.json(lotRepliques(liste.repliques, page));
    }

    return new Response(null, { status: 400 });
  } catch (error) {
    console.error("Chargement du lot impossible", error);
    return new Response(null, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
