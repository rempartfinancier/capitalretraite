import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { CtaBanner } from "../components/Layout.jsx";
import BlocLiberaux from "../components/BlocLiberaux.jsx";
import { plPublies } from "../lib/pl-registry.js";
import { indPublies } from "../lib/ind-registry.js";
import { salPublies } from "../lib/sal-registry.js";

// Chaque guide n'apparaît qu'une fois, classé dans sa catégorie la plus utile
// pour un visiteur qui découvre le site. Nouveau guide → ajouter une ligne ici.
const categories = [
  {
    id: "vue-ensemble",
    name: "Vue d'ensemble",
    items: [
      {
        to: "/guide/preparer-sa-retraite-guide-complet",
        title: "Préparer sa retraite : le guide complet",
        text: "Sept étapes, de vos droits à la transmission, avec tous les guides par étape.",
      },
      {
        to: "/guide/estimer-sa-pension-retraite-taux-de-remplacement",
        title: "Estimer sa pension de retraite et son taux de remplacement",
        text: "Retraite de base, points Agirc-Arrco, taux de remplacement : la méthode pour estimer sa pension.",
      },
      {
        to: "/guide/preparer-sa-retraite-a-40-ans",
        title: "Préparer sa retraite à 40 ans : le plan d'action",
        text: "Un plan d'action en six étapes pour préparer sa retraite à 40 ans, de la lecture du relevé de carrière au choix des enveloppes.",
      },
      {
        to: "/guide/preparer-sa-retraite-a-50-ans",
        title: "Préparer sa retraite à 50 ans : rattraper et sécuriser",
        text: "Bilan des trimestres, rattrapage et sécurisation progressive : que faire à 50 ans avec 14 ans devant soi.",
      },
      {
        to: "/guide/epargne-retraite-en-couple-et-transmission",
        title: "Épargne retraite en couple et transmission",
        text: "Répartir PER et assurance-vie à deux, clause bénéficiaire, réversion et transmission.",
      },
      {
        to: "/guide/meilleure-enveloppe-retraite",
        title: "Quelle est la meilleure enveloppe pour préparer sa retraite ?",
        text: "Notre classement par objectif — consommer, transmettre, garder la main — plutôt qu'un vainqueur unique.",
      },
      {
        to: "/guide/combien-faut-il-epargner-pour-la-retraite",
        title: "Combien faut-il vraiment épargner pour la retraite ?",
        text: "Taux de remplacement, niveau de vie cible : une réponse structurée, sans chiffre magique.",
      },
      {
        to: "/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine",
        title: "Combien coûte un conseiller en gestion de patrimoine ?",
        text: "Rétrocessions, honoraires, conflits d'intérêts : la question que la profession esquive.",
      },
      {
        to: "/guide/conseiller-ou-gerer-seul-sa-retraite",
        title: "Faut-il un conseiller en gestion de patrimoine, ou peut-on tout gérer seul ?",
        text: "Ce qu'on peut vraiment faire seul aujourd'hui, et ce qui devient difficile sans accompagnement.",
      },
      {
        to: "/guide/combien-epargner-par-mois-pour-la-retraite-selon-age",
        title: "Combien épargner par mois pour sa retraite selon l'âge ?",
        text: "Le tableau de l'épargne mensuelle à 30, 40 et 50 ans, selon le complément visé et le rendement supposé.",
      },
      {
        to: "/guide/capital-retraite-objectif-et-construction",
        title: "Capital retraite : quel objectif viser et comment le construire",
        text: "De l'objectif de revenu au capital à réunir : la grille de lecture et les enveloppes pour le construire.",
      },
      {
        to: "/guide/investir-100000-euros-pour-la-retraite",
        title: "Investir 100 000 € pour la retraite : démarche selon l'âge",
        text: "Sept étapes et trois profils composites (45, 55, 62 ans) pour répartir 100 000 € entre PER, AV, PEA et immobilier.",
      },
    ],
  },
  {
    id: "capitalisation",
    name: "Retraite par capitalisation",
    items: [
      {
        to: "/guide/2-euros-de-retraite-pour-1-euro-cotise",
        title: "Recevoir 2 € de retraite pour 1 € cotisé, est-ce une bonne affaire ?",
        text: "Le calcul après inflation, la comparaison avec 500 € par mois placés pendant 43 ans, et ce qu'elle oublie.",
      },
      {
        to: "/guide/retraite-par-capitalisation-guide-complet",
        title: "Retraite par capitalisation : le guide complet",
        text: "Définition, enveloppes en France, pays étrangers, risques, fiscalité et plan d'action : la référence sur la capitalisation.",
      },
      {
        to: "/guide/capitalisation-ou-repartition-differences-risques",
        title: "Capitalisation ou répartition : différences, rendement, risques",
        text: "Qui paie, qui porte quel risque, quel rendement : les deux logiques comparées sans parti pris.",
      },
      {
        to: "/guide/retraite-par-capitalisation-en-france-quelles-enveloppes",
        title: "Retraite par capitalisation en France : quelles enveloppes ?",
        text: "PER, épargne salariale, RAFP, assurance-vie, PEA, immobilier : ce qui existe en France et ses limites.",
      },
      {
        to: "/guide/retraite-par-capitalisation-pays-etrangers-enseignements",
        title: "Retraite par capitalisation à l'étranger : pays et enseignements",
        text: "Pays-Bas, Danemark, Suède, Royaume-Uni, Australie, Chili : données OCDE et enseignements prudents.",
      },
      {
        to: "/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor",
        title: "La retraite par répartition est-elle en danger ? Ce que dit le COR",
        text: "Ce que projette le COR, ce qui est certain, ce qui ne l'est pas, et ce que chacun peut faire sans dramatiser.",
      },
      {
        to: "/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu",
        title: "Combien capitaliser pour sa retraite : trois scénarios chiffrés",
        text: "Sans compter sur la pension : capital et effort d'épargne à 30, 40, 50 et 55 ans pour viser 500 ou 1 000 € par mois, en trois scénarios.",
      },
      {
        to: "/guide/risques-retraite-par-capitalisation-inflation-krach-longevite",
        title: "Risques de la retraite par capitalisation : inflation, krach, longévité",
        text: "Inflation, krach, ordre des rendements, longévité, frais, règles : chaque risque, son ordre de grandeur, ses parades.",
      },
      {
        to: "/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea",
        title: "Fiscalité de la retraite par capitalisation : PER, assurance-vie, PEA",
        text: "Entrée, détention, sortie : la fiscalité comparée du PER, de l'assurance-vie et du PEA, exemples calculés.",
      },
      {
        to: "/guide/capitalisation-retraite-fonctionnaires-independants-cadres",
        title: "Capitaliser sa retraite : fonctionnaires, indépendants, cadres",
        text: "RAFP, PER, anciens contrats Madelin, Agirc-Arrco : compléter sa retraite selon son statut, avec cas chiffrés.",
      },
      {
        to: "/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas",
        title: "Construire sa retraite par capitalisation : plan pas à pas",
        text: "Objectif, enveloppes, ETF, SCPI, LMNP, couple : un plan en étapes, avec erreurs fréquentes et check-list.",
      },
    ],
  },
  {
    id: "comparatifs",
    name: "Comparatifs entre enveloppes",
    items: [
      {
        to: "/guide/completer-sa-retraite-sans-per",
        title: "Compléter sa retraite sans PER : les alternatives",
        text: "AV, PEA, immobilier, épargne salariale, surcote : un comparatif qualitatif des alternatives au PER.",
      },
      {
        to: "/guide/per-vs-assurance-vie-retraite",
        title: "PER ou assurance-vie pour la retraite : le vrai comparatif",
        text: "Fiscalité à l'entrée vs à la sortie, liquidité, succession : sans réponse toute faite.",
      },
      {
        to: "/guide/pea-ou-per-pour-la-retraite",
        title: "PEA ou PER pour préparer sa retraite ?",
        text: "Deux enveloppes que tout oppose : consommer de son vivant, ou transmettre.",
      },
      {
        to: "/guide/pea-ou-assurance-vie",
        title: "PEA ou assurance-vie : lequel choisir pour la retraite ?",
        text: "La machine à capitaliser en actions contre le couteau suisse patrimonial.",
      },
      {
        to: "/guide/etf-ou-fonds-actifs",
        title: "ETF ou fonds de gestion active : le vrai match",
        text: "Le débat sans caricature — ni culte de l'indiciel, ni défense corporatiste des fonds chargés.",
      },
      {
        to: "/guide/immobilier-locatif-ou-assurance-vie",
        title: "Immobilier locatif ou assurance-vie pour préparer sa retraite ?",
        text: "Effet de levier du crédit contre polyvalence fiscale : deux logiques de constitution de capital.",
      },
      {
        to: "/guide/per-ou-immobilier-locatif",
        title: "PER ou immobilier locatif : lequel privilégier pour transmettre ?",
        text: "Deux façons de protéger sa famille — l'abattement successoral du PER face au démembrement immobilier.",
      },
      {
        to: "/guide/gestion-pilotee-ou-gestion-libre",
        title: "Gestion pilotée ou gestion libre : que choisir ?",
        text: "Sur un PER ou une assurance-vie, déléguer les choix d'investissement ou les garder en main.",
      },
      {
        to: "/guide/donation-ou-assurance-vie-transmission",
        title: "Donation ou assurance-vie : comment transmettre à ses enfants ?",
        text: "Deux logiques de transmission différentes, souvent complémentaires plutôt que concurrentes.",
      },
      {
        to: "/guide/per-ou-assurance-vie-selon-age-et-tmi",
        title: "PER ou assurance-vie : le choix selon l'âge et la TMI",
        text: "Âge, tranche marginale, horizon : l'économie d'impôt du PER comparée à la fiscalité de l'assurance-vie, chiffres à l'appui.",
      },
      {
        to: "/guide/rachat-de-trimestres-ou-per-que-choisir",
        title: "Rachat de trimestres ou PER : que choisir ?",
        text: "Pension viagère ou capital ? Les critères pour arbitrer entre rachat de trimestres et PER, chiffres à l'appui.",
      },
      {
        to: "/guide/investir-50000-euros-pour-la-retraite",
        title: "Investir 50 000 € pour la retraite",
        text: "Réserve, plafond PER, PEA, assurance-vie ou SCPI : la démarche pour 50 000 €, avec trois profils chiffrés.",
      },
      {
        to: "/guide/investir-200000-euros-pour-la-retraite",
        title: "Investir 200 000 € pour la retraite",
        text: "Garanties, ordre de remplissage des enveloppes, immobilier ou financier, sortie et transmission pour 200 000 €.",
      },
    ],
  },
  {
    id: "per",
    name: "PER",
    items: [
      {
        to: "/guide/verser-sur-son-per-juste-avant-la-retraite",
        title: "Faut-il verser sur son PER juste avant la retraite ?",
        text: "Le même versement de 10 000 € avec deux sorties différentes, et les cas où il vaut mieux s'abstenir.",
      },
      {
        to: "/guide/per-erreurs-couteuses-sortie-capital-cas-chiffres",
        title: "PER : les 7 erreurs qui coûtent cher (cas chiffrés)",
        text: "Sortie en une fois ou étalée, TMI, case 6NS, frais, plafonds : le coût chiffré de chaque erreur sur trois profils.",
      },
      {
        to: "/guide/per-entreprise-ou-per-individuel",
        title: "PER d'entreprise ou PER individuel : lequel choisir ?",
        text: "Abondement, frais, supports, déblocage et sort du plan d'entreprise après un départ.",
      },
      {
        to: "/guide/faut-il-ouvrir-un-per",
        title: "Faut-il ouvrir un PER ? Les cas où la réponse est non",
        text: "Le PER n'est pas la solution magique pour la retraite — voici quand l'ouvrir est une erreur.",
      },
      {
        to: "/guide/per-bancaire-frais-gestion-horizon",
        title: "PER bancaire : frais, gestion à horizon, supports maison",
        text: "Ce qu'il faut vérifier sur votre PER actuel avant de le juger.",
      },
      {
        to: "/guide/combien-coute-un-per",
        title: "Combien coûte un PER, vraiment ?",
        text: "La grille des frais poste par poste, du versement à la sortie.",
      },
      {
        to: "/guide/plafond-per-versement-avant-31-decembre-2026",
        title: "Plafond PER 2026 : jusqu'à quand verser, et combien déduire ?",
        text: "Date limite du 31 décembre, plancher et plafond, ligne à lire sur l'avis d'impôt, reports sur 3 ou 5 ans.",
      },
      {
        to: "/guide/quel-est-le-meilleur-per",
        title: "Quel est le meilleur PER ?",
        text: "Guide d'achat : huit critères, profils types, alternatives, frais et étapes pour choisir son contrat.",
      },
      {
        to: "/guide/fiscalite-sortie-per",
        title: "Fiscalité de sortie du PER : capital ou rente ?",
        text: "Impôt sur le revenu, prélèvements sociaux, fractionnement : un sujet technique rendu lisible.",
      },
      {
        to: "/guide/deblocage-anticipe-per",
        title: "Déblocage anticipé du PER : les 6 cas et leur fiscalité",
        text: "Accidents de la vie ou achat de la résidence principale : deux régimes fiscaux très différents, et deux pièges coûteux.",
      },
      {
        to: "/guide/a-quel-age-commencer-per",
        title: "À quel âge ouvrir un PER ?",
        text: "Le plus tôt possible — mais pas pour tout le monde. Pourquoi il n'est pas trop tard à 50 ans.",
      },
      {
        to: "/guide/ouvrir-un-per-etapes-documents-delais",
        title: "Ouvrir un PER : étapes, documents, délais, frais",
        text: "Ouvrir un PER : conditions, pièces, délais et frais, du formulaire en ligne au premier versement.",
      },
      {
        to: "/guide/transferer-son-per-frais-demarche",
        title: "Transférer son PER : frais, délais, démarche",
        text: "Changer de PER sans le casser : frais plafonnés, délais, ce qui est conservé, PERP et Madelin inclus.",
      },
      {
        to: "/guide/declarer-versements-per-impots-case-6ns",
        title: "Déclarer ses versements PER aux impôts (case 6NS)",
        text: "Reporter ses versements PER dans la bonne case, lire son plafond et conserver les justificatifs.",
      },
      {
        to: "/guide/liquider-son-per-a-la-retraite-demarche",
        title: "Liquider son PER à la retraite : démarche",
        text: "Sortir de son PER à la retraite : demande, options de sortie et impôt selon l'origine des versements.",
      },
      {
        to: "/guide/debloquer-pee-perco-depart-retraite",
        title: "Débloquer son PEE et son PERCO à la retraite",
        text: "PEE, PERCO, PER collectif : ce qui se débloque, la fiscalité, la démarche et le transfert vers un PER.",
      },
    ],
  },
  {
    id: "assurance-vie",
    name: "Assurance-vie",
    items: [
      {
        to: "/guide/assurance-vie-commune-entre-epoux",
        title: "Assurance-vie commune entre époux, ce qu'il faut savoir avant de signer",
        text: "Qui peut retirer l'argent, que se passe-t-il au premier décès, et pourquoi deux contrats font souvent aussi bien.",
      },
      {
        to: "/guide/contrat-de-capitalisation-apres-70-ans-succession-cas-chiffres",
        title: "Contrat de capitalisation après 70 ans : droits chiffrés",
        text: "Veuve de 72 ans, concubin, société : les droits de succession en capitalisation, assurance-vie et donation.",
      },
      {
        to: "/guide/assurance-vie-luxembourgeoise-pieges-cout-amende-declaration",
        title: "Assurance-vie luxembourgeoise : pièges, coût, amende",
        text: "Coût sur dix ans, déclaration obligatoire, amende de l'article 1766, garantie : six pièges et trois profils.",
      },
      {
        to: "/guide/assurance-vie-retraite-impot-sur-les-rachats-cas-chiffres",
        title: "Assurance-vie à la retraite : l'impôt sur vos rachats",
        text: "Cinq rachats chiffrés : abattement annuel, taux de 7,5 %, seuil de 150 000 €, couple ou personne seule.",
      },
      {
        to: "/guide/comment-choisir-son-contrat-de-capitalisation",
        title: "Contrat de capitalisation : comment le choisir ?",
        text: "Guide d'achat : critères de choix, différences avec l'assurance-vie, coût réel, donation, succession, souscription.",
      },
      {
        to: "/guide/choisir-intermediaire-assurance-vie-luxembourgeoise",
        title: "Assurance-vie luxembourgeoise : par qui passer, quel coût ?",
        text: "Rémunération de l'intermédiaire, frais réels et questions à poser avant de signer.",
      },
      {
        to: "/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans",
        title: "Assurance-vie à 55 ans : fonds euros ou UC ?",
        text: "À 55 ans, raisonner par horizon plutôt que de choisir entre fonds euros et UC.",
      },
      {
        to: "/guide/pourquoi-votre-assurance-vie-rapporte-peu",
        title: "Pourquoi votre assurance-vie rapporte si peu",
        text: "Fonds euros, frais, gestion pilotée : les mécanismes qui rognent le rendement — et comment auditer le vôtre.",
      },
      {
        to: "/guide/risques-assurance-vie",
        title: "Les risques réels de l'assurance-vie",
        text: "Créance sur l'assureur, loi Sapin 2, unités de compte : sans tabou ni catastrophisme.",
      },
      {
        to: "/guide/combien-coute-une-assurance-vie",
        title: "Combien coûte une assurance-vie ?",
        text: "La grille poste par poste : entrée, gestion, supports, arbitrage, gestion pilotée.",
      },
      {
        to: "/guide/meilleure-assurance-vie-retraite",
        title: "Quelle est la meilleure assurance-vie pour la retraite ?",
        text: "Le comparatif par profil : tout faire seul, ou être accompagné.",
      },
      {
        to: "/guide/assurance-vie-luxembourgeoise",
        title: "Assurance-vie luxembourgeoise : pour qui ?",
        text: "Triangle de sécurité, neutralité fiscale : ce que ça change vraiment, et pour quels patrimoines.",
      },
      {
        to: "/guide/assurance-vie-apres-8-ans-fiscalite-et-rente",
        title: "Assurance-vie après 8 ans : fiscalité, abattement et rente",
        text: "Ce qui change au 8e anniversaire et comment la rente viagère est imposée, avec des exemples chiffrés.",
      },
      {
        to: "/guide/comment-ouvrir-une-assurance-vie-etapes",
        title: "Comment ouvrir une assurance-vie : étapes, documents, frais",
        text: "Les étapes d'une souscription : documents, frais, clause, renonciation.",
      },
      {
        to: "/guide/transferer-assurance-vie-sans-perdre-anteriorite",
        title: "Transférer son assurance-vie sans perdre l'antériorité ?",
        text: "Peut-on changer d'assureur sans perdre l'antériorité ? Coût et alternatives.",
      },
      {
        to: "/guide/clause-beneficiaire-assurance-vie-comment-la-rediger",
        title: "Clause bénéficiaire d'assurance-vie : comment la rédiger",
        text: "Rédiger sa clause : types, ordre, mineur, fiscalité du capital transmis.",
      },
      {
        to: "/guide/assurance-vie-garantie-repartir-plusieurs-contrats",
        title: "Assurance-vie : garantie et répartition entre contrats",
        text: "FGAP, garantie des dépôts, répartir 100 000 € entre contrats : l'essentiel.",
      },
      {
        to: "/guide/assurance-vie-a-60-ans-ou-a-la-retraite",
        title: "Assurance-vie à 60 ans : ouvrir, garder ou racheter ?",
        text: "Ouvrir, garder, racheter ou alimenter : la décision et la démarche à 60 ans, avec un exemple chiffré avant et après 8 ans.",
      },
      {
        to: "/guide/assurance-vie-apres-70-ans-fiscalite-succession",
        title: "Assurance-vie après 70 ans : fiscalité et succession (757 B)",
        text: "Article 757 B, abattement global, intérêts exonérés et déclaration : ce qui change après 70 ans, exemple calculé.",
      },
      {
        to: "/guide/declarer-rachat-assurance-vie-sortie-per",
        title: "Déclarer un rachat d'assurance-vie ou une sortie de PER",
        text: "IFU, acompte, option barème, cases de report : la marche à suivre pour déclarer un rachat d'assurance-vie ou un PER.",
      },
      {
        to: "/guide/ouvrir-assurance-vie-luxembourgeoise-etapes",
        title: "Ouvrir une assurance-vie luxembourgeoise",
        text: "Intermédiaire, dossier, déclaration du contrat à l'étranger, frais et fiscalité : la démarche d'ouverture pas à pas.",
      },
      {
        to: "/guide/modifier-clause-beneficiaire-assurance-vie-demarche",
        title: "Modifier la clause bénéficiaire d'une assurance-vie",
        text: "Courrier, avenant ou en ligne, bénéficiaire acceptant, divorce ou naissance : la démarche pour modifier sa clause.",
      },
    ],
  },
  {
    id: "pea",
    name: "PEA",
    items: [
      {
        to: "/guide/pea-banque-ou-courtier",
        title: "PEA : banque ou courtier en ligne ?",
        text: "Le même PEA peut coûter plusieurs fois plus cher selon l'établissement.",
      },
      {
        to: "/guide/inconvenients-du-pea",
        title: "Les inconvénients du PEA",
        text: "Plafond, rigidité, succession : pourquoi il reste central dans une stratégie retraite malgré tout.",
      },
      {
        to: "/guide/pea-en-ligne-comment-choisir-pour-la-retraite",
        title: "PEA en ligne : comment choisir et l'utiliser pour la retraite",
        text: "Critères de choix, frais à comparer, étapes d'ouverture et rôle du PEA pour préparer la retraite.",
      },
      {
        to: "/guide/transferer-son-pea-procedure-frais",
        title: "Transférer son PEA : procédure, délais et frais à comparer",
        text: "PEA : comment changer d'établissement sans perdre l'ancienneté, avec les frais et un calcul.",
      },
      {
        to: "/guide/sortir-du-pea-a-la-retraite-retrait-rente",
        title: "Sortir du PEA à la retraite : retraits, rente et fiscalité",
        text: "Retirer du PEA ou le convertir en rente : procédure, fiscalité et cas chiffrés.",
      },
      {
        to: "/guide/ouvrir-un-pea-a-60-ans-ou-plus",
        title: "Ouvrir un PEA à 60 ans ou plus",
        text: "Pas d'âge limite, mais un horizon de 5 ans : quand ouvrir un PEA passé 60 ans, avec un exemple chiffré.",
      },
    ],
  },
  {
    id: "immobilier",
    name: "Immobilier",
    items: [
      {
        to: "/guide/scpi-retraite-rendement-net-apres-impot-cas-chiffres",
        title: "SCPI à la retraite : rendement net après impôt",
        text: "Un taux de 4,5 % brut devient 2,4 à 3,6 % net : calcul selon TMI, micro-foncier, frais d'entrée et prix de sortie.",
      },
      {
        to: "/guide/immobilier-et-retraite-guide-complet",
        title: "Immobilier et retraite : le guide complet",
        text: "Véhicule, financement, fiscalité, risques et retraite : le cluster immobilier en une carte.",
      },
      {
        to: "/guide/lmnp-risques",
        title: "LMNP : les risques que l'on vous cache",
        text: "Amortissement, réforme fiscale, dépendance à l'exploitant : au-delà de l'argument de vente.",
      },
      {
        to: "/guide/lmnp-ou-locatif-nu",
        title: "LMNP ou locatif nu : lequel choisir pour la retraite ?",
        text: "Deux régimes fiscaux, deux niveaux de gestion — le comparatif sans jargon.",
      },
      {
        to: "/guide/combien-coute-un-investissement-locatif",
        title: "Combien coûte réellement un investissement locatif ?",
        text: "Notaire, gestion, vacance, fiscalité : le rendement brut n'est jamais le rendement net.",
      },
      {
        to: "/guide/cinq-erreurs-investissement-locatif-retraite",
        title: "Les 5 erreurs les plus coûteuses de l'investissement locatif retraite",
        text: "Les fausses boussoles qui plombent un projet immobilier — et comment les éviter.",
      },
      {
        to: "/guide/scpi-preparer-sa-retraite",
        title: "SCPI et retraite : revenus, frais et risques de liquidité",
        text: "Taux de distribution 2025, parts en attente de retrait, huit questions à poser avant de souscrire.",
      },
      {
        to: "/guide/scpi-a-credit-ou-comptant",
        title: "SCPI à crédit ou au comptant : le calcul et les risques",
        text: "Mensualité, intérêts déductibles, effort réel et scénario de baisse du prix de part.",
      },
      {
        to: "/guide/scpi-assurance-vie-ou-per",
        title: "SCPI en direct, en assurance-vie ou dans un PER ?",
        text: "Fiscalité, frais du contrat, liquidité et transmission selon l'enveloppe qui détient les parts.",
      },
      {
        to: "/guide/scpi-fiscalite-revenus-plus-values",
        title: "Fiscalité des SCPI : revenus, plus-values et IFI",
        text: "Revenus fonciers, revenus étrangers, plus-value à la revente : ce qui se déclare, exemple chiffré.",
      },
      {
        to: "/guide/lmnp-residence-geree-retraite",
        title: "LMNP en résidence gérée : senior, EHPAD, étudiante",
        text: "Bail commercial, loyers, exploitant : ce que vaut ce revenu pour la retraite.",
      },
      {
        to: "/guide/lmnp-reforme-amortissement-plus-value",
        title: "LMNP : l'amortissement réintégré dans la plus-value",
        text: "Ce que change la loi de finances 2025 à la revente, exceptions et exemple avant/après.",
      },
      {
        to: "/guide/demembrement-nue-propriete-retraite",
        title: "Démembrement et nue-propriété pour préparer sa retraite",
        text: "Barème de l'usufruit, usufruit temporaire, donation avec réserve d'usufruit.",
      },
      {
        to: "/guide/immobilier-a-la-retraite-revenus-transmission",
        title: "Immobilier à la retraite : revenus, vente et transmission",
        text: "Loyers et CSG des pensions, plus-value, viager, donation : garder, déléguer, vendre ou transmettre.",
      },
      {
        to: "/guide/scpi-ou-lmnp-pour-completer-sa-retraite",
        title: "SCPI ou LMNP pour compléter sa retraite : comment choisir ?",
        text: "SCPI ou LMNP : les critères pour décider, risques et fiscalité, exemple chiffré.",
      },
      {
        to: "/guide/comment-choisir-une-scpi-checklist",
        title: "Comment choisir une SCPI : la check-list avant de souscrire",
        text: "Guide d'achat : dix points à vérifier, profils, direct, assurance-vie ou PER, alternatives, coût réel, souscription.",
      },
      {
        to: "/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations",
        title: "Revenus locatifs et retraite : cumul, impôts, cotisations",
        text: "Loyers et pension : aucun plafond de cumul, mais impôts et prélèvements sociaux. Cas chiffré.",
      },
      {
        to: "/guide/pret-viager-hypothecaire-ou-viager-retraite",
        title: "Prêt viager hypothécaire ou viager : que choisir ?",
        text: "Conditions, intérêts capitalisés, remboursement au décès et comparaison avec la vente en viager, chiffrée.",
      },
      {
        to: "/guide/scpi-demembrement-temporaire-retraite",
        title: "SCPI en démembrement temporaire avant la retraite",
        text: "Décote, pas de revenus pendant la durée, reconstitution de la pleine propriété, risques : exemple chiffré neutre.",
      },
    ],
  },
  {
    id: "decumulation",
    name: "Décumulation",
    items: [
      {
        to: "/guide/inconvenients-rente-viagere",
        title: "Rente viagère : les inconvénients qu'on ne vous dit jamais",
        text: "Aliénation définitive du capital, taux figé : ce qu'implique vraiment ce choix irréversible.",
      },
      {
        to: "/guide/rente-viagere-ou-retraits-programmes",
        title: "Rente viagère ou retraits programmés : comment choisir ?",
        text: "Sécurité du revenu à vie contre capital transmissible — simulateur à l'appui.",
      },
      {
        to: "/guide/ordre-de-decaissement-retraite",
        title: "L'ordre de décaissement : l'erreur qui coûte cher à la retraite",
        text: "Par quelle enveloppe commencer quand vient le moment de consommer son capital.",
      },
      {
        to: "/guide/rachat-partiel-assurance-vie-imposition",
        title: "Rachat partiel d'assurance-vie : comment est-il imposé ?",
        text: "Part de gains, avant et après 8 ans, abattement, prélèvements sociaux : la formule et trois cas chiffrés.",
      },
      {
        to: "/guide/combien-retirer-par-mois-capital-retraite",
        title: "Combien retirer par mois d'un capital retraite ?",
        text: "Règle des 4 %, taux de retrait et risque de séquence : un rythme de retrait se teste, il ne se décrète pas.",
      },
      {
        to: "/guide/capital-necessaire-completer-pension-retraite-65-ans",
        title: "Retraite à 65 ans : quel capital pour compléter sa pension ?",
        text: "De l'écart de revenu au capital à constituer : trois méthodes de calcul comparées sur un même exemple.",
      },
      {
        to: "/guide/rente-viagere-calcul-montant-taux-de-conversion",
        title: "Rente viagère : comment calcule-t-on le montant ?",
        text: "Taux de conversion, âge, options, inflation : ce qui détermine la rente et comment comparer deux offres.",
      },
      {
        to: "/guide/fiscalite-rente-viagere-titre-onereux",
        title: "Fiscalité de la rente viagère à titre onéreux : quelle fraction est imposée ?",
        text: "La fraction imposable dépend de l'âge au premier versement : barème, prélèvements sociaux et exemple chiffré.",
      },
      {
        to: "/guide/rachats-programmes-assurance-vie-retraite",
        title: "Rachats programmés d'assurance-vie : se verser un revenu régulier",
        text: "Fréquence, montant, supports vendus, fiscalité : comment mettre en place et piloter des rachats programmés.",
      },
      {
        to: "/guide/a-quel-age-recuperer-son-capital-retraite",
        title: "À quel âge peut-on récupérer son capital retraite ?",
        text: "Calendrier par enveloppe (PER, assurance-vie, PEA) et démarches : quand et comment sortir son capital.",
      },
      {
        to: "/guide/vendre-sa-residence-principale-completer-retraite",
        title: "Vendre sa résidence principale pour compléter sa retraite",
        text: "Plus-value exonérée, vendre et louer ou racheter plus petit, frais, emploi du capital : deux scénarios chiffrés.",
      },
    ],
  },
  {
    id: "mecanique-retraite",
    name: "Comprendre le système de retraite",
    items: [
      {
        to: "/guide/rachat-trimestres-pieges-delai-amortissement-cas-chiffres",
        title: "Rachat de trimestres : 6 pièges et délai d'amortissement",
        text: "En combien d'années un rachat est-il remboursé ? Six pièges et trois leviers comparés sur des cas chiffrés.",
      },
      {
        to: "/guide/age-de-depart-retraite-trimestres-duree-assurance",
        title: "Âge de départ retraite, trimestres et durée d'assurance",
        text: "Âge légal, durée d'assurance, trimestres comptés : les repères pour dater son départ.",
      },
      {
        to: "/guide/retraite-complementaire-agirc-arrco-cadres-calcul",
        title: "Retraite Agirc-Arrco des cadres : comment est-elle calculée ?",
        text: "Du salaire aux points, des points à la pension : le calcul pas à pas avec les paramètres 2026.",
      },
      {
        to: "/guide/verifier-releve-de-carriere-retraite",
        title: "Relevé de carrière : comment le vérifier et corriger les erreurs",
        text: "Le document qui conditionne tout le reste — et les six périodes où les oublis se concentrent.",
      },
      {
        to: "/guide/combien-coute-rachat-trimestres-retraite",
        title: "Combien coûte le rachat de trimestres pour la retraite ?",
        text: "Ce qui détermine le prix d'un trimestre racheté, et quand l'opération est vraiment rentable.",
      },
      {
        to: "/guide/cumul-emploi-retraite-comment-ca-marche",
        title: "Cumul emploi-retraite : comment ça marche ?",
        text: "Cumul intégral ou plafonné, droits à la retraite : les règles expliquées simplement.",
      },
      {
        to: "/guide/retraite-progressive-ou-cumul-emploi-retraite",
        title: "Retraite progressive ou cumul emploi-retraite : quelle différence ?",
        text: "Âge, trimestres, pension versée, employeur, règles 2027 : le tableau comparatif et un exemple à 60 %.",
      },
      {
        to: "/guide/surcote-decote-retraite",
        title: "Surcote ou décote : comment ça se calcule ?",
        text: "1,25 % par trimestre, dans un sens ou dans l'autre — un mécanisme à anticiper, pas à subir.",
      },
      {
        to: "/guide/demande-de-retraite-demarches-calendrier",
        title: "Demande de retraite : démarches et calendrier mois par mois",
        text: "Quand déposer sa demande de retraite, quels documents, premier versement : le calendrier mois par mois.",
      },
      {
        to: "/guide/retraite-anticipee-carriere-longue-conditions",
        title: "Retraite anticipée carrière longue : conditions et démarche",
        text: "Carrière longue : conditions de début d'activité, attestation, pièges et effet sur l'épargne à constituer.",
      },
      {
        to: "/guide/pension-de-reversion-conditions-demarche",
        title: "Pension de réversion : conditions, plafond et démarche",
        text: "Pension de réversion : qui y a droit, taux, plafond de ressources, démarche et exemple chiffré.",
      },
      {
        to: "/guide/csg-retraite-taux-selon-revenu-fiscal",
        title: "CSG sur la retraite : quel taux selon le revenu fiscal ?",
        text: "Taux zéro, 3,8 %, 6,6 % ou 8,3 % : les seuils, la lecture de l'avis d'imposition et l'effet d'un changement de taux.",
      },
      {
        to: "/guide/retraite-progressive-demarche-delais-employeur",
        title: "Retraite progressive : la démarche et les délais",
        text: "Lettre à l'employeur, demande en ligne, délais et fraction de pension : la marche à suivre pour passer à temps partiel.",
      },
      {
        to: "/guide/racheter-des-trimestres-demarche-option-deduction",
        title: "Racheter des trimestres : la démarche",
        text: "Simulation, option 1 ou 2, étalement du paiement et déduction fiscale : la procédure de rachat pas à pas.",
      },
      {
        to: "/guide/reconstitution-de-carriere-demande-justificatifs",
        title: "Reconstitution de carrière : comment la demander",
        text: "Période manquante sur le relevé ? La démarche, les justificatifs à fournir et les interlocuteurs selon le régime.",
      },
      {
        to: "/guide/majoration-pension-enfants-trimestres-maternite",
        title: "Majoration de pension pour enfants et trimestres maternité",
        text: "Trimestres maternité, congé parental, majoration de 10 % à 3 enfants : droits, pièces à fournir et exemple chiffré.",
      },
      {
        to: "/guide/cumul-emploi-retraite-demarches-declarations",
        title: "Cumul emploi-retraite : démarches et déclarations",
        text: "Déclarer sa reprise d'activité en retraite : conditions, délai de 6 mois, plafond, droits nouveaux, avec exemples chiffrés.",
      },
    ],
  },
  {
    id: "profils-specifiques",
    name: "Profils spécifiques",
    items: [
      {
        to: "/guide/licenciement-58-60-ans-avant-retraite",
        title: "Licencié à 58, 59 ou 60 ans, comment tenir jusqu'à la retraite",
        text: "Combien de mois le chômage couvre, ce que deviennent les trimestres et quelle épargne utiliser d'abord.",
      },
      {
        to: "/guide/divorce-apres-55-ans-retraite-epargne",
        title: "Divorcer après 55 ans, ce que cela change pour votre retraite",
        text: "Partage de l'épargne, prestation compensatoire et réversion : les points à régler avant de signer.",
      },
      {
        to: "/guide/retraite-cadre-ou-fonctionnaire-comparaison",
        title: "Retraite de cadre ou de fonctionnaire : le calcul comparé",
        text: "Deux logiques de calcul comparées, avec un exemple chiffré et le besoin d'épargne qui en découle.",
      },
      {
        to: "/guide/retraite-independants-per-ou-madelin",
        title: "Retraite des indépendants : PER ou contrat Madelin ?",
        text: "Ce qui a changé depuis la loi PACTE, et ce qu'il reste des anciens contrats Madelin.",
      },
      {
        to: "/guide/retraite-fonctionnaires-completer",
        title: "Retraite des fonctionnaires : comment la compléter ?",
        text: "Calcul sur les 6 derniers mois, RAFP : ce qui distingue la fonction publique du régime général.",
      },
      {
        to: "/guide/declarer-pension-de-retraite-impots-abattement",
        title: "Déclarer sa pension de retraite aux impôts",
        text: "Pensions pré-remplies, abattement de 10 %, cases 1AS/1BS et prélèvement à la source : que vérifier et comment.",
      },
      {
        to: "/guide/indemnite-depart-retraite-impot-que-faire",
        title: "Indemnité de départ à la retraite : impôt et usages",
        text: "Départ volontaire ou mise à la retraite : impôt, déclaration, versement sur PER et usages de l'indemnité.",
      },
      {
        to: "/guide/retraite-a-l-etranger-pension-impot-demarches",
        title: "Retraite à l'étranger : pension, impôts, démarches",
        text: "Pension versée à l'étranger : démarches, certificat d'existence, CSG, santé et résidence fiscale, sans promesse chiffrée.",
      },
      {
        to: "/guide/retraite-frontalier-demande-pensions-plusieurs-pays",
        title: "Retraite de frontalier : pensions de plusieurs pays",
        text: "Carrière dans plusieurs pays : où déposer la demande, totalisation, prorata et vérifications, avec exemple chiffré.",
      },
    ],
  },
  {
    id: "capitalisation-questions",
    name: "Capitalisation : coûts, risques, comparatifs, avis",
    items: [
      {
        to: "/guide/bitcoin-et-retraite",
        title: "Faut-il du Bitcoin pour préparer sa retraite ?",
        text: "L'avis d'Alexandre Pollet, le meilleur argument contraire et ce que coûte une chute à deux ans du départ.",
      },
      {
        to: "/guide/8-pour-cent-par-an-en-bourse-realiste",
        title: "8 % par an en bourse, est-ce réaliste ?",
        text: "Ce qui reste de 8 % après frais, prélèvements sociaux et inflation, et pourquoi fuir une promesse garantie.",
      },
      {
        to: "/guide/combien-coute-une-retraite-par-capitalisation",
        title: "Combien coûte une retraite par capitalisation ?",
        text: "Frais par enveloppe, deux montages chiffrés sur 20 ans, coût du conseil, fiscalité de sortie et coûts cachés.",
      },
      {
        to: "/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite",
        title: "Frais de gestion : leur effet sur 20 ans",
        text: "Grille de capital final selon les frais et l'horizon, part absorbée, règle du point de frais et lecture d'un relevé.",
      },
      {
        to: "/guide/sept-erreurs-plan-capitalisation-retraite",
        title: "Les 7 erreurs d'un plan de capitalisation retraite",
        text: "Sept erreurs, leur mécanisme, un coût chiffré quand il est calculable, la parade et une check-list d'auto-audit.",
      },
      {
        to: "/guide/inconvenients-retraite-par-capitalisation",
        title: "Inconvénients de la retraite par capitalisation",
        text: "Dix risques de la capitalisation individuelle, chiffrés, avec parades et limites : ce que les promoteurs taisent.",
      },
      {
        to: "/guide/krach-avant-la-retraite-que-faire",
        title: "Krach avant la retraite : que faire ?",
        text: "Trois baisses hypothétiques, trois moments : effet sur le capital et la rente, effet de séquence, parades et check-list.",
      },
      {
        to: "/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision",
        title: "PER, assurance-vie, PEA, SCPI : la matrice de décision",
        text: "Dix critères, un arbre en cinq étapes et quatre cas chiffrés pour répartir son épargne entre PER, assurance-vie, PEA et SCPI.",
      },
      {
        to: "/guide/capitalisation-individuelle-collective-fonds-de-pension",
        title: "Capitalisation individuelle, collective, fonds de pension",
        text: "PER individuel, plan d'entreprise, RAFP, fonds de pension : qui décide, qui porte le risque, et ce que vaut un abondement.",
      },
      {
        to: "/guide/capitaliser-immobilier-ou-bourse-retraite",
        title: "Immobilier ou bourse pour capitaliser",
        text: "ETF, locatif direct ou SCPI : frais, levier, liquidité, fiscalité et exemple chiffré à capital égal sur 20 ans.",
      },
      {
        to: "/guide/avis-per-retraite-ce-que-disent-les-chiffres",
        title: "Avis sur le PER pour la retraite",
        text: "Avis PER retraite : biais des avis en ligne, grille de notation en 5 critères, chiffres d'adoption, limites.",
      },
      {
        to: "/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres",
        title: "Avis sur l'assurance-vie pour la retraite",
        text: "Avis assurance-vie retraite : grille de notation en 5 critères, fiscalité après 8 ans, transmission, limites.",
      },
      {
        to: "/guide/avis-fonds-euros-etf-monde-scpi-retraite",
        title: "Avis fonds en euros, ETF monde et SCPI",
        text: "Avis fonds en euros, ETF monde, SCPI : grille de notation en 5 critères, ordres de grandeur, frais et risques.",
      },
      {
        to: "/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil",
        title: "Meilleures façons de capitaliser pour sa retraite selon son profil",
        text: "Cinq profils composites chiffrés, des enveloppes (pas des produits), un ordre de priorité et les limites de la méthode.",
      },
      {
        to: "/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation",
        title: "Choisir un PER, une assurance-vie, un courtier PEA, une SCPI : la grille",
        text: "Une grille de 100 points par instrument, des seuils rouge/orange/vert, deux exemples fictifs et une fiche à remplir.",
      },
    ],
  },
  {
    id: "capitalisation-vitale",
    name: "Pourquoi capitaliser : une retraite par capitalisation devenue vitale",
    items: [
      {
        to: "/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale",
        title: "Pourquoi la retraite par capitalisation est devenue vitale",
        text: "Les six raisons chiffrées de compléter sa pension : vieillissement, ratio, taux de remplacement, réformes, inflation, longévité.",
      },
      {
        to: "/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change",
        title: "Ratio cotisants/retraités : ce que le vieillissement change",
        text: "Le ratio actifs/seniors passe de 3,6 à 1,6 d'ici 2070 selon le COR : ce qu'il mesure, ce qu'il ne dit pas.",
      },
      {
        to: "/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu",
        title: "Taux de remplacement en baisse : quel revenu à la retraite ?",
        text: "La pension moyenne passe de 54,6 % à 45,3 % du revenu d'activité d'ici 2070 (COR) : lire le taux et chiffrer l'écart.",
      },
      {
        to: "/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change",
        title: "Réformes des retraites depuis 1993 : ce qui a changé",
        text: "Chronologie 1993-2026 des réformes, ce qu'elles ont changé, et pourquoi le cadre peut encore évoluer.",
      },
      {
        to: "/guide/droits-a-la-retraite-futurs-incertitude-que-verifier",
        title: "Droits à la retraite futurs : incertitudes et vérifications",
        text: "Ce qui est acquis, ce qui peut changer dans vos droits futurs, et les vérifications à faire dès aujourd'hui.",
      },
      {
        to: "/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat",
        title: "Inflation et retraite : pension, capital et pouvoir d'achat",
        text: "À 2 % d'inflation, 1 000 € perdent environ 40 % de leur pouvoir d'achat en 25 ans : pensions, capital, parades.",
      },
      {
        to: "/guide/esperance-de-vie-retraite-longue-comment-la-financer",
        title: "Espérance de vie et retraite : financer 25 à 30 ans de pension",
        text: "23,9 ans (hommes) et 27,9 ans (femmes) à vivre à 60 ans : ce que la longévité implique pour financer sa retraite.",
      },
      {
        to: "/guide/repartition-et-capitalisation-complementaires-quelle-part",
        title: "Répartition et capitalisation : complémentaires, quelle part ?",
        text: "Deux piliers aux risques différents : leurs rôles complémentaires et des exemples de répartition des revenus.",
      },
      {
        to: "/guide/retraite-par-capitalisation-que-faire-selon-son-age",
        title: "Retraite par capitalisation : que faire à 30, 40, 50, 60 ans",
        text: "À 30, 40, 50, 55 ou 60 ans : horizon, effort mensuel, enveloppes et check-list, avec exemples chiffrés.",
      },
    ],
  },
  {
    id: "proteger-epargne",
    name: "Protéger son épargne",
    items: [
      {
        to: "/proteger-son-epargne",
        title: "Protéger son épargne : garanties, risques et réflexes utiles",
        text: "Banque, assureur, courtier, krach, inflation, impôts : garanties, limites et guides pour protéger son épargne.",
      },
      {
        to: "/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite",
        title: "Garantie des dépôts : 100 000 € par banque, et si elle fait faillite ?",
        text: "Plafond de 100 000 € par client et par banque, comptes joints, délai, ce qui est couvert ou non : le point sur le FGDR.",
      },
      {
        to: "/guide/garantie-assurance-vie-fgap-faillite-assureur",
        title: "Assurance-vie : que se passe-t-il si l'assureur fait faillite ?",
        text: "Si l'assureur fait faillite : qui paie, plafond FGAP par personne et par assureur, exemple chiffré, UC et contrats européens.",
      },
      {
        to: "/guide/garantie-des-titres-pea-compte-titres-faillite-courtier",
        title: "Garantie des titres : PEA, compte-titres et faillite du courtier",
        text: "Titres hors bilan du courtier, garantie de 70 000 €, espèces, PEA et compte-titres : ce que couvre (et ne couvre pas) le FGDR.",
      },
      {
        to: "/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque",
        title: "Fonds en euros ou unités de compte : où est vraiment le risque ?",
        text: "Qui garantit quoi sur fonds euros, UC et euro-croissance : risque assureur, perte en capital, pouvoir d'achat.",
      },
      {
        to: "/guide/proteger-son-epargne-de-l-inflation",
        title: "Protéger son épargne de l'inflation : ce qui joue sur le pouvoir d'achat",
        text: "Rendement réel, 100 000 € sur 20 ans à 1, 2 et 3 % d'inflation : ce que livrets, fonds euros, actions et immobilier peuvent faire.",
      },
      {
        to: "/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition",
        title: "Diversifier son épargne : combien de contrats, quelle répartition ?",
        text: "Plusieurs contrats, plusieurs établissements : plafonds de garantie, coûts, répartition et cas d'école chiffrés.",
      },
      {
        to: "/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie",
        title: "Nouvelle taxe, blocage de l'assurance-vie : ce qui peut changer, ce qui protège",
        text: "Nouvelle taxe, blocage de l'assurance-vie (loi Sapin 2) : ce qui est en vigueur, ce qui est projet, ce qui protège.",
      },
      {
        to: "/guide/securiser-son-capital-avant-la-retraite-glissement-progressif",
        title: "Sécuriser son capital avant la retraite : le glissement progressif",
        text: "Glissement progressif avant la retraite : effet d'une baisse selon la part en actions, coût de la prudence, inflation.",
      },
      {
        to: "/guide/mon-epargne-est-elle-protegee-checklist",
        title: "Mon épargne est-elle protégée ? La check-list en 12 points",
        text: "12 points pour vérifier plafonds, délais et exclusions de vos garanties, banque par banque, assureur par assureur.",
      },
    ],
  },
];

// Catégorie « Professions libérales » : générée depuis src/pages/pl/ (aucune ligne à ajouter ici).
const itemsPl = plPublies
  .filter((e) => e.type !== "offre")
  .map((e) => ({ to: e.meta.path, title: e.label, text: e.resume }));
if (itemsPl.length) categories.push({ id: "professions-liberales", name: "Professions libérales", items: itemsPl });

// Catégorie « Indépendants » : générée depuis src/pages/ind/ (aucune ligne à ajouter ici).
const itemsInd = indPublies
  .filter((e) => e.type !== "offre")
  .map((e) => ({ to: e.meta.path, title: e.label, text: e.resume }));
if (itemsInd.length) categories.push({ id: "independants", name: "Indépendants", items: itemsInd });

// Catégorie « Salariés » : générée depuis src/pages/sal/ (aucune ligne à ajouter ici).
const itemsSal = salPublies
  .filter((e) => e.type !== "offre")
  .map((e) => ({ to: e.meta.path, title: e.label, text: e.resume }));
if (itemsSal.length) categories.push({ id: "salaries", name: "Salariés", items: itemsSal });

const CATEGORY_IDS = categories.map((c) => c.id);

// Un article par enveloppe : le meilleur point d'entrée pour un visiteur qui
// découvre le site et n'a pas encore de question précise en tête.
const featured = [
  {
    to: "/guide/retraite-par-capitalisation-guide-complet",
    badge: "Capitalisation",
    title: "Retraite par capitalisation : le guide complet",
    text: "Définition, enveloppes en France, pays étrangers, risques, fiscalité et plan d'action, sources officielles à l'appui.",
  },
  {
    to: "/guide/meilleure-enveloppe-retraite",
    badge: "Vue d'ensemble",
    title: "Quelle est la meilleure enveloppe pour préparer sa retraite ?",
    text: "Notre classement par objectif — consommer, transmettre, garder la main — plutôt qu'un vainqueur unique.",
  },
  {
    to: "/guide/faut-il-ouvrir-un-per",
    badge: "PER",
    title: "Faut-il ouvrir un PER ? Les cas où la réponse est non",
    text: "Le PER n'est pas la solution magique pour la retraite — voici quand l'ouvrir est une erreur.",
  },
  {
    to: "/guide/pourquoi-votre-assurance-vie-rapporte-peu",
    badge: "Assurance-vie",
    title: "Pourquoi votre assurance-vie rapporte si peu",
    text: "Fonds euros, frais, gestion pilotée : les mécanismes qui rognent le rendement — et comment auditer le vôtre.",
  },
  {
    to: "/guide/pea-banque-ou-courtier",
    badge: "PEA",
    title: "PEA : banque ou courtier en ligne ?",
    text: "Le même PEA peut coûter plusieurs fois plus cher selon l'établissement.",
  },
  {
    to: "/guide/combien-coute-un-investissement-locatif",
    badge: "Immobilier",
    title: "Combien coûte réellement un investissement locatif ?",
    text: "Notaire, gestion, vacance, fiscalité : le rendement brut n'est jamais le rendement net.",
  },
  {
    to: "/guide/ordre-de-decaissement-retraite",
    badge: "Décumulation",
    title: "L'ordre de décaissement : l'erreur qui coûte cher à la retraite",
    text: "Par quelle enveloppe commencer quand vient le moment de consommer son capital.",
  },
];

export default function Guides() {
  const [active, setActive] = useState(CATEGORY_IDS[0]);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-140px 0px -70% 0px" }
    );
    const sections = CATEGORY_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Bibliothèque</span>
          <h1>Tous nos guides retraite</h1>
          <p className="sub">
            {categories.reduce((n, c) => n + c.items.length, 0)} guides pratiques, classés par
            enveloppe et par question — sans jargon, avec des chiffres datés et sourcés.
          </p>
        </div>
      </section>

      <nav className="guides-nav" aria-label="Aller à une catégorie de guides">
        <div className="container guides-nav-inner">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className={`guides-pill${active === cat.id ? " active" : ""}`}
            >
              {cat.name}
              <span className="guides-pill-count">{cat.items.length}</span>
            </a>
          ))}
        </div>
      </nav>

      <section className="section">
        <div className="container prose">
          <p>
            Commencez par les articles à la une ci-dessous, ou cliquez sur une enveloppe dans le
            menu pour aller directement à la section qui vous intéresse. Si vous préférez une vue
            d'ensemble par stratégie plutôt que par question, notre page{" "}
            <Link to="/strategies">5 stratégies pour construire votre capital retraite</Link>{" "}
            est le meilleur point de départ.
          </p>
        </div>

        <div className="container">
          <h2 className="guides-section-title">À la une</h2>
          <div className="featured-grid">
            {featured.map((item) => (
              <Link key={item.to} to={item.to} className="featured-card">
                <span className="featured-badge">{item.badge}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="card-more">Lire le guide →</span>
              </Link>
            ))}
          </div>
        </div>

        {categories.map((cat) => (
          <div className="container guides-category" key={cat.id} id={cat.id}>
            <h2>{cat.name}</h2>
            <div className="card-grid">
              {cat.items.map((item) => (
                <Link key={item.to} to={item.to} className="card">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                  <span className="card-more">Lire le guide →</span>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </section>

      <BlocLiberaux />

      <CtaBanner title="Vous ne trouvez pas la réponse à votre question ? Parlons-en directement." />
    </>
  );
}
