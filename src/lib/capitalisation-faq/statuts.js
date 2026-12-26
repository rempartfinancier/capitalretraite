import { AGIRC_ARRCO, CADRE_FONCTIONNAIRE, V5_FRANCE, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "La retraite des fonctionnaires est-elle par capitalisation ?",
    a: `Presque pas : la pension civile est financée par répartition. Seul le régime additionnel (RAFP), obligatoire depuis ${V5_FRANCE.rafpCreation}, fonctionne par capitalisation, sur une partie des primes. Il verse une rente au-delà d'un certain nombre de points, un capital en dessous. Selon l'ERAFP (rapport annuel 2025), il comptait ${V5_FRANCE.rafpAgentsCotisantsMillions.toLocaleString("fr-FR")} millions d'agents cotisants.`,
  },
  {
    q: "Pourquoi les primes ne comptent-elles pas dans la pension d'un fonctionnaire ?",
    a: `La pension civile se calcule sur le traitement indiciaire brut détenu depuis au moins ${CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, au taux maximal de ${CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire} %, et non sur les primes. Une partie de celles-ci donne des droits au RAFP, dans la limite de ses règles. Plus vos primes pèsent dans votre rémunération, plus votre taux de remplacement global baisse.`,
  },
  {
    q: "Quel statut a le plus besoin de capitaliser ?",
    a: "Surtout trois profils : le fonctionnaire dont la part de primes est élevée, le cadre dont le salaire dépasse nettement le plafond de la sécurité sociale et l'indépendant, qui n'a pas d'épargne d'entreprise. Le montant dépend de l'écart entre votre pension estimée et le niveau de vie que vous visez. Il se chiffre avec votre relevé de carrière et info-retraite.fr.",
  },
  {
    q: "Fonctionnaire : PER individuel ou PER réservé aux agents publics, que choisir ?",
    a: "Les deux sont des PER individuels, avec la déduction des versements dans la limite du plafond. Certaines associations proposent un PER réservé aux agents publics (actuels ou anciens) et à leurs conjoints, qui fonctionne souvent en points. Avant de choisir, comparez dans la notice les frais, les supports et les conditions de versement et de sortie.",
  },
  {
    q: "Un cadre du privé a-t-il intérêt à capitaliser pour sa retraite ?",
    a: `Souvent, oui, dès que son salaire dépasse nettement le plafond. La retraite de base est calculée sur un salaire plafonné à ${euros(AGIRC_ARRCO.pass2026)} (plafond de la sécurité sociale 2026), et la part de salaire au-delà ne donne droit qu'à la retraite complémentaire Agirc-Arrco. L'écart à combler dépend de la rémunération, de la carrière et de l'âge de départ.`,
  },
  {
    q: "Qu'est-ce qu'un PER obligatoire (ex-« article 83 ») ?",
    a: `C'est un contrat de retraite supplémentaire souscrit par l'employeur, auquel les salariés concernés cotisent obligatoirement, parfois seulement pour une catégorie de personnel. Selon la DG Trésor, les PER obligatoires représentaient ${V5_FRANCE.perObligatoireMdEur.toLocaleString("fr-FR")} Md€ d'encours fin 2025. Les règles varient d'une entreprise à l'autre : lisez la notice et l'accord d'entreprise.`,
  },
  {
    q: "Quel taux de remplacement faut-il viser avant de capitaliser ?",
    a: `Celui qui couvre vos dépenses à la retraite : aucune norme ne vaut pour tout le monde. Nos exemples retiennent ${CADRE_FONCTIONNAIRE.tauxRemplacementCible} % de la rémunération totale, à titre d'illustration. Partez de votre estimation de pension sur info-retraite.fr, comparez-la au niveau de vie que vous souhaitez, puis calculez l'épargne qui comblerait l'écart.`,
  },
];
