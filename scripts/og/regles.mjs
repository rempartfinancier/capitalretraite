/** Choix du thème, de la photo et de la mention de chaque page ; partagé par generer.mjs et prerender.mjs. */

// Le premier motif qui correspond au chemin gagne : le sujet passe avant le public.
const THEMES = [
  ["accueil", /^\/$/, "Retraite par capitalisation", ["lac-constance"]],
  ["legal", /^\/(mentions-legales|confidentialite)$/, "Informations", ["toits"]],
  ["contact", /^\/(contact|bilan-retraite|comment-nous-travaillons|notre-histoire|accompagnement-)|offre-/, "Accompagnement", ["rendez-vous", "salle-reunion", "bureau-cafe"]],
  ["luxembourg", /luxembourg/, "Luxembourg", ["av-luxembourg", "luxembourg-ville", "luxembourg-grund"]],
  ["expatriation", /etranger|frontalier|plusieurs-pays/, "Hors de France", ["avion"]],
  ["protection", /proteger|garantie-|est-elle-protegee|epargne-est-elle|securiser|diversifier|risques-fiscaux|krach/, "Protéger son épargne", ["phare", "cle"]],
  ["cession", /(?<!suc)cession|apport-|vendre-son-entreprise|transmission-cabinet/, "Cession et retraite", ["cession"]],
  ["transmission", /succession|transmission|beneficiaire|donation|reversion|conjoint|en-couple|enfants|demembrement|apres-70/, "Transmission et famille", ["extra-retraite", "lac-constance", "riquewihr"]],
  ["immobilier", /immobilier|scpi|lmnp|locatif|locatifs|pret-viager|residence/, "Immobilier", ["extra-immeuble", "toits", "autres", "patrimoine", "riquewihr", "cle"]],
  ["fiscalite", /fiscal|impot|declarer|csg-|deduction|girardin|tmi/, "Fiscalité", ["bureau-cafe", "palais-justice", "assemblee"]],
  ["reformes", /reforme|repartition|ratio-|incertitude|interdictions/, "Retraites et réformes", ["assemblee", "palais-justice", "paris-panorama"]],
  ["bourse", /pea|etf|bourse|titres/, "Bourse et épargne", ["piles-pieces", "defaut", "paris-panorama", "toits"]],
  ["depart", /trimestres|pension|age-|-age|depart|retraite-progressive|carriere|demande-de-retraite|cumul|surcote/, "Départ à la retraite", ["lecteur", "extra-retraite", "foret", "lac-constance", "vignes"]],
  ["assurance-vie", /assurance-vie|contrat-de-capitalisation|fonds-euros/, "Assurance-vie", ["foret", "vignes", "phare", "bureau-cafe", "riquewihr"]],
  ["per", /per\b|per-|-per|madelin|article-83/, "Épargne retraite", ["bureau-cafe", "fonds-euros", "foret", "rendez-vous"]],
  ["independants", /^\/independants|artisan/, "Indépendants", ["artisan", "rendez-vous", "salle-reunion"]],
  ["liberaux", /^\/professions-liberales/, "Professions libérales", ["rendez-vous", "bureau-cafe", "salle-reunion", "lecteur"]],
  ["salaries", /^\/salaries/, "Salariés", ["salle-reunion", "paris-panorama", "defaut", "bureau-cafe"]],
  ["epargne", /combien|epargne|capital|invest|decumulation|rente|rachat/, "Épargne et capital", ["piles-pieces", "fonds-euros", "vignes", "bureau-cafe"]],
  ["defaut", /./, "Préparer sa retraite", ["lac-constance", "foret", "extra-retraite", "phare", "vignes"]],
].map(([id, motif, rubrique, photos]) => ({ id, motif, rubrique, photos }));

export { THEMES };

export const theme = (chemin) => THEMES.find((t) => t.motif.test(chemin));

export const fichierOg = (chemin) => `${chemin === "/" ? "accueil" : chemin.slice(1).replaceAll("/", "--")}.jpg`;

/** Photo stable pour un chemin donné : ajouter une page ne change pas les images des autres. */
export function choisirPhoto(chemin) {
  let h = 0;
  for (const c of chemin) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  const { photos } = theme(chemin);
  return photos[h % photos.length];
}

// Pages qui parlent de capital investi sans nommer de support dans leur chemin ou leur titre.
const CAPITAL_EXPOSE =
  /decumulation|enveloppe|gestion-pilotee|capital-retraite|capital-necessaire|frais-de-gestion|retraits-programmes|demembrement|decaissement|krach|securiser|diversifier|proteger-son-epargne|epargne-est-elle|epargne-retraite|epargner|simulateur|preparer-sa-retraite-a-/;
// « remplacement » contient « placement » et « fonds de commerce » n'est pas un fonds.
const PLACEMENT =
  /scpi|lmnp|locatif|immobilier|\bpea\b|\betf\b|bourse|unit[ée]s de compte|\bper\b|\bperco\b|madelin|assurance-vie|capitalis|(?<!rem)placement|invest|girardin|fonds(?![ -]de[ -]commerce)/i;

export const RISQUE = "Risque de perte en capital";

/** À droite du bandeau : mention de risque dès que la page parle d'un placement, sinon la rubrique. */
export function mention(chemin, titre) {
  const texte = `${chemin} ${titre}`;
  // Les pages FGDR (dépôts bancaires) ne présentent aucun placement.
  if (/garantie-des-depots/.test(chemin) || !(PLACEMENT.test(texte) || CAPITAL_EXPOSE.test(chemin)))
    return theme(chemin).rubrique;
  return /rendement|rapporte|taux(?! de remplacement)|performance/i.test(titre)
    ? `Rendement non garanti · ${RISQUE}`
    : RISQUE;
}
