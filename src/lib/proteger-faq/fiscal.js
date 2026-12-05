import { FISCALITE, V7_PROTEGER as V7, pct } from "../../components/hypotheses.js";

// FAQ « nouvelle taxe, blocage de l'assurance-vie » : le même tableau alimente la page et le JSON-LD (routes.jsx).
export const FAQ = [
  {
    q: "Y aura-t-il une nouvelle taxe sur l'épargne ?",
    a: `Nul ne peut le dire : les règles fiscales relèvent de la loi et peuvent changer. Un changement récent est connu : les prélèvements sociaux sont passés à ${pct(FISCALITE.prelevementsSociaux.per)} sur la plupart des revenus du capital en 2026, l'assurance-vie restant à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Pour le reste, ${V7.plf2027Statut}.`,
  },
  {
    q: "Peut-on bloquer l'assurance-vie ?",
    a: "La loi dite Sapin 2 de 2016 permet au Haut Conseil de stabilité financière de limiter temporairement certaines opérations, dont le paiement des rachats, en cas de menace grave pour la stabilité financière. Cette mesure est encadrée : elle est limitée dans le temps, publiée et soumise à un recours. À notre connaissance, aucune décision de ce type n'a été prise depuis 2016.",
  },
  {
    q: "Qui peut décider de bloquer les rachats d'une assurance-vie ?",
    a: "Selon l'article L. 631-2-1 du Code monétaire et financier, c'est le Haut Conseil de stabilité financière (HCSF) qui peut décider d'une telle mesure, sur proposition du gouverneur de la Banque de France et après avis de l'ACPR. Il doit constater une menace grave et caractérisée pour la stabilité financière ou pour une partie significative des organismes d'assurance.",
  },
  {
    q: "Le blocage de l'assurance-vie est-il définitif ?",
    a: "Non, la loi le prévoit temporaire : la mesure a une durée limitée, qui peut être renouvelée si les conditions persistent, et elle peut être contestée devant le Conseil d'État. Elle peut porter sur tout ou partie des contrats. La durée exacte et les modalités dépendraient de la décision prise et du texte alors applicable.",
  },
  {
    q: "Le blocage de l'assurance-vie est-il la même chose que le blocage d'une SCPI ?",
    a: "Non. Le dispositif Sapin 2 relève d'une décision des autorités pour des raisons de stabilité financière. Les limitations de retrait d'un fonds, d'une SCPI ou d'un OPCI sont des mécanismes de gestion de la liquidité propres à chaque véhicule, prévus par ses règles et décidés par sa société de gestion. Les causes et les conséquences diffèrent.",
  },
  {
    q: "L'assurance-vie est-elle concernée par la hausse des prélèvements sociaux de 2026 ?",
    a: `Selon les sources consultées en décembre 2026, la hausse à ${pct(FISCALITE.prelevementsSociaux.per)} décidée pour 2026 ne s'applique pas aux gains d'assurance-vie, qui restent à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Elle vise la plupart des autres revenus du capital. Le texte de la loi et le site impots.gouv.fr restent la référence pour votre situation.`,
  },
  {
    q: "Les anciens contrats d'assurance-vie gardent-ils leurs règles fiscales ?",
    a: "Certains contrats anciens conservent des règles particulières selon leur date d'ouverture ou la date des versements : par exemple, un régime distinct s'applique à des primes versées avant septembre 2017. Les dates et conditions précises figurent sur Service-Public et les documents du contrat. Ces règles peuvent évoluer, et la situation de chacun diffère.",
  },
  {
    q: "Que faire face à une annonce de réforme sur l'épargne ?",
    a: "Une annonce n'est pas une loi : les projets sont souvent modifiés ou abandonnés. Il est utile de suivre les textes officiels, de relire ses contrats et de ne pas décider dans l'urgence, car une décision prise sous le coup de l'émotion peut coûter plus cher que la mesure redoutée. Un professionnel peut aider à examiner votre situation.",
  },
];
