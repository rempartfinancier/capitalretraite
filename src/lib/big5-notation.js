// Grille de notation éditoriale commune aux pages « avis » (PER, assurance-vie, fonds en euros / ETF monde / SCPI).
// Les notes sont un JUGEMENT ÉDITORIAL daté, sur des catégories (enveloppes, classes d'actifs), jamais sur des produits.
// Échelle : 1 = défavorable à l'épargnant sur ce critère, 5 = favorable. Aucune donnée de satisfaction client.
// Changer une note ou un poids ici met à jour les trois pages.

export const DATE_NOTATION = "décembre 2026";

export const ECHELLE = [
  [1, "très défavorable sur ce critère (coût élevé, risque fort, blocage, fiscalité lourde, peu adapté)"],
  [2, "défavorable"],
  [3, "intermédiaire, dépend fortement du cas"],
  [4, "favorable"],
  [5, "très favorable sur ce critère"],
];

// Les 5 critères. Pour tous, une note haute = favorable à l'épargnant (donc 5 = coût faible, risque de perte faible, etc.).
export const CRITERES = [
  { id: "cout", label: "Coût", mesure: "frais d'entrée, de gestion et des supports, en ordre de grandeur", question: "Les frais pèsent-ils peu sur le rendement ?" },
  { id: "risque", label: "Risque de perte", mesure: "perte en capital possible, volatilité, risque de contrepartie ; 5 = risque faible", question: "Peut-on perdre du capital, et dans quelles proportions ?" },
  { id: "disponibilite", label: "Disponibilité", mesure: "facilité et délai pour récupérer l'argent avant l'âge de la retraite", question: "Peut-on récupérer son argent sans conditions ?" },
  { id: "fiscalite", label: "Fiscalité entrée et sortie", mesure: "avantage ou charge fiscale à l'entrée, pendant et à la sortie", question: "Le cadre fiscal aide-t-il ou pénalise-t-il ?" },
  { id: "adequation", label: "Adéquation retraite", mesure: "capacité à bâtir un capital ou un revenu pour la retraite sur 10 à 30 ans", question: "L'outil sert-il bien l'objectif retraite ?" },
];

// Pondération par profil (somme = 100 %). Deux profils d'illustration + une pondération neutre.
export const PROFILS = {
  neutre: { label: "Pondération neutre", detail: "cinq critères à poids égal", poids: { cout: 20, risque: 20, disponibilite: 20, fiscalite: 20, adequation: 20 } },
  tmiElevee: { label: "TMI élevée (30 % et plus)", detail: "la fiscalité à l'entrée compte davantage", poids: { cout: 20, risque: 20, disponibilite: 15, fiscalite: 25, adequation: 20 } },
  tmiFaible: { label: "TMI faible (11 % ou moins)", detail: "la disponibilité et le coût comptent davantage, la fiscalité moins", poids: { cout: 25, risque: 20, disponibilite: 20, fiscalite: 10, adequation: 25 } },
};

// Notes éditoriales 1 à 5, par catégorie. Enveloppes (PER, assurance-vie) et classes d'actifs (fonds en euros, ETF actions monde, SCPI)
// ne sont pas de même nature : une enveloppe contient des classes d'actifs. Les notes d'enveloppe supposent un contrat « moyen » mêlant
// fonds en euros et unités de compte ; elles ne valent pas pour un contrat particulier.
export const NOTES = {
  per: { label: "PER (enveloppe)", cout: 3, risque: 3, disponibilite: 1, fiscalite: 4, adequation: 5 },
  assuranceVie: { label: "Assurance-vie (enveloppe)", cout: 3, risque: 3, disponibilite: 4, fiscalite: 4, adequation: 4 },
  fondsEuros: { label: "Fonds en euros (classe)", cout: 3, risque: 5, disponibilite: 4, fiscalite: 3, adequation: 2 },
  etfMonde: { label: "ETF actions monde (classe)", cout: 5, risque: 2, disponibilite: 4, fiscalite: 3, adequation: 4 },
  scpi: { label: "SCPI (classe)", cout: 2, risque: 3, disponibilite: 2, fiscalite: 2, adequation: 3 },
};

// Ajustements de notes selon le profil : seule la fiscalité du PER dépend nettement de la TMI (déduction à l'entrée).
export const AJUSTEMENTS = {
  tmiElevee: { per: { fiscalite: 5 } },
  tmiFaible: { per: { fiscalite: 2 } },
};

// Note d'un critère pour une catégorie, éventuellement ajustée au profil.
export const noteCritere = (cle, critere, profil = "neutre") =>
  AJUSTEMENTS[profil]?.[cle]?.[critere] ?? NOTES[cle][critere];

// Note moyenne pondérée sur 5, arrondie à 0,1. `cle` = clé de NOTES ; `profil` = clé de PROFILS (défaut : neutre).
export function noteMoyenne(cle, profil = "neutre") {
  const poids = PROFILS[profil].poids;
  const total = CRITERES.reduce((s, c) => s + poids[c.id], 0);
  const somme = CRITERES.reduce((s, c) => s + noteCritere(cle, c.id, profil) * poids[c.id], 0);
  return Math.round((somme / total) * 10) / 10;
}

// « 3,6 / 5 » en français.
export const noteTexte = (n) => n.toFixed(1).replace(".", ",") + " / 5";

export const CONFLIT_INTERETS =
  "Ce site est édité par EXP Capital, mandataire d'intermédiaire d'assurance (ORIAS n° 25005915) : un accompagnement peut être rémunéré (honoraires et/ou commissions selon la mission, communiqués avant tout engagement). C'est un conflit d'intérêts potentiel que nous signalons ; cette page décrit des catégories, pas des produits à vendre.";
