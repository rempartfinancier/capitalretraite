import { AGIRC_ARRCO, CADRE_FONCTIONNAIRE, V5_FRANCE, euros } from "../../components/hypotheses.js";

export const FAQ = [
  {
    q: "La retraite des fonctionnaires est-elle par capitalisation ?",
    a: `Pour l'essentiel, non : la pension civile est financée par répartition. Seule exception, le régime additionnel de la fonction publique (RAFP), obligatoire depuis ${V5_FRANCE.rafpCreation}, fonctionne par capitalisation sur une partie des primes. Selon l'ERAFP (rapport annuel 2025), il comptait ${V5_FRANCE.rafpAgentsCotisantsMillions.toLocaleString("fr-FR")} millions d'agents cotisants.`,
  },
  {
    q: "Pourquoi les primes ne comptent-elles pas dans la pension d'un fonctionnaire ?",
    a: `La pension civile se calcule sur le traitement indiciaire brut détenu depuis au moins ${CADRE_FONCTIONNAIRE.moisReferenceFonctionnaire} mois, au taux maximal de ${CADRE_FONCTIONNAIRE.tauxLiquidationMaxFonctionnaire} %, et non sur les primes. Une partie de celles-ci donne des droits au RAFP, dans la limite de ses règles. Plus la part de primes est élevée, plus le taux de remplacement global baisse.`,
  },
  {
    q: "Un fonctionnaire peut-il ouvrir un PER ?",
    a: "Oui : tout résident peut ouvrir un PER individuel, y compris un agent public, avec la déduction des versements dans la limite du plafond. Certaines associations proposent aussi des contrats dédiés à la fonction publique, dont les conditions de versement et de sortie varient. Il faut comparer frais, supports et modalités de sortie dans la notice avant de choisir.",
  },
  {
    q: "Un indépendant peut-il encore souscrire un contrat Madelin ?",
    a: "Les contrats Madelin existants continuent de fonctionner selon leurs conditions, mais la création du PER par la loi PACTE (2019) a mis fin à leur commercialisation pour de nouveaux contrats. Un indépendant qui démarre aujourd'hui ouvre en général un PER individuel. Les règles de transfert d'un Madelin vers un PER se vérifient contrat par contrat.",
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
