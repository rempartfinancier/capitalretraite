import { AuthorBox, CtaBanner, RiskNotice } from "../components/Layout.jsx";
import {
  FISCALITE,
  IMMO,
  IMMO_EXEMPLES,
  V4_SCPI_NP,
  euros,
} from "../components/hypotheses.js";

// ---- Paramètres lus dans hypotheses.js (aucun chiffre en dur) ----
const N = V4_SCPI_NP;
const maj = N.maj;
const M = IMMO.scpiMarche;
const pctFr = (n) =>
  n.toLocaleString("fr-FR", { minimumFractionDigits: 0, maximumFractionDigits: 2 }) + " %";
const tauxDistrib = IMMO_EXEMPLES.scpiCredit.tauxDistribution;
const ps = FISCALITE.prelevementsSociaux.immobilier;

// Capital décaissé égal dans les deux cas : 100 000 € (valeur de référence)
const decaisse = N.valeurPleinePropriete;
const valeurReconstituee = decaisse / (1 - N.decotePct / 100); // valeur en pleine propriété que la nue-propriété permet de viser
const decoteImplicite = (Math.pow(valeurReconstituee / decaisse, 1 / N.dureeAnnees) - 1) * 100;

// Pleine propriété : revenus bruts, imposés au TMI + prélèvements sociaux (simplifié, sans abattement ni déduction)
const revenusBrutsAn = (decaisse * tauxDistrib) / 100;
const netAn = (tmi) => (revenusBrutsAn * (100 - tmi - ps)) / 100;
const netCumule = (tmi) => netAn(tmi) * N.dureeAnnees;

const valeurPPFin = (baissePct) => (decaisse * (100 - baissePct)) / 100;
const valeurNPFin = (baissePct) => (valeurReconstituee * (100 - baissePct)) / 100;

const tmiCentrale = N.tmiComparees[1];
const ppStable = valeurPPFin(0) + netCumule(tmiCentrale);
const ppBaisse = valeurPPFin(N.baissePrixPartPct) + netCumule(tmiCentrale);
const npStable = valeurNPFin(0);
const npBaisse = valeurNPFin(N.baissePrixPartPct);

const sources = [
  {
    label: "AMF — « Investir dans une SCPI » (guide, 2023)",
    url: "https://www.amf-france.org/sites/institutionnel/files/private/2023-12/2023_investir_dans_une_scpi.pdf",
  },
  {
    label: "ASPIM — Communiqué de presse du 1er semestre 2026 (5 août 2026)",
    url: "https://www.aspim.fr/content/uploads/2026/08/ASPIM_CP-1S-2026_V7-def.pdf",
  },
  {
    label: "notaires.fr — Le démembrement de propriété",
    url: "https://www.notaires.fr/fr/donation-succession/succession/le-demembrement-de-propriete",
  },
  {
    label: "BOFiP — IFI : démembrement de propriété (BOI-PAT-IFI-20-20-30-10)",
    url: "https://bofip.impots.gouv.fr/bofip/11310-PGP.html/identifiant=BOI-PAT-IFI-20-20-30-10-20180608",
  },
  {
    label: "Service-Public.gouv.fr — Impôt sur le revenu : plus-value immobilière (fiche F10864)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F10864",
  },
  {
    label: "Service-Public.gouv.fr — Prélèvements sociaux sur les revenus du patrimoine (fiche F2329)",
    url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F2329",
  },
  {
    label: "impots.gouv.fr — Portail des particuliers",
    url: "https://www.impots.gouv.fr",
  },
];

export default function GuideScpiDemembrementTemporaire() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Guide de décision · Immobilier</span>
          <h1>SCPI en démembrement temporaire : nue-propriété avant la retraite</h1>
          <p className="sub">
            Décote, pas de revenus pendant la durée, reconstitution de la pleine propriété,
            risques et profils concernés. Mis à jour en {maj}.
          </p>
        </div>
      </section>
      <section className="section">
        <div className="container prose">
          <div className="resume-executif">
            <p>
              <strong>L'essentiel :</strong> acheter des parts de SCPI en nue-propriété pour une
              durée de {N.dureeMinAnnees} à {N.dureeMaxAnnees} ans (durées usuelles, variables selon l'offre)
              permet de payer moins cher qu'en pleine propriété, sans toucher de revenus ni être
              imposé dessus pendant le démembrement. La pleine propriété se reconstitue à l'échéance.
              Dans l'exemple de cette page, une décote supposée de {N.decotePct} % revient à{" "}
              {pctFr(decoteImplicite)} par an sur {N.dureeAnnees} ans, à condition que le prix des
              parts ne baisse pas. La décote n'est pas un rendement garanti : elle rémunère le
              blocage du capital, l'absence de revenus et un risque de perte en capital. Ce guide
              ne constitue pas un conseil personnalisé.
            </p>
          </div>

          <p>
            Prenons Sylvie, {N.ageExemple} ans, cadre, imposée à une tranche marginale élevée, qui a besoin
            de ses revenus actuels et souhaite se constituer un capital immobilier à partir de{" "}
            {N.ageExemple + N.dureeAnnees} ans, sans augmenter son imposition d'ici là. Ce profil composite, sans lien avec un cas réel,
            est celui à qui l'on présente le plus souvent le démembrement temporaire. Ce guide décrit ce
            qu'il apporte, ce qu'il coûte et ce qu'il laisse comme risques.
          </p>
          <p>
            Pour le principe général de l'usufruit et de la nue-propriété, voir{" "}
            <a href="/guide/demembrement-nue-propriete-retraite">démembrement et nue-propriété à la retraite</a>.
            Pour le fonctionnement d'une SCPI, voir{" "}
            <a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a>, et pour la sélection,{" "}
            <a href="/guide/comment-choisir-une-scpi-checklist">comment choisir une SCPI</a>. Ici : la
            <strong> décision d'acheter en nue-propriété</strong>.
          </p>

          <div className="sommaire">
            <strong>Sommaire</strong>
            <ol>
              <li><a href="#principe">Comment fonctionne le démembrement temporaire d'une SCPI ?</a></li>
              <li><a href="#decote">D'où vient la décote, et que vaut-elle ?</a></li>
              <li><a href="#fiscalite">Quelle fiscalité pendant et après ?</a></li>
              <li><a href="#etapes">Comment acheter : les étapes</a></li>
              <li><a href="#exemple">Exemple chiffré : nue-propriété et pleine propriété</a></li>
              <li><a href="#risques">Quels risques en clair ?</a></li>
              <li><a href="#profil">À qui cela s'adresse-t-il ?</a></li>
              <li><a href="#checklist">Check-list avant de souscrire</a></li>
              <li><a href="#pieges">Quels pièges éviter ?</a></li>
              <li><a href="#tableau">Quand ça vaut le coup, quand éviter</a></li>
              <li><a href="#faq">Questions fréquentes</a></li>
              <li><a href="#synthese">Notre analyse, en synthèse</a></li>
              <li><a href="#lire-aussi">Pour aller plus loin</a></li>
              <li><a href="#sources">Sources officielles</a></li>
            </ol>
          </div>

          <h2 id="principe">Comment fonctionne le démembrement temporaire d'une SCPI ?</h2>
          <p>
            Les parts de SCPI sont divisées pour une durée fixe en deux droits : l'<strong>usufruit</strong>{" "}
            (le droit de percevoir les loyers) et la <strong>nue-propriété</strong> (la propriété
            des parts, sans les revenus). L'usufruit est souvent acquis par un investisseur institutionnel ;
            l'épargnant achète la nue-propriété à un prix décoté. À l'échéance, l'usufruit s'éteint
            sans formalité fiscale ni somme à payer, et le nu-propriétaire retrouve la pleine
            propriété des parts. Il perçoit alors les revenus comme n'importe quel porteur de parts.
          </p>
          <p>
            En pratique, vous n'avez rien à faire pendant la durée : pas de revenus à déclarer, pas
            de décision de gestion. Mais vous ne pouvez pas non plus disposer librement des parts
            pendant cette période.
          </p>

          <h2 id="decote">D'où vient la décote, et que vaut-elle ?</h2>
          <p>
            La décote d'entrée reflète la valeur des revenus auxquels vous renoncez pendant la
            durée du démembrement : plus la durée est longue, plus la décote est élevée. Son
            niveau dépend de l'offre, de la durée et des conditions de marché ; dans l'exemple
            ci-dessous, nous retenons {N.decotePct} % pour {N.dureeAnnees} ans, comme hypothèse
            d'école.
          </p>
          <p>
            Attention à ne pas la lire comme un rendement. Elle ne devient un gain que si, à
            l'échéance, les parts valent au moins autant qu'à l'entrée : si le prix baisse, la décote
            peut être entièrement absorbée. Et les frais de souscription (de {M.fraisSouscriptionAmfMin} %
            à {M.fraisSouscriptionAmfMax} % du prix selon l'AMF, variables d'une SCPI à l'autre) viennent
            réduire l'avantage : lisez dans la note d'information comment ils s'articulent avec la
            décote affichée. La valeur fiscale d'un usufruit temporaire (barème de l'article 669 du CGI)
            n'est pas le prix de marché : ne confondez pas les deux.
          </p>

          <h2 id="fiscalite">Quelle fiscalité pendant et après ?</h2>
          <ul>
            <li>
              {/* À VÉRIFIER : déductibilité des intérêts d'un crédit finançant la nue-propriété sur d'autres revenus fonciers */}
              <strong>Pendant le démembrement</strong> : le nu-propriétaire ne perçoit aucun revenu
              et n'a donc rien à déclarer à ce titre ; il n'y a pas non plus d'augmentation de son
              revenu fiscal de référence due aux parts. En contrepartie, les parts ne produisent aucun
              revenu sur lequel imputer des charges, comme les intérêts d'un éventuel crédit : leur
              traitement fiscal se fait confirmer avant d'emprunter.
            </li>
            <li>
              <strong>IFI (impôt sur la fortune immobilière)</strong> : il ne concerne que les
              patrimoines immobiliers nets supérieurs à {euros(IMMO.scpiFiscalite.ifiSeuilAssujettissement)} au
              1<sup>er</sup> janvier. Pour un démembrement, la règle générale taxe l'usufruitier sur
              la valeur en pleine propriété (art. 968 du CGI, BOFiP BOI-PAT-IFI-20-20-30-10) ; les
              exceptions prévues par cet article (usufruit légal du conjoint, vente avec réserve
              d'usufruit, etc.) ne visent pas l'achat d'une nue-propriété de SCPI. Le nu-propriétaire
              n'a donc pas, en principe, à déclarer ces parts à l'IFI pendant la durée du démembrement.
            </li>
            <li>
              <strong>À l'échéance</strong> : la pleine propriété est reconstituée sans droits
              ni impôt. Les revenus redeviennent imposables comme revenus fonciers, avec{" "}
              {pctFr(ps)} de prélèvements sociaux, selon le régime applicable (voir{" "}
              <a href="/guide/scpi-fiscalite-revenus-plus-values">fiscalité des SCPI</a>).
            </li>
            <li>
              {/* À VÉRIFIER : prix d'acquisition retenu après extinction de l'usufruit (doctrine BOFiP RFPI non lue intégralement) */}
              <strong>À la revente</strong> : l'usufruit éteint étant réputé acquis pour un prix nul,
              la plus-value se calcule en principe à partir du prix payé pour la nue-propriété ; la
              décote réapparaît donc dans la plus-value imposable (régime de la plus-value
              immobilière des particuliers, fiche F10864). Faites confirmer le calcul par la
              société de gestion.
            </li>
            <li>
              <strong>Aucune déduction du revenu global</strong> : contrairement à un PER, le
              versement n'ouvre pas de réduction d'impôt.
            </li>
          </ul>

          <h2 id="etapes">Comment acheter : les étapes</h2>
          <ol>
            <li>
              <strong>Définissez l'horizon.</strong> Quelle date voulez-vous pour retrouver la
              pleine propriété ? Elle doit tomber à un moment où vous aurez besoin ou envie de revenus
              (en général autour de la retraite), pas avant.
            </li>
            <li>
              <strong>Vérifiez que vous n'aurez pas besoin de ce capital</strong> pendant la durée :
              les parts sont difficiles à revendre avant l'échéance.
            </li>
            <li>
              <strong>Comparez les offres</strong> : durée, décote, société de gestion, nature du
              patrimoine, frais, conditions de reconstitution. La documentation de chaque offre
              (document d'informations clés, note d'information) est obligatoire.
            </li>
            <li>
              <strong>Lisez le DIC</strong> : l'indicateur de risque (de 1 à {M.dicIndicateurRisqueEchelle}) et la durée de
              détention recommandée.
            </li>
            <li>
              <strong>Souscrivez</strong> auprès de la société de gestion ou d'un intermédiaire :
              bulletin de souscription, pièces d'identité, justificatif de domicile, origine des
              fonds. Un questionnaire d'adéquation est demandé : répondez en conscience.
            </li>
            <li>
              <strong>Conservez l'acte ou l'attestation</strong> de nue-propriété et la date
              exacte de réunion de la pleine propriété.
            </li>
            <li>
              <strong>Programmez l'échéance</strong> : au terme, prévoyez de redéfinir le rôle de ces
              parts dans votre budget de retraite.
            </li>
          </ol>
          <p>
            Pour souscrire avec accompagnement, vous pouvez consulter{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>{" "}
            (lien vers un site partenaire du réseau). Ce n'est pas une recommandation d'achat :
            l'adéquation d'un produit à votre situation relève d'un conseil personnalisé.
          </p>

          <h2 id="exemple">Exemple chiffré : nue-propriété et pleine propriété</h2>
          <div className="note">
            <p>
              Exemple purement illustratif, sans lien avec une offre réelle. On investit{" "}
              {euros(decaisse)} dans les deux cas, pendant {N.dureeAnnees} ans. Pleine propriété :
              taux de distribution brut de {pctFr(tauxDistrib)} supposé constant, revenus imposés à la
              tranche marginale indiquée plus {pctFr(ps)} de prélèvements sociaux (calcul simplifié,
              sans abattement ni déduction), revenus nets non réinvestis. Nue-propriété : décote de{" "}
              {N.decotePct} %, donc {euros(decaisse)} permettent de viser {euros(valeurReconstituee)} de valeur
              en pleine propriété à l'échéance ({euros(decaisse)} ÷ (1 − {N.decotePct} %)), frais de souscription
              réputés inclus dans cette décote. Scénarios : prix de part inchangé, ou baisse de{" "}
              {N.baissePrixPartPct} %. Rien de cela n'est une prévision.
            </p>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Au bout de {N.dureeAnnees} ans (TMI de {tmiCentrale} %)</th>
                  <th>Pleine propriété</th>
                  <th>Nue-propriété</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Capital décaissé</td>
                  <td>{euros(decaisse)}</td>
                  <td>{euros(decaisse)}</td>
                </tr>
                <tr>
                  <td>Revenus bruts par an</td>
                  <td>{euros(decaisse)} × {pctFr(tauxDistrib)} = {euros(revenusBrutsAn)}</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Revenus nets d'impôt par an</td>
                  <td>{euros(revenusBrutsAn)} × (100 % − {tmiCentrale} % − {pctFr(ps)}) = {euros(netAn(tmiCentrale))}</td>
                  <td>Aucun</td>
                </tr>
                <tr>
                  <td>Revenus nets cumulés</td>
                  <td>{euros(netCumule(tmiCentrale))}</td>
                  <td>0 €</td>
                </tr>
                <tr>
                  <td>Valeur des parts, prix inchangé</td>
                  <td>{euros(valeurPPFin(0))}</td>
                  <td>{euros(npStable)}</td>
                </tr>
                <tr>
                  <td>Total, prix inchangé</td>
                  <td><strong>{euros(ppStable)}</strong></td>
                  <td><strong>{euros(npStable)}</strong></td>
                </tr>
                <tr>
                  <td>Valeur des parts, baisse de {N.baissePrixPartPct} %</td>
                  <td>{euros(valeurPPFin(N.baissePrixPartPct))}</td>
                  <td>{euros(npBaisse)}</td>
                </tr>
                <tr>
                  <td>Total, baisse de {N.baissePrixPartPct} %</td>
                  <td><strong>{euros(ppBaisse)}</strong></td>
                  <td><strong>{euros(npBaisse)}</strong></td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            L'effet de la tranche d'imposition : plus elle est élevée, plus les revenus nets de la
            pleine propriété sont faibles, donc plus la nue-propriété est comparativement avantageuse.
          </p>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Tranche marginale</th>
                  <th>Revenus nets cumulés, pleine propriété</th>
                  <th>Total, prix inchangé</th>
                  <th>Total nue-propriété, prix inchangé</th>
                </tr>
              </thead>
              <tbody>
                {N.tmiComparees.map((t) => (
                  <tr key={t}>
                    <td>{t} %</td>
                    <td>{euros(netCumule(t))}</td>
                    <td>{euros(valeurPPFin(0) + netCumule(t))}</td>
                    <td>{euros(npStable)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Lecture prudente : l'avantage apparent de la nue-propriété ({euros(npStable - ppStable)} à
            la tranche de {tmiCentrale} %, prix inchangé) vient de l'hypothèse de décote, de la
            stabilité du prix des parts et de la comparaison à un revenu supposé constant. Il s'accompagne d'un
            capital bloqué pendant {N.dureeAnnees} ans et d'aucun revenu pour financer le quotidien. Si
            la décote réelle est plus faible ou si le prix des parts baisse davantage, l'écart se réduit
            ou s'inverse. Rappel : le prix moyen des parts de SCPI a varié de {pctFr(M.variationPrixPart2025)} en
            2025 et de {pctFr(M.variationPrixPartS12026)} au premier semestre 2026 (ASPIM), avec de
            fortes différences entre SCPI.
          </p>

          <h2 id="risques">Quels risques en clair ?</h2>
          <ul>
            <li>
              <strong>Perte en capital.</strong> Le prix des parts n'est pas garanti ; la décote ne
              protège pas d'une baisse.
            </li>
            <li>
              <strong>Liquidité.</strong> Revendre une nue-propriété avant l'échéance peut être long,
              voire impossible à un prix acceptable : le marché secondaire du démembrement est
              étroit. {M.partsEnAttenteS12026Pct} % de la capitalisation était en attente de retrait au
              30 juin 2026 (ASPIM).
            </li>
            <li>
              <strong>Revenus futurs incertains.</strong> Reconstituer la pleine propriété ne dit
              rien du niveau des loyers distribués ensuite.
            </li>
            <li>
              <strong>Frais</strong> de souscription et de gestion : à lire dans la documentation.
            </li>
            <li>
              <strong>Risque lié à la SCPI et à la société de gestion</strong> : patrimoine, endettement,
              politique de distribution.
            </li>
            <li>
              <strong>Risque de décès, de changement de projet ou de besoin de trésorerie</strong>{" "}
              pendant la durée : les parts font partie de la succession et ne se libèrent pas à
              la demande.
            </li>
          </ul>

          <h2 id="profil">À qui cela s'adresse-t-il ?</h2>
          <p>
            En général à un épargnant qui cumule ces caractéristiques : une tranche marginale
            d'imposition élevée, des revenus actuels suffisants, un horizon de {N.dureeMinAnnees} à{" "}
            {N.dureeMaxAnnees} ans avant d'avoir besoin de revenus, une épargne de précaution déjà
            constituée et une part de patrimoine qu'il peut bloquer. À l'inverse, il ne convient pas
            à qui a besoin d'un complément de revenu immédiat, d'un capital disponible, ou
            d'une imposition modérée (la tranche de {N.tmiComparees[0]} % réduit l'avantage dans l'exemple).
          </p>
          <p>
            Pour comparer avec d'autres supports (assurance-vie, PER), voir{" "}
            <a href="/guide/scpi-assurance-vie-ou-per">SCPI : assurance-vie ou PER</a> et{" "}
            <a href="/guide/immobilier-locatif-ou-assurance-vie">immobilier locatif ou assurance-vie</a>.
            Pour comprendre l'effet du crédit, voir{" "}
            <a href="/guide/scpi-a-credit-ou-comptant">SCPI à crédit ou au comptant</a>.
          </p>

          <h2 id="checklist">Check-list avant de souscrire</h2>
          <ul>
            <li>Je n'aurai pas besoin de ce capital avant l'échéance.</li>
            <li>J'ai une épargne de précaution et des revenus suffisants hors de ces parts.</li>
            <li>J'ai lu le DIC et la note d'information : durée, décote, frais, société de gestion.</li>
            <li>Je connais la date exacte de reconstitution de la pleine propriété.</li>
            <li>J'ai fait confirmer le traitement fiscal (IFI, plus-value à la revente) par un notaire ou la documentation.</li>
            <li>Je comprends que la décote n'est pas un rendement et qu'une perte en capital est possible.</li>
            <li>La part en SCPI reste limitée dans mon patrimoine.</li>
          </ul>

          <h2 id="pieges">Quels pièges éviter ?</h2>
          <ul>
            <li>
              <strong>Confondre décote et rendement</strong> : elle ne vaut que si les parts
              conservent leur prix.
            </li>
            <li>
              <strong>Ignorer l'impossibilité de vendre</strong> avant l'échéance.
            </li>
            <li>
              <strong>Oublier que la pleine propriété ne donne pas un revenu garanti</strong> après
              l'échéance.
            </li>
            <li>
              <strong>Penser à l'économie d'impôt seule</strong> : un produit se choisit d'abord pour
              son rôle dans votre patrimoine.
            </li>
            <li>
              <strong>Trop concentrer</strong> sur une SCPI, une société de gestion ou une
              même échéance.
            </li>
            <li>
              <strong>Comparer des durées différentes</strong> : une décote sur 5 ans et une sur 15
              ans ne se comparent pas directement.
            </li>
          </ul>

          <h2 id="tableau">Quand ça vaut le coup, quand éviter</h2>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Piste de réflexion</th>
                  <th>Peut avoir du sens si…</th>
                  <th>À éviter si…</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Nue-propriété de SCPI</td>
                  <td>
                    TMI élevée, pas besoin de revenus ni de capital avant l'échéance, horizon de{" "}
                    {N.dureeMinAnnees} à {N.dureeMaxAnnees} ans, épargne de précaution constituée.
                  </td>
                  <td>
                    Besoin de revenus ou de liquidité, TMI faible, patrimoine déjà concentré en
                    immobilier.
                  </td>
                </tr>
                <tr>
                  <td>Pleine propriété</td>
                  <td>Vous voulez des revenus immédiats et une plus grande liquidité relative.</td>
                  <td>Vous êtes fortement imposé et n'avez pas besoin de revenus avant la retraite.</td>
                </tr>
                <tr>
                  <td>PER ou assurance-vie</td>
                  <td>Vous cherchez une enveloppe souple, déductible (PER) ou liquide (assurance-vie).</td>
                  <td>Vous voulez spécifiquement de l'immobilier non coté.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2 id="faq">Questions fréquentes</h2>
          <h3>Quels sont les avantages du démembrement de SCPI ?</h3>
          <p>
            Un prix d'achat décoté, aucun revenu imposable pendant la durée pour le nu-propriétaire et,
            en principe, pas d'IFI sur ces parts pendant cette période (c'est l'usufruitier qui les déclare). En
            contrepartie, des parts bloquées et un risque de perte en capital.
          </p>
          <h3>Quels sont les inconvénients du démembrement de SCPI ?</h3>
          <p>
            Aucun revenu pendant {N.dureeMinAnnees} à {N.dureeMaxAnnees} ans, liquidité très limitée, frais
            de souscription, absence de réduction d'impôt à l'entrée, et un résultat qui dépend du prix
            des parts à l'échéance.
          </p>
          <h3>Démembrement de SCPI ou pleine propriété : que choisir ?</h3>
          <p>
            La pleine propriété donne des revenus tout de suite, la nue-propriété une décote et pas de
            revenus avant l'échéance. Le choix dépend de votre tranche d'imposition, de votre besoin de
            revenus et de votre horizon, voir l'exemple chiffré.
          </p>
          <h3>Qu'est-ce que la décote d'une SCPI en démembrement ?</h3>
          <p>
            C'est l'écart entre le prix de la nue-propriété et la valeur de la pleine propriété, qui
            reflète les revenus auxquels vous renoncez pendant la durée. Elle varie selon la durée et
            l'offre ; elle n'est pas un rendement garanti.
          </p>
          <h3>Que se passe-t-il à la fin du démembrement ?</h3>
          <p>
            L'usufruit s'éteint et vous retrouvez la pleine propriété des parts, sans droits ni impôt
            à payer, puis vous percevez les revenus. Leur niveau n'est pas garanti.
          </p>
          <h3>Un démembrement temporaire de SCPI est-il imposé à l'IFI ?</h3>
          <p>
            En principe non pour le nu-propriétaire : l'article 968 du CGI fait déclarer la valeur en
            pleine propriété par l'usufruitier, et ses exceptions ne visent pas ce type d'achat. Et l'IFI ne vise que les patrimoines immobiliers
            nets au-delà de {euros(IMMO.scpiFiscalite.ifiSeuilAssujettissement)}.
          </p>
          <h3>Peut-on revendre sa nue-propriété de SCPI avant l'échéance ?</h3>
          <p>
            Parfois, mais le marché secondaire est étroit et la vente peut prendre du temps ou se
            faire à un prix inférieur. Il vaut mieux ne souscrire que si l'on peut attendre le terme.
          </p>
          <h3>Le démembrement de SCPI convient-il pour préparer sa retraite ?</h3>
          <p>
            Il peut servir à reconstituer un patrimoine générateur de revenus à une date choisie,
            mais il bloque le capital et ne verse aucun revenu avant l'échéance. Il se place en
            complément d'une épargne plus liquide : voir la page{" "}
            <a href="/retraite-par-capitalisation">retraite par capitalisation</a>. Aucun résultat
            n'est garanti.
          </p>
          <h3>Où trouver des SCPI en démembrement ?</h3>
          <p>
            Auprès des sociétés de gestion et d'intermédiaires. Pour comparer les véhicules, vous pouvez
            consulter{" "}
            <a href="https://scpirentable.fr" target="_blank" rel="noopener noreferrer">scpirentable.fr</a>{" "}
            (lien vers un site partenaire du réseau). Voir aussi la{" "}
            <a href="/strategies/immobilier-retraite">stratégie immobilier</a>.
          </p>

          <h2 id="synthese">Notre analyse, en synthèse</h2>
          <p>
            Le démembrement temporaire échange un revenu aujourd'hui contre une pleine propriété
            demain, avec une décote à l'entrée. Dans l'exemple, la décote de {N.decotePct} %
            équivaut à {pctFr(decoteImplicite)} par an sur {N.dureeAnnees} ans si le prix des parts
            reste stable ; cet avantage disparaît en partie ou en totalité si le prix baisse. Il
            s'adresse à un profil étroit : fortement imposé, sans besoin de revenus ni de liquidité d'ici
            l'échéance. Dans tous les cas, la décote se lit comme la contrepartie d'un blocage, pas
            comme un gain acquis.
          </p>
          <p>
            Notre <a href="/simulateur-retraite">simulateur de retraite</a> donne un premier ordre de
            grandeur de pension ; le{" "}
            <a href="/bilan-retraite">bilan retraite gratuit de 15 minutes</a> sert à situer ce type
            de placement dans l'ensemble de votre patrimoine. Selon votre statut, voir aussi les
            espaces <a href="/salaries">salariés</a>, <a href="/independants">indépendants</a> et{" "}
            <a href="/professions-liberales">professions libérales</a>.
          </p>

          <h2 id="lire-aussi">Pour aller plus loin</h2>
          <ul>
            <li><a href="/guide/demembrement-nue-propriete-retraite">Démembrement et nue-propriété à la retraite</a></li>
            <li><a href="/guide/scpi-preparer-sa-retraite">SCPI et retraite</a></li>
            <li><a href="/guide/comment-choisir-une-scpi-checklist">Comment choisir une SCPI : la check-list</a></li>
            <li><a href="/guide/scpi-fiscalite-revenus-plus-values">Fiscalité des SCPI : revenus et plus-values</a></li>
            <li><a href="/guide/immobilier-locatif-ou-assurance-vie">Immobilier locatif ou assurance-vie</a></li>
            <li><a href="/guide/donation-ou-assurance-vie-transmission">Donation ou assurance-vie</a></li>
          </ul>

          <h2 id="sources">Sources officielles</h2>
          <p>Sources consultées en novembre 2026 :</p>
          <ul>
            {sources.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="note">
            <p>
              Cette analyse est générale et ne constitue pas un conseil personnalisé : elle se
              limite à une piste de réflexion à examiner cas par cas. Les règles citées sont celles
              publiées en {maj} et peuvent évoluer. Les exemples chiffrés sont des illustrations
              composites sur hypothèses affichées (décote, distribution, prix de part), sans lien avec une
              offre réelle ; ils ne préjugent ni des résultats futurs ni des décotes que vous
              trouverez. Les SCPI présentent un risque de perte en capital et de liquidité ; les
              performances passées ne préjugent pas des performances futures.
            </p>
          </div>
          <AuthorBox />
          <RiskNotice />
        </div>
      </section>
      <CtaBanner title="Bloquer du capital se décide avec un horizon de retraite chiffré." />
    </>
  );
}
