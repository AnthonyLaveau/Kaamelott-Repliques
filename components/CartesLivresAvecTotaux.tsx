import { connection } from "next/server";
import { getTotauxLivres } from "@/lib/repliques";
import CartesLivres from "./CartesLivres";
import ReessayerLivres from "./ReessayerLivres";

export default async function CartesLivresAvecTotaux() {
  await connection();
  let totaux: Record<number, number>;

  try {
    totaux = await getTotauxLivres();
  } catch {
    return (
      <>
        <ReessayerLivres />
        <CartesLivres />
      </>
    );
  }

  return <CartesLivres totaux={totaux} />;
}
