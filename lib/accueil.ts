import type { Replique } from "./repliques";

export const personnagesAccueil = [
  "Arthur",
  "Perceval",
  "Karadoc",
  "Léodagan",
  "Bohort",
  "Merlin",
] as const;

export const repliqueDuMoment = {
  texte: "C'est pas faux.",
  personnage: "Perceval",
  livre: 1,
  episode: null,
} satisfies Replique;

export const extraitsAccueil = [
  {
    texte: "Il commence doucement à me faire chier celui-là !",
    personnage: "Arthur",
    livre: 1,
    episode: "Couteaux et fourchettes",
  },
  {
    texte: "Ce pain-là, il est cuit trop vite dans un four trop chaud : la mie n'a pas le temps de se faire. C'est de la merde.",
    personnage: "Karadoc",
    livre: 1,
    episode: "Le Pain",
  },
  {
    texte: "Faut arrêter ces conneries de nord et de sud ! Suivant comment on est tourné, ça change tout !",
    personnage: "Perceval",
    livre: 1,
    episode: "Ambidextrie",
  },
] satisfies Replique[];

// Nombre d’épisodes des versions diffusées à la télévision.
export const episodesParLivre: Readonly<Record<number, number>> = {
  1: 100,
  2: 100,
  3: 100,
  4: 99,
  5: 50,
  6: 9,
};
