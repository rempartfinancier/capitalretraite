import { AGIRC_ARRCO, CADRE_FONCTIONNAIRE, V5_FRANCE, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "La retraite des fonctionnaires est-elle par capitalisation ?",
    a: `Pour l'essentiel, non : la pension civile est financée par répartition. Selon la DREES, les régimes obligatoires fonctionnent par répartition à de rares exceptions près, par exemple le régime additionnel de la fonction publique (RAFP), obligatoire depuis ${V5_FRANCE.rafpCreation}, qui fonctionne par capitalisation sur une partie des primes. Au-delà d'un certain nombre de points, sa prestation est versée en rente ; en dessous, en capital. Selon l'ERAFP (rapport annuel 2025), il comptait ${V5_FRANCE.rafpAgentsCotisantsMillions.toLocaleString("fr-FR")} millions d'agents cotisants.`,
  },
  {
    q: "Pourquoi les primes ne comptent-elles pas dans la pension d'un fonctionnaire ?",
    a: `La pension civile se calcule sur le traitement indiciaire brut détenu depuis au moins ${CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, au taux maximal de ${CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire} %, et non sur les primes. Une partie de celles-ci donne des droits au RAFP, dans la limite de ses règles. Plus la part de primes est élevée, plus le taux de remplacement global baisse.`,
  },
  {
    q: "Quel statut a le plus besoin de capitaliser ?",
    a: "Aucun statut n'a un besoin universel : cela dépend de l'écart entre la pension estimée et le niveau de vie visé. Le fonctionnaire dont la part de primes est élevée, le cadre dont le salaire dépasse nettement le plafond de la sécurité sociale et l'indépendant sans épargne d'entreprise ont chacun un écart propre, qui se chiffre à partir du relevé de carrière et d'info-retraite.fr.",
  },
  {
    q: "Fonctionnaire : PER individuel ou PER réservé aux agents publics, que choisir ?",
    a: "Les deux sont des PER individuels, avec la déduction des versements dans la limite du plafond. Certaines associations proposent un PER réservé aux agents publics (actuels ou anciens) et à leurs conjoints, qui fonctionne souvent en points ; les conditions de versement, de frais et de sortie varient. Il faut comparer frais, supports et modalités de sortie dans la notice avant de choisir.",
  },
  {
    q: "Un cadre du privé a-t-il intérêt à capitaliser pour sa retraite ?",
    a: `Souvent, la question se pose plus tôt que pour un non-cadre : la retraite de base est calculée sur un salaire plafonné à ${euros(AGIRC_ARRCO.pass2026)} (plafond de la sécurité sociale 2026), et la part de salaire au-delà ne donne droit qu'à la retraite complémentaire Agirc-Arrco. L'écart dépend de la rémunération, de la carrière et de l'âge de départ.`,
  },
  {
    q: "Qu'est-ce qu'un PER obligatoire (ex-« article 83 ») ?",
    a: `C'est un contrat de retraite supplémentaire souscrit par l'employeur, auquel les salariés concernés cotisent obligatoirement, parfois seulement pour une catégorie de personnel. Selon la DG Trésor, les PER obligatoires représentaient ${V5_FRANCE.perObligatoireMdEur.toLocaleString("fr-FR")} Md€ d'encours fin 2025. Le détail se lit dans la notice et l'accord d'entreprise : nous n'en généralisons pas les règles.`,
  },
  {
    q: "Quel taux de remplacement faut-il viser avant de capitaliser ?",
    a: `Il n'existe pas de cible universelle. Nos exemples retiennent ${CADRE_FONCTIONNAIRE.tauxRemplacementCible} % de la rémunération totale à titre d'illustration seulement. Le bon point de départ est votre estimation de pension sur info-retraite.fr, comparée au niveau de vie que vous souhaitez, avant de calculer l'effort d'épargne qui comblerait l'écart.`,
  },
];
