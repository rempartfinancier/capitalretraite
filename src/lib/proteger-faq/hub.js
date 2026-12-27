import { FISCALITE, V7_PROTEGER as V, euros, pct } from "../../components/hypotheses.js";

// Textes bruts : le même tableau alimente la page et le JSON-LD FAQPage (routes.jsx).
export const FAQ = [
  {
    q: "Mon argent est-il en sécurité à la banque ?",
    a: `Les dépôts sont couverts par le FGDR jusqu'à ${euros(V.depotsPlafond)} par client et par établissement, selon les sites officiels consultés en décembre 2026. Les défaillances de banques sont rares et encadrées. Au-delà du plafond, le solde n'est pas garanti. Vérifiez donc combien vous avez, au total, dans chaque établissement.`,
  },
  {
    q: "Que se passe-t-il si mon assureur fait faillite ?",
    a: `Pour l'assurance-vie, le FGAP intervient jusqu'à ${euros(V.fgapPlafond)} par personne et par assureur défaillant, tous contrats confondus, selon son site consulté en décembre 2026. Le calcul se fait sur la valeur de rachat. Si vous avez souscrit à la banque, c'est quand même la santé de l'assureur qui compte.`,
  },
  {
    q: "Peut-on perdre de l'argent sur une assurance-vie ?",
    a: `Oui, sur les unités de compte : seul le nombre de parts est garanti, pas leur valeur. Sur le fonds en euros, le capital est garanti par l'assureur, dans la limite de sa solvabilité. Le rendement moyen des fonds en euros 2025 est de ${pct(V.fondsEurosRendement2025)} selon l'ACPR, ce qui ne dit rien des années suivantes.`,
  },
  {
    q: "L'État peut-il bloquer l'assurance-vie ?",
    // À VÉRIFIER : durée exacte du blocage (Légifrance, CMF L. 631-2-1) et « aucune décision à ce jour » (source secondaire).
    a: "Une loi de 2016 permet, en cas de menace grave et caractérisée pour le système financier, de limiter temporairement les rachats. La mesure relève du Haut Conseil de stabilité financière, pour une durée limitée et renouvelable, avec un recours possible devant le Conseil d'État. À notre connaissance, aucune décision de ce type n'a été prise depuis cette loi.",
  },
  {
    q: "Comment protéger son épargne de l'inflation ?",
    a: `L'inflation réduit le pouvoir d'achat de l'épargne qui rapporte moins qu'elle. Selon l'INSEE, les prix ont progressé de ${pct(V.inflation[2025])} en moyenne en 2025 et de ${pct(V.inflation.novembre2026Provisoire)} sur un an en novembre 2026 (résultat provisoire), alors que le Livret A rémunère ${pct(V.livretATaux)} jusqu'au 31 janvier 2027. Aucun support ne garantit un rendement réel positif.`,
  },
  {
    q: "Une nouvelle taxe sur l'épargne est-elle prévue ?",
    a: `Les règles fiscales peuvent changer par une loi de finances. Pour la suite, ${V.plf2027Statut}, et son contenu final reste inconnu. Les prélèvements sociaux sont déjà passés à ${pct(FISCALITE.prelevementsSociaux.cto)} sur la plupart des revenus du capital en 2026, l'assurance-vie restant à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}.`,
  },
  {
    q: "Comment sécuriser son épargne avant la retraite ?",
    a: "Réduisez par étapes la part investie en actions quand le départ se rapproche. Gardez de quoi financer les premières années de retraits sans avoir à vendre. Vérifiez aussi que vous restez sous le plafond de garantie dans chaque établissement. Le risque diminue sans disparaître. Le bon rythme dépend de votre date de départ et de vos besoins.",
  },
  {
    q: "Les garanties couvrent-elles une baisse des marchés ?",
    a: "Non. Les fonds de garantie interviennent seulement quand un établissement ne peut plus rembourser ses clients. Si vos actions, vos unités de compte ou vos parts de SCPI baissent, la perte est pour vous. Seul le contrat peut prévoir une protection, comme la garantie du capital d'un fonds en euros par l'assureur.",
  },
];
