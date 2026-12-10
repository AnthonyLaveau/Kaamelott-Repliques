export default function PersonnageCard() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md">
      <img
        src="https://kaamelott.chaudie.re/api/personnage/Arthur/pic"
        alt="Personnage"
        className="w-full h-auto rounded-md"
      />
      <h3 className="text-lg font-bold">Personnage</h3>
    </div>
  );
}
