import { Suspense } from "react";
import CartesLivres from "./CartesLivres";
import CartesLivresAvecTotaux from "./CartesLivresAvecTotaux";

export default function LivreList({ episodes }: { episodes?: Readonly<Record<number, number>> }) {
  if (episodes) return <CartesLivres episodes={episodes} />;

  return (
    <Suspense fallback={<CartesLivres />}>
      <CartesLivresAvecTotaux />
    </Suspense>
  );
}

