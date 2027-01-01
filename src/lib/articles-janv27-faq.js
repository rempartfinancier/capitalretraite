// FAQ des articles de janvier 2027 : alimentent la page et le JSON-LD (routes.jsx).
import { euros, pct, TRANSMISSION as T } from "../components/hypotheses.js";
import { AIDANT as A, AN_2027 as N, CREDIT as C, ENFANTS as E, HERITAGE as H, INVALIDITE as I, LEP, LIVRETS as L, MUTUELLE as M, NON_MARIES as NM, VEUVAGE as V, eurosCts } from "../components/hypotheses-articles.js";

export const FAQ_2027 = [
  { q: "Je suis retraité depuis 2024 : le nouveau cumul emploi-retraite me concerne-t-il ?", a: "Non. Les règles de 2027 visent les personnes qui obtiennent leur première pension à partir du 1er janvier 2027. Vous gardez les anciennes, même si vous reprenez un travail cette année." },
  { q: "L'âge de départ change-t-il en 2027 ?", a: "Non. Le calendrier en vigueur depuis le 1er septembre 2026 continue de s'appliquer : 63 ans et 3 mois pour une personne née en 1966, 63 ans et 6 mois pour 1967, 63 ans et 9 mois pour 1968, 64 ans à partir de 1969." },
  { q: "Quand verrai-je la hausse de ma retraite de base ?", a: "Sur la pension de janvier, que l'Assurance retraite verse le 9 février 2027." },
  { q: "L'abattement de 10 % baisse-t-il ma pension versée ?", a: `Non, votre caisse verse le même montant. C'est le revenu imposable qui augmente, car la déduction est désormais limitée à ${euros(N.abattementPensionsMax)} par foyer pour les pensions de retraite.` },
];

export const FAQ_HERITAGE = [
  { q: "Un héritage entre-t-il dans ma déclaration de revenus ?", a: "La somme reçue relève des droits de succession, pas de l'impôt sur le revenu. Ce que cet argent rapporte ensuite, intérêts, loyers ou gains, suit les règles habituelles de chaque placement." },
  { q: "Puis-je verser tout mon héritage sur un PER ?", a: "Rien n'interdit un gros versement, mais seule la part qui entre dans votre plafond de déduction réduit l'impôt. Le reste serait bloqué jusqu'à la retraite sans cet avantage." },
  { q: "Combien de temps pour payer les droits ?", a: `Ils se paient avec la déclaration de succession, à déposer dans les ${H.delaiDeclarationMois} mois pour un décès en France. Un paiement en plusieurs fois peut être demandé, contre des intérêts et une garantie.` },
  { q: "Cet argent appartient-il aussi à mon époux ?", a: "Sans contrat de mariage, ce que l'un reçoit par succession lui reste propre, à condition de pouvoir prouver l'origine des fonds. Gardez l'acte du notaire et évitez de tout mélanger sur un compte commun." },
];

export const FAQ_VEUVAGE = [
  { q: "La réversion est-elle versée automatiquement ?", a: `Non, il faut la demander. Si vous le faites dans les ${V.delaiRetroactiviteMois} mois qui suivent le décès, elle peut démarrer au premier jour du mois suivant le décès. Au-delà, elle ne remonte pas avant la demande.` },
  { q: "J'ai moins de 55 ans, à quoi ai-je droit ?", a: `L'allocation veuvage peut prendre le relais pendant deux ans au plus : ${eurosCts(V.allocationVeuvage)} nets par mois en 2026, sous condition de ressources. Il ne faut pas vivre de nouveau en couple.` },
  { q: "Le compte joint est-il bloqué ?", a: "Non, le titulaire survivant peut continuer à s'en servir. Les comptes ouverts au seul nom du défunt sont bloqués. Attention, la moitié du compte joint revient en principe à la succession." },
  { q: "Nous étions pacsés, ai-je droit à la réversion ?", a: "Non. Il faut avoir été marié, quel que soit le régime de retraite du défunt. Le partenaire de Pacs peut en revanche demander le capital décès de la Sécurité sociale et il est exonéré de droits de succession." },
  { q: "Dois-je payer des droits de succession ?", a: `L'époux survivant en est exonéré. Une déclaration de succession reste obligatoire dans la plupart des cas, avec une dispense sous conditions quand l'actif est inférieur à ${euros(50000)}.` },
];

export const FAQ_INVALIDITE = [
  { q: "L'invalidité me fait-elle perdre des trimestres ?", a: "Non. Chaque trimestre civil pendant lequel vous recevez trois mensualités de pension d'invalidité compte pour un trimestre de retraite." },
  { q: "Dois-je demander ma retraite à 62 ans si je suis invalide ?", a: `Si vous ne travaillez plus, le passage est en principe automatique à ${I.ageInaptitude} ans. Si vous travaillez encore, c'est à vous de la demander. Dans les deux cas, prenez contact avec votre caisse de retraite plusieurs mois avant.` },
  { q: "La pension d'invalidité est-elle imposable ?", a: "Elle peut être soumise à l'impôt sur le revenu et aux contributions sociales. La majoration versée pour l'aide d'une tierce personne en est exonérée." },
  { q: "Puis-je débloquer mon PER en 1re catégorie ?", a: "Non. Le déblocage pour invalidité demande un classement en 2e ou 3e catégorie. Il joue aussi pour l'invalidité de votre époux, de votre partenaire de Pacs ou de vos enfants." },
];

export const FAQ_AIDANT = [
  { q: "Mon employeur peut-il refuser le congé de proche aidant ?", a: "Non, si vous remplissez les conditions et respectez les délais. En revanche, le prendre par demi-journées ou à temps partiel demande son accord." },
  { q: "L'allocation du proche aidant est-elle versée tant que dure l'aide ?", a: `Non. Elle est limitée à ${A.ajpaJours} jours par personne aidée, à raison de ${A.ajpaJoursMois} jours par mois au plus.` },
  { q: "Dois-je payer l'Ehpad de mes parents ?", a: "Les enfants ont une obligation d'aide envers un parent dans le besoin, selon leurs moyens. Les gendres et belles-filles aussi, tant que le mariage dure. Ce sont d'abord les revenus du parent qui paient." },
  { q: "L'APA sera-t-elle reprise sur l'héritage ?", a: "Non, l'allocation personnalisée d'autonomie ne se récupère pas sur la succession. L'aide sociale à l'hébergement, elle, peut l'être." },
  { q: "Puis-je débloquer mon épargne salariale pour aider un parent ?", a: "L'activité de proche aidant fait partie des cas de déblocage du plan d'épargne entreprise. Demandez la liste des justificatifs au gestionnaire du plan." },
];

export const FAQ_CREDIT = [
  { q: "Quelle est la pénalité maximale pour rembourser par avance ?", a: `Elle est plafonnée à ${C.iraMoisInterets} mois d'intérêts sur la somme remboursée, sans pouvoir dépasser ${pct(C.iraPctCapital)} du capital restant dû. Votre contrat peut prévoir moins, ou rien.` },
  { q: "Faut-il rembourser un crédit à 1 % ?", a: `Le calcul dit non tant que le livret A rapporte ${pct(L.tauxPct)} net. Rembourser reste défendable si la mensualité est trop lourde pour votre future pension.` },
  { q: "La banque peut-elle refuser mon remboursement ?", a: `Elle ne peut pas refuser que vous soldiez le prêt. Pour un remboursement partiel, le contrat peut exiger au moins ${pct(C.minimumPctPret)} du montant initial.` },
  { q: "Puis-je partir à la retraite avec un crédit en cours ?", a: "Oui, rien ne l'interdit. Vérifiez seulement que la mensualité passe avec votre pension nette, et que l'assurance du prêt vous couvre encore à cet âge." },
];

export const FAQ_LIVRETS = [
  { q: "Combien peut-on mettre sur des livrets sans impôt ?", a: `${euros(L.livretAPlafond)} sur le livret A et ${euros(L.lddsPlafond)} sur le LDDS, par personne. Si vos revenus le permettent, le livret d'épargne populaire ajoute ${euros(LEP.plafond)}.` },
  { q: "Faut-il vider son livret A pour une assurance-vie ?", a: "Rarement en entier. Gardez-y votre réserve et les dépenses prévues dans les trois ans. Déplacez d'abord l'argent des livrets bancaires imposés." },
  { q: "Un fonds en euros peut-il perdre de l'argent ?", a: "L'assureur garantit le capital versé, selon les contrats avant ou après frais de gestion. Le rendement, lui, n'est pas garanti d'une année sur l'autre et peut être inférieur à l'inflation." },
  { q: "À 60 ans, est-il trop tard pour les actions ?", a: "Pas pour l'argent dont vous n'aurez pas besoin avant une dizaine d'années. La valeur peut chuter fortement entre-temps. Pour une dépense proche, c'est non." },
];

export const FAQ_NON_MARIES = [
  { q: "Le Pacs donne-t-il droit à la réversion après vingt ans ?", a: "Non. La durée du Pacs ou de la vie commune ne change rien. Il faut avoir été marié avec la personne décédée." },
  { q: "Mon concubin paiera-t-il des droits sur mon héritage ?", a: `Oui : ${pct(NM.tauxTiers)} après un abattement de ${euros(NM.abattementTiers)}, comme toute personne sans lien de parenté. Le partenaire de Pacs n'en paie pas.` },
  { q: "L'assurance-vie peut-elle revenir à mon concubin sans impôt ?", a: `Oui, jusqu'à ${euros(T.abattementSuccessionAvParBeneficiaire)} pour les versements faits avant 70 ans, tous contrats confondus à son profit.` },
  { q: "Ma réversion s'arrête-t-elle si je me remarie ?", a: "Celle de l'Agirc-Arrco, oui, et définitivement. Pour la retraite de base, les ressources du nouveau couple sont prises en compte." },
];

export const FAQ_ENFANTS = [
  { q: "Combien puis-je donner à mon enfant sans impôt ?", a: `Jusqu'à ${euros(E.donFamilial + T.abattementDonationParEnfant)} par parent et par enfant tous les ${T.renouvellementDonationAnnees} ans, en ajoutant le don familial en argent (donateur de moins de ${E.ageDonateur} ans, enfant majeur) et l'abattement général.` },
  { q: "Faut-il déclarer un virement à son enfant ?", a: "Un don d'argent se déclare dans le mois, même s'il est exonéré, et c'est à l'enfant de le faire. Un cadeau d'usage proportionné à vos moyens, pour un mariage ou un anniversaire, n'est pas concerné." },
  { q: "Un prêt sans intérêts à mon enfant est-il autorisé ?", a: `Oui. Faites un écrit à partir de ${euros(E.pretEcrit)}. Au-delà de ${euros(E.pretDeclaration)} dans l'année, le prêt doit être déclaré à l'administration fiscale.` },
  { q: "Puis-je reprendre un don si j'ai besoin d'argent ?", a: "En principe non. C'est pour cela qu'il faut vérifier votre budget de retraite avant, et garder votre réserve." },
];

export const FAQ_MUTUELLE = [
  { q: "Combien de temps puis-je garder la mutuelle de mon entreprise ?", a: "Sans limite de durée. Seule la hausse du prix est encadrée, et seulement pendant les trois premières années." },
  { q: "Quel est le délai pour la demander ?", a: `${M.delaiMois} mois à partir de la fin du contrat de travail. L'assureur doit vous envoyer sa proposition dans les ${M.propositionMois} mois.` },
  { q: "Mon conjoint reste-t-il couvert ?", a: "Ce n'est pas garanti. L'assureur n'est pas obligé de maintenir les garanties des membres de votre famille. Demandez une réponse écrite avant votre départ." },
  { q: "L'employeur continue-t-il à payer sa part ?", a: "La loi ne le prévoit pas : vous payez la cotisation entière. Certaines entreprises ont des accords plus favorables, renseignez-vous avant de partir." },
];
