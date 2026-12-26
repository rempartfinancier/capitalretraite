import { FISCALITE, V7_PROTEGER as V7, pct } from "../../components/hypotheses.js";

// FAQ « nouvelle taxe, blocage de l'assurance-vie » : le même tableau alimente la page et le JSON-LD (routes.jsx).
export const FAQ = [
  {
    q: "Faut-il s'attendre à une hausse des impôts sur l'épargne ?",
    a: `Personne ne peut le dire : la loi peut changer. En 2026, les prélèvements sociaux sont passés à ${pct(FISCALITE.prelevementsSociaux.per)} sur la plupart des revenus du capital, l'assurance-vie restant à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Pour le reste, ${V7.plf2027Statut}.`,
  },
  {
    q: "Le blocage de l'assurance-vie est-il vraiment possible ?",
    a: "Oui, temporairement. La loi Sapin 2 de 2016 permet au Haut Conseil de stabilité financière de limiter temporairement certaines opérations, dont le paiement des rachats, en cas de menace grave pour la stabilité financière. La mesure est limitée dans le temps, publiée et contestable en justice. À notre connaissance, aucune décision de ce type n'a été prise depuis 2016.",
  },
  {
    q: "Qui peut décider de bloquer les rachats d'une assurance-vie ?",
    a: "Pas l'assureur. L'article L. 631-2-1 du Code monétaire et financier confie ce pouvoir au Haut Conseil de stabilité financière (HCSF). Il agit sur proposition du gouverneur de la Banque de France, après avis de l'ACPR, et seulement s'il relève une menace grave et caractérisée pour la stabilité financière ou pour une partie significative du secteur de l'assurance.",
  },
  {
    q: "Le blocage de l'assurance-vie est-il définitif ?",
    a: "Non. La mesure a une durée limitée, qui peut être renouvelée si les conditions persistent, et elle peut être contestée devant le Conseil d'État. Elle peut porter sur tout ou partie des contrats. La durée exacte et les modalités dépendraient de la décision prise et du texte alors applicable.",
  },
  {
    q: "Le blocage de l'assurance-vie est-il la même chose que le blocage d'une SCPI ?",
    a: "Non. Sapin 2 est un outil public d'exception, activé pour préserver la stabilité financière. Quand une SCPI, un OPCI ou un fonds ralentit les retraits, c'est sa société de gestion qui applique ses propres règles de liquidité, souvent parce que les demandes de sortie dépassent les entrées, sans crise générale.",
  },
  {
    q: "L'assurance-vie est-elle concernée par la hausse des prélèvements sociaux de 2026 ?",
    a: `Selon les sources consultées en décembre 2026, la hausse à ${pct(FISCALITE.prelevementsSociaux.per)} décidée pour 2026 ne s'applique pas aux gains d'assurance-vie, qui restent à ${pct(FISCALITE.prelevementsSociaux.assuranceVie)}. Elle vise la plupart des autres revenus du capital. En cas de doute, le texte de la loi et le site impots.gouv.fr font référence.`,
  },
  {
    q: "Les anciens contrats d'assurance-vie gardent-ils leurs règles fiscales ?",
    a: "Certains, oui, selon leur date d'ouverture ou la date des versements. Un régime distinct s'applique par exemple à des primes versées avant septembre 2017. Les dates et conditions précises figurent sur Service-Public et dans les documents du contrat. Ces règles peuvent elles aussi évoluer.",
  },
  {
    q: "Que faire face à une annonce de réforme sur l'épargne ?",
    a: "Attendez le texte voté : entre l'annonce et la loi, beaucoup de mesures changent ou disparaissent. Vérifiez sur les sites officiels ce qui est adopté, puis chiffrez l'effet sur vos propres contrats. Méfiez-vous d'un rachat précipité, qui peut coûter plus que la mesure crainte.",
  },
];
