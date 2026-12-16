import type { ReactNode } from "react";

type Props = {
  titre: string;
  message: string;
  retry: () => void;
  retour: ReactNode;
};

export default function ErreurFiche({ titre, message, retry, retour }: Props) {
  return (
    <div className="space-y-4">
      <div role="alert">
        <h1 className="text-3xl">{titre}</h1>
        <p className="mt-2">{message}</p>
        <button
          type="button"
          className="mt-3 min-h-11 rounded-sm bg-primary px-4 py-2 text-panel"
          onClick={retry}
        >
          Réessayer
        </button>
      </div>
      {retour}
    </div>
  );
}
