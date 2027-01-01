import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { getMeta } from "./routes.jsx";
import Layout from "./components/Layout.jsx";
import ProfessionsLiberales from "./pages/ProfessionsLiberales.jsx";
import { plEntries } from "./lib/pl-registry.js";
import Independants from "./pages/Independants.jsx";
import { indEntries } from "./lib/ind-registry.js";
import Salaries from "./pages/Salaries.jsx";
import { salEntries } from "./lib/sal-registry.js";

import Home from "./pages/Home.jsx";
import RetraiteCapitalisation from "./pages/RetraiteCapitalisation.jsx";
import AccompagnementCapitalisation from "./pages/AccompagnementCapitalisation.jsx";
import CommentNousTravaillons from "./pages/CommentNousTravaillons.jsx";
import NotreHistoire from "./pages/NotreHistoire.jsx";
import PourQuiCapitalisation from "./pages/PourQuiCapitalisation.jsx";
import BilanRetraite from "./pages/BilanRetraite.jsx";
import LeadMagnetAuditAssuranceVie from "./pages/LeadMagnetAuditAssuranceVie.jsx";
import SimulateurRetraite from "./pages/SimulateurRetraite.jsx";
import Strategies from "./pages/Strategies.jsx";
import Guides from "./pages/Guides.jsx";
import StrategiePer from "./pages/StrategiePer.jsx";
import StrategieAssuranceVie from "./pages/StrategieAssuranceVie.jsx";
import StrategiePea from "./pages/StrategiePea.jsx";
import StrategieDecumulation from "./pages/StrategieDecumulation.jsx";
import StrategieImmobilier from "./pages/StrategieImmobilier.jsx";
import GuideCombienEpargner from "./pages/GuideCombienEpargner.jsx";
import GuidePerVsAv from "./pages/GuidePerVsAv.jsx";
import GuideFiscaliteSortiePer from "./pages/GuideFiscaliteSortiePer.jsx";
import GuideAgeCommencerPer from "./pages/GuideAgeCommencerPer.jsx";
import GuideDeblocageAnticipePer from "./pages/GuideDeblocageAnticipePer.jsx";
import GuideAvRapportePeu from "./pages/GuideAvRapportePeu.jsx";
import GuidePerBancaire from "./pages/GuidePerBancaire.jsx";
import GuidePeaBanqueCourtier from "./pages/GuidePeaBanqueCourtier.jsx";
import GuideMeilleureEnveloppe from "./pages/GuideMeilleureEnveloppe.jsx";
import GuideFautIlOuvrirPer from "./pages/GuideFautIlOuvrirPer.jsx";
import GuidePeaOuPer from "./pages/GuidePeaOuPer.jsx";
import GuidePeaOuAv from "./pages/GuidePeaOuAv.jsx";
import GuideInconvenientsPea from "./pages/GuideInconvenientsPea.jsx";
import GuideRisquesAv from "./pages/GuideRisquesAv.jsx";
import GuideCoutAssuranceVie from "./pages/GuideCoutAssuranceVie.jsx";
import GuideCoutConseiller from "./pages/GuideCoutConseiller.jsx";
import GuideMeilleurPer from "./pages/GuideMeilleurPer.jsx";
import GuideEtfOuFondsActifs from "./pages/GuideEtfOuFondsActifs.jsx";
import GuideLmnpRisques from "./pages/GuideLmnpRisques.jsx";
import GuideLmnpOuLocatifNu from "./pages/GuideLmnpOuLocatifNu.jsx";
import GuideCoutInvestissementLocatif from "./pages/GuideCoutInvestissementLocatif.jsx";
import GuideCinqErreursLocatif from "./pages/GuideCinqErreursLocatif.jsx";
import GuideImmobilierOuAv from "./pages/GuideImmobilierOuAv.jsx";
import GuidePerOuImmobilier from "./pages/GuidePerOuImmobilier.jsx";
import GuideCoutPer from "./pages/GuideCoutPer.jsx";
import GuidePlafondPerVersement2026 from "./pages/GuidePlafondPerVersement2026.jsx";
import GuideAgircArrcoCadres from "./pages/GuideAgircArrcoCadres.jsx";
import GuideInconvenientsRenteViagere from "./pages/GuideInconvenientsRenteViagere.jsx";
import GuideRenteOuRetraitsProgrammes from "./pages/GuideRenteOuRetraitsProgrammes.jsx";
import GuideOrdreDecaissement from "./pages/GuideOrdreDecaissement.jsx";
import GuideMeilleureAssuranceVie from "./pages/GuideMeilleureAssuranceVie.jsx";
import GuideIndependantsPerMadelin from "./pages/GuideIndependantsPerMadelin.jsx";
import GuideCoutRachatTrimestres from "./pages/GuideCoutRachatTrimestres.jsx";
import GuideCumulEmploiRetraite from "./pages/GuideCumulEmploiRetraite.jsx";
import GuideSurcoteDecote from "./pages/GuideSurcoteDecote.jsx";
import GuideVerifierReleveCarriere from "./pages/GuideVerifierReleveCarriere.jsx";
import GuideGestionPiloteeOuLibre from "./pages/GuideGestionPiloteeOuLibre.jsx";
import GuideConseillerOuSeul from "./pages/GuideConseillerOuSeul.jsx";
import GuideAssuranceVieLuxembourgeoise from "./pages/GuideAssuranceVieLuxembourgeoise.jsx";
import GuideDonationOuAssuranceVie from "./pages/GuideDonationOuAssuranceVie.jsx";
import GuideRetraiteFonctionnaires from "./pages/GuideRetraiteFonctionnaires.jsx";
import GuideRachatPartielAssuranceVie from "./pages/GuideRachatPartielAssuranceVie.jsx";
import GuideOuvrirPerEtapes from "./pages/GuideOuvrirPerEtapes.jsx";
import GuideTransfererPer from "./pages/GuideTransfererPer.jsx";
import GuideDeclarerVersementsPer from "./pages/GuideDeclarerVersementsPer.jsx";
import GuideLiquiderPerRetraite from "./pages/GuideLiquiderPerRetraite.jsx";
import GuideOuvrirAssuranceVie from "./pages/GuideOuvrirAssuranceVie.jsx";
import GuideTransfererAssuranceVie from "./pages/GuideTransfererAssuranceVie.jsx";
import GuideClauseBeneficiaireAv from "./pages/GuideClauseBeneficiaireAv.jsx";
import GuideAvGarantieRepartir from "./pages/GuideAvGarantieRepartir.jsx";
import GuideAvA60AnsRetraite from "./pages/GuideAvA60AnsRetraite.jsx";
import GuideAvApres70Ans from "./pages/GuideAvApres70Ans.jsx";
import GuideDeclarerRachatAvSortiePer from "./pages/GuideDeclarerRachatAvSortiePer.jsx";
import GuideInvestir100000Retraite from "./pages/GuideInvestir100000Retraite.jsx";
import GuideTransfererPea from "./pages/GuideTransfererPea.jsx";
import GuideSortirPeaRetraite from "./pages/GuideSortirPeaRetraite.jsx";
import GuideScpiOuLmnp from "./pages/GuideScpiOuLmnp.jsx";
import GuideChoisirScpi from "./pages/GuideChoisirScpi.jsx";
import GuideRevenusLocatifsRetraite from "./pages/GuideRevenusLocatifsRetraite.jsx";
import GuideDemandeRetraiteDemarches from "./pages/GuideDemandeRetraiteDemarches.jsx";
import GuideRetraiteAnticipeeCarriereLongue from "./pages/GuideRetraiteAnticipeeCarriereLongue.jsx";
import GuidePensionReversion from "./pages/GuidePensionReversion.jsx";
import GuideDeclarerPensionRetraite from "./pages/GuideDeclarerPensionRetraite.jsx";
import GuideCsgRetraite from "./pages/GuideCsgRetraite.jsx";
import GuideIndemniteDepartRetraite from "./pages/GuideIndemniteDepartRetraite.jsx";
import GuideDebloquerPeePerco from "./pages/GuideDebloquerPeePerco.jsx";
import GuideRetraiteProgressiveDemarche from "./pages/GuideRetraiteProgressiveDemarche.jsx";
import GuideRacheterTrimestresDemarche from "./pages/GuideRacheterTrimestresDemarche.jsx";
import GuideRachatTrimestresOuPer from "./pages/GuideRachatTrimestresOuPer.jsx";
import GuideReconstitutionCarriere from "./pages/GuideReconstitutionCarriere.jsx";
import GuideMajorationEnfants from "./pages/GuideMajorationEnfants.jsx";
import GuideCumulEmploiRetraiteDemarches from "./pages/GuideCumulEmploiRetraiteDemarches.jsx";
import GuideRetraiteEtranger from "./pages/GuideRetraiteEtranger.jsx";
import GuideRetraiteFrontalier from "./pages/GuideRetraiteFrontalier.jsx";
import GuideInvestir50000Retraite from "./pages/GuideInvestir50000Retraite.jsx";
import GuideInvestir200000Retraite from "./pages/GuideInvestir200000Retraite.jsx";
import GuideOuvrirPea60Ans from "./pages/GuideOuvrirPea60Ans.jsx";
import GuideOuvrirAssuranceVieLuxembourgeoise from "./pages/GuideOuvrirAssuranceVieLuxembourgeoise.jsx";
import GuideModifierClauseBeneficiaire from "./pages/GuideModifierClauseBeneficiaire.jsx";
import GuidePretViagerHypothecaire from "./pages/GuidePretViagerHypothecaire.jsx";
import GuideVendreResidencePrincipale from "./pages/GuideVendreResidencePrincipale.jsx";
import GuideScpiDemembrementTemporaire from "./pages/GuideScpiDemembrementTemporaire.jsx";
import GuideCoutCapitalisation from "./pages/GuideCoutCapitalisation.jsx";
import GuideFraisEffet20Ans from "./pages/GuideFraisEffet20Ans.jsx";
import GuideSeptErreursCapitalisation from "./pages/GuideSeptErreursCapitalisation.jsx";
import GuideInconvenientsCapitalisation from "./pages/GuideInconvenientsCapitalisation.jsx";
import GuideKrachAvantRetraite from "./pages/GuideKrachAvantRetraite.jsx";
import GuideMatriceCapitalisation from "./pages/GuideMatriceCapitalisation.jsx";
import GuideCapitalisationIndivCollective from "./pages/GuideCapitalisationIndivCollective.jsx";
import GuideImmobilierOuBourseCapitalisation from "./pages/GuideImmobilierOuBourseCapitalisation.jsx";
import GuideAvisPer from "./pages/GuideAvisPer.jsx";
import GuideAvisAssuranceVie from "./pages/GuideAvisAssuranceVie.jsx";
import GuideAvisFondsEurosEtfScpi from "./pages/GuideAvisFondsEurosEtfScpi.jsx";
import GuideMeilleuresFacons from "./pages/GuideMeilleuresFacons.jsx";
import GuideGrilleChoix from "./pages/GuideGrilleChoix.jsx";
import GuideRetraiteProgressiveOuCumul from "./pages/GuideRetraiteProgressiveOuCumul.jsx";
import GuideCombienRetirerCapital from "./pages/GuideCombienRetirerCapital.jsx";
import GuideCapitalCompleterPension from "./pages/GuideCapitalCompleterPension.jsx";
import GuideRenteViagereCalcul from "./pages/GuideRenteViagereCalcul.jsx";
import GuideFiscaliteRenteViagere from "./pages/GuideFiscaliteRenteViagere.jsx";
import GuideRachatsProgrammesAv from "./pages/GuideRachatsProgrammesAv.jsx";
import GuideRecupererCapitalRetraite from "./pages/GuideRecupererCapitalRetraite.jsx";
import GuideCapitalRetraite from "./pages/GuideCapitalRetraite.jsx";
import GuideAvApres8Ans from "./pages/GuideAvApres8Ans.jsx";
import GuidePeaEnLigne from "./pages/GuidePeaEnLigne.jsx";
import GuideEpargneMensuelleSelonAge from "./pages/GuideEpargneMensuelleSelonAge.jsx";
import GuidePerOuAvSelonAgeTmi from "./pages/GuidePerOuAvSelonAgeTmi.jsx";
import GuideScpiRetraite from "./pages/GuideScpiRetraite.jsx";
import GuideScpiCreditOuComptant from "./pages/GuideScpiCreditOuComptant.jsx";
import GuideScpiAssuranceVieOuPer from "./pages/GuideScpiAssuranceVieOuPer.jsx";
import GuideScpiFiscalite from "./pages/GuideScpiFiscalite.jsx";
import GuideLmnpResidenceGeree from "./pages/GuideLmnpResidenceGeree.jsx";
import GuideLmnpReforme from "./pages/GuideLmnpReforme.jsx";
import GuideDemembrementRetraite from "./pages/GuideDemembrementRetraite.jsx";
import GuideImmobilierALaRetraite from "./pages/GuideImmobilierALaRetraite.jsx";
import GuideEstimerPensionRetraite from "./pages/GuideEstimerPensionRetraite.jsx";
import GuideAgeDepartTrimestres from "./pages/GuideAgeDepartTrimestres.jsx";
import GuidePreparerRetraite40Ans from "./pages/GuidePreparerRetraite40Ans.jsx";
import GuidePreparerRetraite50Ans from "./pages/GuidePreparerRetraite50Ans.jsx";
import GuideAvFondsEurosUc55Ans from "./pages/GuideAvFondsEurosUc55Ans.jsx";
import GuideCompleterRetraiteSansPer from "./pages/GuideCompleterRetraiteSansPer.jsx";
import GuideRetraiteCoupleTransmission from "./pages/GuideRetraiteCoupleTransmission.jsx";
import GuideRetraiteCadreOuFonctionnaire from "./pages/GuideRetraiteCadreOuFonctionnaire.jsx";
import GuidePilierCapitalisation from "./pages/GuidePilierCapitalisation.jsx";
import GuideCapitalisationOuRepartition from "./pages/GuideCapitalisationOuRepartition.jsx";
import GuideCapitalisationFrance from "./pages/GuideCapitalisationFrance.jsx";
import GuideCapitalisationPaysEtrangers from "./pages/GuideCapitalisationPaysEtrangers.jsx";
import GuideRepartitionEnDanger from "./pages/GuideRepartitionEnDanger.jsx";
import GuideCombienCapitaliser from "./pages/GuideCombienCapitaliser.jsx";
import GuideRisquesCapitalisation from "./pages/GuideRisquesCapitalisation.jsx";
import GuideFiscaliteCapitalisation from "./pages/GuideFiscaliteCapitalisation.jsx";
import GuideCapitalisationStatuts from "./pages/GuideCapitalisationStatuts.jsx";
import GuidePlanCapitalisation from "./pages/GuidePlanCapitalisation.jsx";
import GuidePilierPreparerRetraite from "./pages/GuidePilierPreparerRetraite.jsx";
import GuidePilierImmobilierRetraite from "./pages/GuidePilierImmobilierRetraite.jsx";
import Contact from "./pages/Contact.jsx";
import MentionsLegales from "./pages/MentionsLegales.jsx";
import Confidentialite from "./pages/Confidentialite.jsx";
import GuideGarantieDepots from "./pages/GuideGarantieDepots.jsx";
import GuideGarantieAssuranceVie from "./pages/GuideGarantieAssuranceVie.jsx";
import GuideGarantieTitres from "./pages/GuideGarantieTitres.jsx";
import GuideFondsEurosOuUc from "./pages/GuideFondsEurosOuUc.jsx";
import GuideProtegerInflation from "./pages/GuideProtegerInflation.jsx";
import GuideDiversifierEpargne from "./pages/GuideDiversifierEpargne.jsx";
import GuideRisquesFiscauxReglementaires from "./pages/GuideRisquesFiscauxReglementaires.jsx";
import GuideSecuriserCapitalRetraite from "./pages/GuideSecuriserCapitalRetraite.jsx";
import GuideEpargneProtegeeChecklist from "./pages/GuideEpargneProtegeeChecklist.jsx";
import GuidePerEntrepriseOuIndividuel from "./pages/GuidePerEntrepriseOuIndividuel.jsx";
import GuideChoisirIntermediaireAvLuxembourgeoise from "./pages/GuideChoisirIntermediaireAvLuxembourgeoise.jsx";
import GuideChoisirContratCapitalisation from "./pages/GuideChoisirContratCapitalisation.jsx";
import ArticlePerErreursCout from "./pages/ArticlePerErreursCout.jsx";
import ArticleScpiRetraiteRendementNet from "./pages/ArticleScpiRetraiteRendementNet.jsx";
import ArticleRachatTrimestresPieges from "./pages/ArticleRachatTrimestresPieges.jsx";
import ArticleAvRetraiteRachatsImpot from "./pages/ArticleAvRetraiteRachatsImpot.jsx";
import ArticleAvLuxPiegesCout from "./pages/ArticleAvLuxPiegesCout.jsx";
import ArticleCapitalisationApres70Ans from "./pages/ArticleCapitalisationApres70Ans.jsx";
import ArticleDivorceRetraite from "./pages/ArticleDivorceRetraite.jsx";
import ArticleChomageAvantRetraite from "./pages/ArticleChomageAvantRetraite.jsx";
import ArticlePerAvantRetraite from "./pages/ArticlePerAvantRetraite.jsx";
import ArticleDeuxEurosPourUn from "./pages/ArticleDeuxEurosPourUn.jsx";
import ArticleHuitPourCent from "./pages/ArticleHuitPourCent.jsx";
import ArticleAvCommuneEpoux from "./pages/ArticleAvCommuneEpoux.jsx";
import ArticleBitcoinRetraite from "./pages/ArticleBitcoinRetraite.jsx";
import ArticleRetraite2027 from "./pages/ArticleRetraite2027.jsx";
import ArticleHeritageRetraite from "./pages/ArticleHeritageRetraite.jsx";
import ArticleVeuvageRetraite from "./pages/ArticleVeuvageRetraite.jsx";
import ArticleInvaliditeRetraite from "./pages/ArticleInvaliditeRetraite.jsx";
import ArticleParentDependant from "./pages/ArticleParentDependant.jsx";
import ArticleCreditAvantRetraite from "./pages/ArticleCreditAvantRetraite.jsx";
import ArticleLivretsTropGarnis from "./pages/ArticleLivretsTropGarnis.jsx";
import ArticleCoupleNonMarie from "./pages/ArticleCoupleNonMarie.jsx";
import ArticleAiderEnfants from "./pages/ArticleAiderEnfants.jsx";
import ArticleMutuelleRetraite from "./pages/ArticleMutuelleRetraite.jsx";
import GuideVitalPourquoi from "./pages/GuideVitalPourquoi.jsx";
import GuideVitalRatio from "./pages/GuideVitalRatio.jsx";
import GuideVitalRemplacement from "./pages/GuideVitalRemplacement.jsx";
import GuideVitalReformes from "./pages/GuideVitalReformes.jsx";
import GuideVitalIncertitude from "./pages/GuideVitalIncertitude.jsx";
import GuideVitalInflation from "./pages/GuideVitalInflation.jsx";
import GuideVitalLongevite from "./pages/GuideVitalLongevite.jsx";
import GuideVitalComplementarite from "./pages/GuideVitalComplementarite.jsx";
import GuideVitalAge from "./pages/GuideVitalAge.jsx";
import ProtegerEpargne from "./pages/ProtegerEpargne.jsx";

// Met à jour <title> et meta description lors des navigations client (SPA).
// Au premier chargement, le HTML prerendu contient déjà les bonnes balises.
function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    const meta = getMeta(pathname);
    document.title = meta.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", meta.description);
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/bilan-retraite" element={<BilanRetraite />} />
          <Route path="/guide-audit-assurance-vie" element={<LeadMagnetAuditAssuranceVie />} />
          <Route path="/simulateur-retraite" element={<SimulateurRetraite />} />
          <Route path="/strategies" element={<Strategies />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/strategies/per" element={<StrategiePer />} />
          <Route path="/strategies/assurance-vie-retraite" element={<StrategieAssuranceVie />} />
          <Route path="/strategies/pea-retraite" element={<StrategiePea />} />
          <Route path="/strategies/decumulation" element={<StrategieDecumulation />} />
          <Route path="/strategies/immobilier-retraite" element={<StrategieImmobilier />} />
          <Route path="/guide/combien-faut-il-epargner-pour-la-retraite" element={<GuideCombienEpargner />} />
          <Route path="/guide/per-vs-assurance-vie-retraite" element={<GuidePerVsAv />} />
          <Route path="/guide/fiscalite-sortie-per" element={<GuideFiscaliteSortiePer />} />
          <Route path="/guide/a-quel-age-commencer-per" element={<GuideAgeCommencerPer />} />
          <Route path="/guide/deblocage-anticipe-per" element={<GuideDeblocageAnticipePer />} />
          <Route path="/guide/pourquoi-votre-assurance-vie-rapporte-peu" element={<GuideAvRapportePeu />} />
          <Route path="/guide/per-bancaire-frais-gestion-horizon" element={<GuidePerBancaire />} />
          <Route path="/guide/pea-banque-ou-courtier" element={<GuidePeaBanqueCourtier />} />
          <Route path="/guide/meilleure-enveloppe-retraite" element={<GuideMeilleureEnveloppe />} />
          <Route path="/guide/faut-il-ouvrir-un-per" element={<GuideFautIlOuvrirPer />} />
          <Route path="/guide/pea-ou-per-pour-la-retraite" element={<GuidePeaOuPer />} />
          <Route path="/guide/pea-ou-assurance-vie" element={<GuidePeaOuAv />} />
          <Route path="/guide/inconvenients-du-pea" element={<GuideInconvenientsPea />} />
          <Route path="/guide/risques-assurance-vie" element={<GuideRisquesAv />} />
          <Route path="/guide/combien-coute-une-assurance-vie" element={<GuideCoutAssuranceVie />} />
          <Route path="/guide/combien-coute-un-conseiller-en-gestion-de-patrimoine" element={<GuideCoutConseiller />} />
          <Route path="/guide/quel-est-le-meilleur-per" element={<GuideMeilleurPer />} />
          <Route path="/guide/etf-ou-fonds-actifs" element={<GuideEtfOuFondsActifs />} />
          <Route path="/guide/lmnp-risques" element={<GuideLmnpRisques />} />
          <Route path="/guide/lmnp-ou-locatif-nu" element={<GuideLmnpOuLocatifNu />} />
          <Route path="/guide/combien-coute-un-investissement-locatif" element={<GuideCoutInvestissementLocatif />} />
          <Route path="/guide/cinq-erreurs-investissement-locatif-retraite" element={<GuideCinqErreursLocatif />} />
          <Route path="/guide/immobilier-locatif-ou-assurance-vie" element={<GuideImmobilierOuAv />} />
          <Route path="/guide/per-ou-immobilier-locatif" element={<GuidePerOuImmobilier />} />
          <Route path="/guide/combien-coute-un-per" element={<GuideCoutPer />} />
          <Route path="/guide/inconvenients-rente-viagere" element={<GuideInconvenientsRenteViagere />} />
          <Route path="/guide/rente-viagere-ou-retraits-programmes" element={<GuideRenteOuRetraitsProgrammes />} />
          <Route path="/guide/ordre-de-decaissement-retraite" element={<GuideOrdreDecaissement />} />
          <Route path="/guide/meilleure-assurance-vie-retraite" element={<GuideMeilleureAssuranceVie />} />
          <Route path="/guide/retraite-independants-per-ou-madelin" element={<GuideIndependantsPerMadelin />} />
          <Route path="/guide/combien-coute-rachat-trimestres-retraite" element={<GuideCoutRachatTrimestres />} />
          <Route path="/guide/cumul-emploi-retraite-comment-ca-marche" element={<GuideCumulEmploiRetraite />} />
          <Route path="/guide/surcote-decote-retraite" element={<GuideSurcoteDecote />} />
          <Route path="/guide/verifier-releve-de-carriere-retraite" element={<GuideVerifierReleveCarriere />} />
          <Route path="/guide/gestion-pilotee-ou-gestion-libre" element={<GuideGestionPiloteeOuLibre />} />
          <Route path="/guide/conseiller-ou-gerer-seul-sa-retraite" element={<GuideConseillerOuSeul />} />
          <Route path="/guide/assurance-vie-luxembourgeoise" element={<GuideAssuranceVieLuxembourgeoise />} />
          <Route path="/guide/donation-ou-assurance-vie-transmission" element={<GuideDonationOuAssuranceVie />} />
          <Route path="/guide/retraite-fonctionnaires-completer" element={<GuideRetraiteFonctionnaires />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route
            path="/guide/plafond-per-versement-avant-31-decembre-2026"
            element={<GuidePlafondPerVersement2026 />}
          />
          <Route
            path="/guide/retraite-complementaire-agirc-arrco-cadres-calcul"
            element={<GuideAgircArrcoCadres />}
          />
          <Route
            path="/guide/rachat-partiel-assurance-vie-imposition"
            element={<GuideRachatPartielAssuranceVie />}
          />
          <Route
            path="/guide/retraite-progressive-ou-cumul-emploi-retraite"
            element={<GuideRetraiteProgressiveOuCumul />}
          />
          <Route path="/guide/combien-retirer-par-mois-capital-retraite" element={<GuideCombienRetirerCapital />} />
          <Route path="/guide/capital-necessaire-completer-pension-retraite-65-ans" element={<GuideCapitalCompleterPension />} />
          <Route path="/guide/rente-viagere-calcul-montant-taux-de-conversion" element={<GuideRenteViagereCalcul />} />
          <Route path="/guide/fiscalite-rente-viagere-titre-onereux" element={<GuideFiscaliteRenteViagere />} />
          <Route path="/guide/rachats-programmes-assurance-vie-retraite" element={<GuideRachatsProgrammesAv />} />
          <Route path="/guide/a-quel-age-recuperer-son-capital-retraite" element={<GuideRecupererCapitalRetraite />} />
          <Route path="/guide/per-ou-assurance-vie-selon-age-et-tmi" element={<GuidePerOuAvSelonAgeTmi />} />
          <Route path="/guide/combien-epargner-par-mois-pour-la-retraite-selon-age" element={<GuideEpargneMensuelleSelonAge />} />
          <Route path="/guide/pea-en-ligne-comment-choisir-pour-la-retraite" element={<GuidePeaEnLigne />} />
          <Route path="/guide/assurance-vie-apres-8-ans-fiscalite-et-rente" element={<GuideAvApres8Ans />} />
          <Route path="/guide/capital-retraite-objectif-et-construction" element={<GuideCapitalRetraite />} />
          <Route path="/guide/scpi-preparer-sa-retraite" element={<GuideScpiRetraite />} />
          <Route path="/guide/scpi-a-credit-ou-comptant" element={<GuideScpiCreditOuComptant />} />
          <Route path="/guide/scpi-assurance-vie-ou-per" element={<GuideScpiAssuranceVieOuPer />} />
          <Route path="/guide/scpi-fiscalite-revenus-plus-values" element={<GuideScpiFiscalite />} />
          <Route path="/guide/lmnp-residence-geree-retraite" element={<GuideLmnpResidenceGeree />} />
          <Route path="/guide/lmnp-reforme-amortissement-plus-value" element={<GuideLmnpReforme />} />
          <Route path="/guide/demembrement-nue-propriete-retraite" element={<GuideDemembrementRetraite />} />
          <Route path="/guide/immobilier-a-la-retraite-revenus-transmission" element={<GuideImmobilierALaRetraite />} />
          <Route path="/guide/estimer-sa-pension-retraite-taux-de-remplacement" element={<GuideEstimerPensionRetraite />} />
          <Route path="/guide/age-de-depart-retraite-trimestres-duree-assurance" element={<GuideAgeDepartTrimestres />} />
          <Route path="/guide/preparer-sa-retraite-a-40-ans" element={<GuidePreparerRetraite40Ans />} />
          <Route path="/guide/preparer-sa-retraite-a-50-ans" element={<GuidePreparerRetraite50Ans />} />
          <Route path="/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans" element={<GuideAvFondsEurosUc55Ans />} />
          <Route path="/guide/completer-sa-retraite-sans-per" element={<GuideCompleterRetraiteSansPer />} />
          <Route path="/guide/epargne-retraite-en-couple-et-transmission" element={<GuideRetraiteCoupleTransmission />} />
          <Route path="/guide/retraite-cadre-ou-fonctionnaire-comparaison" element={<GuideRetraiteCadreOuFonctionnaire />} />
          <Route path="/guide/retraite-par-capitalisation-guide-complet" element={<GuidePilierCapitalisation />} />
          <Route path="/guide/capitalisation-ou-repartition-differences-risques" element={<GuideCapitalisationOuRepartition />} />
          <Route path="/guide/retraite-par-capitalisation-en-france-quelles-enveloppes" element={<GuideCapitalisationFrance />} />
          <Route path="/guide/retraite-par-capitalisation-pays-etrangers-enseignements" element={<GuideCapitalisationPaysEtrangers />} />
          <Route path="/guide/retraite-par-repartition-est-elle-en-danger-ce-que-dit-le-cor" element={<GuideRepartitionEnDanger />} />
          <Route path="/guide/combien-capitaliser-pour-sa-retraite-selon-age-et-revenu" element={<GuideCombienCapitaliser />} />
          <Route path="/guide/risques-retraite-par-capitalisation-inflation-krach-longevite" element={<GuideRisquesCapitalisation />} />
          <Route path="/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea" element={<GuideFiscaliteCapitalisation />} />
          <Route path="/guide/capitalisation-retraite-fonctionnaires-independants-cadres" element={<GuideCapitalisationStatuts />} />
          <Route path="/guide/construire-sa-retraite-par-capitalisation-plan-pas-a-pas" element={<GuidePlanCapitalisation />} />
          <Route path="/guide/preparer-sa-retraite-guide-complet" element={<GuidePilierPreparerRetraite />} />
          <Route path="/guide/immobilier-et-retraite-guide-complet" element={<GuidePilierImmobilierRetraite />} />
          <Route path="/guide/ouvrir-un-per-etapes-documents-delais" element={<GuideOuvrirPerEtapes />} />
          <Route path="/guide/transferer-son-per-frais-demarche" element={<GuideTransfererPer />} />
          <Route path="/guide/declarer-versements-per-impots-case-6ns" element={<GuideDeclarerVersementsPer />} />
          <Route path="/guide/liquider-son-per-a-la-retraite-demarche" element={<GuideLiquiderPerRetraite />} />
          <Route path="/guide/comment-ouvrir-une-assurance-vie-etapes" element={<GuideOuvrirAssuranceVie />} />
          <Route path="/guide/transferer-assurance-vie-sans-perdre-anteriorite" element={<GuideTransfererAssuranceVie />} />
          <Route path="/guide/clause-beneficiaire-assurance-vie-comment-la-rediger" element={<GuideClauseBeneficiaireAv />} />
          <Route path="/guide/assurance-vie-garantie-repartir-plusieurs-contrats" element={<GuideAvGarantieRepartir />} />
          <Route path="/guide/assurance-vie-a-60-ans-ou-a-la-retraite" element={<GuideAvA60AnsRetraite />} />
          <Route path="/guide/assurance-vie-apres-70-ans-fiscalite-succession" element={<GuideAvApres70Ans />} />
          <Route path="/guide/declarer-rachat-assurance-vie-sortie-per" element={<GuideDeclarerRachatAvSortiePer />} />
          <Route path="/guide/investir-100000-euros-pour-la-retraite" element={<GuideInvestir100000Retraite />} />
          <Route path="/guide/transferer-son-pea-procedure-frais" element={<GuideTransfererPea />} />
          <Route path="/guide/sortir-du-pea-a-la-retraite-retrait-rente" element={<GuideSortirPeaRetraite />} />
          <Route path="/guide/scpi-ou-lmnp-pour-completer-sa-retraite" element={<GuideScpiOuLmnp />} />
          <Route path="/guide/comment-choisir-une-scpi-checklist" element={<GuideChoisirScpi />} />
          <Route path="/guide/revenus-locatifs-et-retraite-cumul-impots-cotisations" element={<GuideRevenusLocatifsRetraite />} />
          <Route path="/guide/demande-de-retraite-demarches-calendrier" element={<GuideDemandeRetraiteDemarches />} />
          <Route path="/guide/retraite-anticipee-carriere-longue-conditions" element={<GuideRetraiteAnticipeeCarriereLongue />} />
          <Route path="/guide/pension-de-reversion-conditions-demarche" element={<GuidePensionReversion />} />
          <Route path="/guide/declarer-pension-de-retraite-impots-abattement" element={<GuideDeclarerPensionRetraite />} />
          <Route path="/guide/csg-retraite-taux-selon-revenu-fiscal" element={<GuideCsgRetraite />} />
          <Route path="/guide/indemnite-depart-retraite-impot-que-faire" element={<GuideIndemniteDepartRetraite />} />
          <Route path="/guide/debloquer-pee-perco-depart-retraite" element={<GuideDebloquerPeePerco />} />
          <Route path="/guide/retraite-progressive-demarche-delais-employeur" element={<GuideRetraiteProgressiveDemarche />} />
          <Route path="/guide/racheter-des-trimestres-demarche-option-deduction" element={<GuideRacheterTrimestresDemarche />} />
          <Route path="/guide/rachat-de-trimestres-ou-per-que-choisir" element={<GuideRachatTrimestresOuPer />} />
          <Route path="/guide/reconstitution-de-carriere-demande-justificatifs" element={<GuideReconstitutionCarriere />} />
          <Route path="/guide/majoration-pension-enfants-trimestres-maternite" element={<GuideMajorationEnfants />} />
          <Route path="/guide/cumul-emploi-retraite-demarches-declarations" element={<GuideCumulEmploiRetraiteDemarches />} />
          <Route path="/guide/retraite-a-l-etranger-pension-impot-demarches" element={<GuideRetraiteEtranger />} />
          <Route path="/guide/retraite-frontalier-demande-pensions-plusieurs-pays" element={<GuideRetraiteFrontalier />} />
          <Route path="/guide/investir-50000-euros-pour-la-retraite" element={<GuideInvestir50000Retraite />} />
          <Route path="/guide/investir-200000-euros-pour-la-retraite" element={<GuideInvestir200000Retraite />} />
          <Route path="/guide/ouvrir-un-pea-a-60-ans-ou-plus" element={<GuideOuvrirPea60Ans />} />
          <Route path="/guide/ouvrir-assurance-vie-luxembourgeoise-etapes" element={<GuideOuvrirAssuranceVieLuxembourgeoise />} />
          <Route path="/guide/modifier-clause-beneficiaire-assurance-vie-demarche" element={<GuideModifierClauseBeneficiaire />} />
          <Route path="/guide/pret-viager-hypothecaire-ou-viager-retraite" element={<GuidePretViagerHypothecaire />} />
          <Route path="/guide/vendre-sa-residence-principale-completer-retraite" element={<GuideVendreResidencePrincipale />} />
          <Route path="/guide/scpi-demembrement-temporaire-retraite" element={<GuideScpiDemembrementTemporaire />} />
          <Route path="/retraite-par-capitalisation" element={<RetraiteCapitalisation />} />
          <Route path="/accompagnement-retraite-capitalisation" element={<AccompagnementCapitalisation />} />
          <Route path="/comment-nous-travaillons" element={<CommentNousTravaillons />} />
          <Route path="/notre-histoire" element={<NotreHistoire />} />
          <Route path="/pour-qui-retraite-capitalisation" element={<PourQuiCapitalisation />} />
          <Route path="/guide/combien-coute-une-retraite-par-capitalisation" element={<GuideCoutCapitalisation />} />
          <Route path="/guide/frais-de-gestion-effet-sur-20-ans-epargne-retraite" element={<GuideFraisEffet20Ans />} />
          <Route path="/guide/sept-erreurs-plan-capitalisation-retraite" element={<GuideSeptErreursCapitalisation />} />
          <Route path="/guide/inconvenients-retraite-par-capitalisation" element={<GuideInconvenientsCapitalisation />} />
          <Route path="/guide/krach-avant-la-retraite-que-faire" element={<GuideKrachAvantRetraite />} />
          <Route path="/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite" element={<GuideGarantieDepots />} />
          <Route path="/guide/garantie-assurance-vie-fgap-faillite-assureur" element={<GuideGarantieAssuranceVie />} />
          <Route path="/guide/garantie-des-titres-pea-compte-titres-faillite-courtier" element={<GuideGarantieTitres />} />
          <Route path="/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque" element={<GuideFondsEurosOuUc />} />
          <Route path="/guide/proteger-son-epargne-de-l-inflation" element={<GuideProtegerInflation />} />
          <Route path="/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition" element={<GuideDiversifierEpargne />} />
          <Route path="/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie" element={<GuideRisquesFiscauxReglementaires />} />
          <Route path="/guide/securiser-son-capital-avant-la-retraite-glissement-progressif" element={<GuideSecuriserCapitalRetraite />} />
          <Route path="/guide/mon-epargne-est-elle-protegee-checklist" element={<GuideEpargneProtegeeChecklist />} />
          <Route path="/guide/per-entreprise-ou-per-individuel" element={<GuidePerEntrepriseOuIndividuel />} />
          <Route path="/guide/choisir-intermediaire-assurance-vie-luxembourgeoise" element={<GuideChoisirIntermediaireAvLuxembourgeoise />} />
          <Route path="/guide/comment-choisir-son-contrat-de-capitalisation" element={<GuideChoisirContratCapitalisation />} />
          <Route path="/guide/per-erreurs-couteuses-sortie-capital-cas-chiffres" element={<ArticlePerErreursCout />} />
          <Route path="/guide/scpi-retraite-rendement-net-apres-impot-cas-chiffres" element={<ArticleScpiRetraiteRendementNet />} />
          <Route path="/guide/rachat-trimestres-pieges-delai-amortissement-cas-chiffres" element={<ArticleRachatTrimestresPieges />} />
          <Route path="/guide/assurance-vie-retraite-impot-sur-les-rachats-cas-chiffres" element={<ArticleAvRetraiteRachatsImpot />} />
          <Route path="/guide/assurance-vie-luxembourgeoise-pieges-cout-amende-declaration" element={<ArticleAvLuxPiegesCout />} />
          <Route path="/guide/contrat-de-capitalisation-apres-70-ans-succession-cas-chiffres" element={<ArticleCapitalisationApres70Ans />} />
          <Route path="/guide/divorce-apres-55-ans-retraite-epargne" element={<ArticleDivorceRetraite />} />
          <Route path="/guide/licenciement-58-60-ans-avant-retraite" element={<ArticleChomageAvantRetraite />} />
          <Route path="/guide/verser-sur-son-per-juste-avant-la-retraite" element={<ArticlePerAvantRetraite />} />
          <Route path="/guide/2-euros-de-retraite-pour-1-euro-cotise" element={<ArticleDeuxEurosPourUn />} />
          <Route path="/guide/8-pour-cent-par-an-en-bourse-realiste" element={<ArticleHuitPourCent />} />
          <Route path="/guide/assurance-vie-commune-entre-epoux" element={<ArticleAvCommuneEpoux />} />
          <Route path="/guide/bitcoin-et-retraite" element={<ArticleBitcoinRetraite />} />
          <Route path="/guide/retraite-2027-ce-qui-change" element={<ArticleRetraite2027 />} />
          <Route path="/guide/heriter-a-55-60-ans-retraite" element={<ArticleHeritageRetraite />} />
          <Route path="/guide/deces-conjoint-avant-retraite-pension-epargne" element={<ArticleVeuvageRetraite />} />
          <Route path="/guide/invalidite-longue-maladie-avant-retraite" element={<ArticleInvaliditeRetraite />} />
          <Route path="/guide/aider-parent-dependant-trimestres-retraite" element={<ArticleParentDependant />} />
          <Route path="/guide/rembourser-credit-immobilier-avant-retraite" element={<ArticleCreditAvantRetraite />} />
          <Route path="/guide/trop-d-argent-livrets-a-60-ans" element={<ArticleLivretsTropGarnis />} />
          <Route path="/guide/couple-non-marie-retraite-deces-reversion" element={<ArticleCoupleNonMarie />} />
          <Route path="/guide/aider-ses-enfants-sans-abimer-sa-retraite" element={<ArticleAiderEnfants />} />
          <Route path="/guide/garder-mutuelle-entreprise-retraite" element={<ArticleMutuelleRetraite />} />
          <Route path="/guide/pourquoi-la-retraite-par-capitalisation-est-devenue-vitale" element={<GuideVitalPourquoi />} />
          <Route path="/guide/ratio-cotisants-retraites-vieillissement-ce-que-cela-change" element={<GuideVitalRatio />} />
          <Route path="/guide/taux-de-remplacement-retraite-en-baisse-quel-revenu" element={<GuideVitalRemplacement />} />
          <Route path="/guide/reformes-des-retraites-depuis-1993-ce-qui-a-change" element={<GuideVitalReformes />} />
          <Route path="/guide/droits-a-la-retraite-futurs-incertitude-que-verifier" element={<GuideVitalIncertitude />} />
          <Route path="/guide/inflation-et-retraite-pension-capital-pouvoir-d-achat" element={<GuideVitalInflation />} />
          <Route path="/guide/esperance-de-vie-retraite-longue-comment-la-financer" element={<GuideVitalLongevite />} />
          <Route path="/guide/repartition-et-capitalisation-complementaires-quelle-part" element={<GuideVitalComplementarite />} />
          <Route path="/guide/retraite-par-capitalisation-que-faire-selon-son-age" element={<GuideVitalAge />} />
          <Route path="/proteger-son-epargne" element={<ProtegerEpargne />} />
          <Route path="/guide/per-assurance-vie-pea-scpi-capitaliser-matrice-de-decision" element={<GuideMatriceCapitalisation />} />
          <Route path="/guide/capitalisation-individuelle-collective-fonds-de-pension" element={<GuideCapitalisationIndivCollective />} />
          <Route path="/guide/capitaliser-immobilier-ou-bourse-retraite" element={<GuideImmobilierOuBourseCapitalisation />} />
          <Route path="/guide/avis-per-retraite-ce-que-disent-les-chiffres" element={<GuideAvisPer />} />
          <Route path="/guide/avis-assurance-vie-retraite-ce-que-disent-les-chiffres" element={<GuideAvisAssuranceVie />} />
          <Route path="/guide/avis-fonds-euros-etf-monde-scpi-retraite" element={<GuideAvisFondsEurosEtfScpi />} />
          <Route path="/guide/meilleures-facons-de-capitaliser-pour-sa-retraite-selon-son-profil" element={<GuideMeilleuresFacons />} />
          <Route path="/guide/choisir-per-assurance-vie-courtier-pea-scpi-grille-de-notation" element={<GuideGrilleChoix />} />
          <Route path="/professions-liberales" element={<ProfessionsLiberales />} />
          {plEntries.map(({ meta, Component }) => (
            <Route key={meta.path} path={meta.path} element={<Component />} />
          ))}
          <Route path="/independants" element={<Independants />} />
          {indEntries.map(({ meta, Component }) => (
            <Route key={meta.path} path={meta.path} element={<Component />} />
          ))}
          <Route path="/salaries" element={<Salaries />} />
          {salEntries.map(({ meta, Component }) => (
            <Route key={meta.path} path={meta.path} element={<Component />} />
          ))}
          <Route path="*" element={<Home />} />
        </Routes>
      </Layout>
    </>
  );
}
