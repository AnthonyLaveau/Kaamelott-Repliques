import PersonnageCard from "@/components/PersonnageCard";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <div className="description">
        <h1 className="text-3xl font-bold mb-4">
          Liste des personnages de Kaamelott
        </h1>
        <p className="text-lg mb-6">
          CLiquez sur un personnage pour découvrir ses répliques cultes.
        </p>
      </div>
      <div className="listing grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-6">
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
        <PersonnageCard />
      </div>
    </>
  );
}
