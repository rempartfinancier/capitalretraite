import { euros, RETRAITE_PROGRESSIVE_CUMUL as RP } from "../../components/hypotheses.js";

export default {
  path: "/salaries/cumul-emploi-retraite-salarie",
  type: "guide",
  title: "Cumul emploi-retraite et retraite progressive : salarié",
  description:
    "Salarié du privé : cumul emploi-retraite ou retraite progressive, conditions, rôle de l'employeur, effet sur la pension et choix selon le projet.",
  h1: "Cumul emploi-retraite et retraite progressive pour un salarié",
  label: "Cumul emploi-retraite et retraite progressive",
  resume:
    "Travailler après la retraite ou réduire son activité avant : conditions, accord de l'employeur, effet sur la pension et différences entre cumul et retraite progressive pour un salarié du privé.",
  datePublished: "2026-12-06",
  faq: [
    {
      q: "Quelle différence entre cumul emploi-retraite et retraite progressive ?",
      a: "Le cumul emploi-retraite s'applique après la liquidation de la pension : le salarié a pris sa retraite puis reprend ou poursuit une activité. La retraite progressive permet de percevoir une fraction de sa pension tout en travaillant à temps partiel, sans avoir cessé son activité. Les conditions et les effets sur la pension diffèrent.",
    },
    {
      q: "À partir de quel âge peut-on demander la retraite progressive ?",
      a: `Pour les pensions prenant effet depuis le 1er septembre 2025, la retraite progressive est ouverte à partir de ${RP.ageRetraiteProgressive} ans, avec ${RP.trimestresRetraiteProgressive} trimestres de durée d'assurance et de périodes reconnues équivalentes, tous régimes de base confondus (service-public.gouv.fr, fiche F12842).`,
    },
    {
      q: "L'employeur peut-il refuser la retraite progressive ?",
      a: `Le salarié informe l'employeur par lettre. Le refus doit être écrit et motivé, par exemple par l'incompatibilité de la durée de travail demandée avec l'activité de l'entreprise. Sans réponse dans les ${RP.delaiReponseEmployeurMois} mois, l'accord est réputé acquis (code du travail, art. L. 3123-4-1 ; fiche F12842).`,
    },
    {
      q: "Quelle durée de travail est exigée en retraite progressive ?",
      a: `La durée de travail doit représenter entre ${RP.quotiteMin} % et ${RP.quotiteMax} % d'un temps complet. Pour un forfait de ${RP.forfaitJoursReference} jours, l'Assurance retraite indique un équivalent de ${RP.forfaitJoursMin} à ${RP.forfaitJoursMax} jours par an. La fraction de pension versée correspond à 100 % moins la quotité de travail.`,
    },
    {
      q: "Peut-on reprendre une activité chez son dernier employeur après la retraite ?",
      a: `Pour les pensions prenant effet avant le 1er janvier 2027, la reprise chez le dernier employeur est encadrée par un délai de ${RP.delaiMemeEmployeurMois} mois entre la fin du contrat et la reprise, sauf exceptions. Les règles des pensions prenant effet à partir de 2027 sont à lire dans la fiche F13243.`,
    },
    {
      q: "Le cumul emploi-retraite permet-il d'acquérir de nouveaux droits ?",
      a: `Pour les pensions prenant effet avant 2027, en cumul intégral, l'activité peut ouvrir droit à une nouvelle pension, plafonnée à ${euros((RP.pass2026 * RP.tauxPassSecondePension) / 100)} bruts par an en 2026 et obtenue une seule fois par caisse de base ; en cumul plafonné, elle n'ouvre aucun droit. Pour les pensions à partir de 2027, le cumul est sans réduction et ouvre de nouveaux droits à partir de ${RP.ageCumulLibre} ans (fiche F13243).`,
    },
    {
      q: "Faut-il déclarer sa reprise d'activité à la caisse de retraite ?",
      a: "Oui. La reprise d'une activité après la liquidation de la pension se déclare à la caisse de retraite, qui peut demander des justificatifs de revenus. L'oubli de déclaration expose à des régularisations ou à des suspensions de pension. La démarche détaillée figure dans le guide dédié aux déclarations du cumul emploi-retraite.",
    },
  ],
};
