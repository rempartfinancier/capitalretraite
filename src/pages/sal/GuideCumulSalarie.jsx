import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { ARetenir, Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteSal, EnTeteSal, LiensSal, LienSal } from "../../components/Sal.jsx";
import { euros, RETRAITE_PROGRESSIVE_CUMUL as RP } from "../../components/hypotheses.js";
import { SAL_S14 as C } from "../../components/hypotheses-sal.js";
import meta from "./GuideCumulSalarie.meta.js";

export default function GuideCumulSalarie() {
  const prog = C.progressive;
  const fraction = 100 - prog.quotite;
  const pensionPartielle = Math.round((prog.pensionEntiereMensuelle * fraction) / 100);
  const salairePartiel = Math.round((prog.salaireTempsPleinMensuel * prog.quotite) / 100);
  const cum = C.cumul2027;
  const depassement = Math.max(0, cum.revenuActiviteAnnuel - RP.seuilCumul2027);
  const reduction = Math.round((depassement * RP.tauxReductionAuDela) / 100);

  return (
    <>
      <EnTeteSal
        h1={meta.h1 || meta.title}
        sub="Travailler après la retraite, ou lever le pied avant de partir : qui y a droit, ce que l'employeur peut refuser, et combien vous toucherez."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            le cumul emploi-retraite suppose d'avoir fait liquider sa pension ; la retraite progressive se demande dès {RP.ageRetraiteProgressive} ans avec {RP.trimestresRetraiteProgressive} trimestres, en gardant une activité à {RP.quotiteMin} à {RP.quotiteMax} % d'un temps complet. Les règles du cumul changent selon que la pension prend effet avant ou à partir du 1er janvier 2027. Si vous voulez lever le pied sans cesser de travailler, regardez d'abord la retraite progressive.
          </EnBref>
          <Sommaire
            items={[
              ["difference", "Cumul emploi-retraite ou retraite progressive : quelle différence ?"],
              ["cumul", "Comment fonctionne le cumul emploi-retraite d'un salarié ?"],
              ["progressive", "Quelles conditions pour la retraite progressive ?"],
              ["employeur", "L'employeur peut-il refuser ?"],
              ["effet", "Quel effet sur la pension ?"],
              ["exemples", "Deux exemples chiffrés"],
              ["choix", "Laquelle choisir ?"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Cumul emploi-retraite">
            situation d'un assuré qui perçoit sa pension de retraite et exerce en même temps une activité professionnelle, dans des limites de revenus ou de cotisations fixées par les textes.
          </Definition>
          <Definition terme="Retraite progressive">
            dispositif qui permet à un salarié du privé de réduire son temps de travail avant son départ complet et de percevoir, en parallèle, une fraction de sa pension de retraite.
          </Definition>

          <h2 id="difference">Cumul emploi-retraite ou retraite progressive : quelle différence ?</h2>
          <Reponse>
            Le cumul emploi-retraite intervient après le départ : la pension est liquidée, puis une activité est reprise ou poursuivie. La retraite progressive intervient avant le départ complet : le salarié passe à temps partiel et reçoit une fraction de sa pension. Il lui faut l'accord de l'employeur, alors que le cumul passe par un contrat de travail ordinaire.
          </Reponse>
          <p>
            Cette page s'adresse aux salariés du privé. Pour les règles valables dans tous les régimes, voir le <Link to="/guide/cumul-emploi-retraite-comment-ca-marche">fonctionnement du cumul emploi-retraite</Link> et le choix entre <Link to="/guide/retraite-progressive-ou-cumul-emploi-retraite">retraite progressive et cumul</Link>. Les fonctionnaires ont leurs propres règles (<Link to="/guide/retraite-fonctionnaires-completer">retraite des fonctionnaires</Link>).
          </p>

          <h2 id="cumul">Comment fonctionne le cumul emploi-retraite d'un salarié ?</h2>
          <Reponse>
            Le salarié fait d'abord liquider sa pension, puis cumule celle-ci avec un salaire. La date d'effet de la pension fixe les règles : avant le 1er janvier 2027, cumul intégral ou plafonné selon les conditions ; à partir de 2027, un seuil de revenus annuel s'applique entre l'âge légal et {RP.ageCumulLibre} ans, au-delà duquel la pension peut être réduite.
          </Reponse>
          <Tableau
            colonnes={["Date d'effet de la pension", "Principe général", "Point d'attention"]}
            lignes={[
              [
                "Avant le 1er janvier 2027",
                `Cumul intégral si les conditions sont remplies, sinon cumul plafonné (${RP.tauxSmicCumulPlafonne} % du Smic, soit ${euros(RP.plafondCumulPlafonneMensuel)} brut par mois, ou dernier salaire s'il est supérieur).`,
                `Reprise chez le dernier employeur : délai de ${RP.delaiMemeEmployeurMois} mois, sauf exceptions.`,
              ],
              [
                "À partir du 1er janvier 2027",
                `Entre l'âge légal et ${RP.ageCumulLibre} ans, seuil de ${euros(RP.seuilCumul2027)} de revenus par année civile ; au-delà, la pension est réduite de ${RP.tauxReductionAuDela} % du dépassement.`,
                `À partir de ${RP.ageCumulLibre} ans, cumul sans réduction (fiche F13243).`,
              ],
            ]}
            legende={`Règles générales du cumul emploi-retraite du salarié, service-public.gouv.fr, fiche F13243, vérifiée le 12 novembre 2026. ${RP.maj}.`}
          />
          <p>
            La réduction éventuelle est limitée à {RP.limiteRetenueMensuelle} de l'échéance de pension mensuelle. Pour les pensions prenant effet avant 2027, en cumul intégral, l'activité peut ouvrir droit à une nouvelle pension, plafonnée à {euros((RP.pass2026 * RP.tauxPassSecondePension) / 100)} bruts par an en 2026 et obtenue une seule fois par caisse de base ; en cumul plafonné, elle n'ouvre aucun droit. Pour les pensions prenant effet à partir de 2027, les nouveaux droits ne s'ouvrent qu'à partir de {RP.ageCumulLibre} ans. Les conditions complètes du cumul intégral avant 2027 et les exceptions à la règle de reprise chez le dernier employeur sont sur la fiche Service-public F13243. Pensez à déclarer votre reprise d'activité à la caisse : voir le guide sur les <Link to="/guide/cumul-emploi-retraite-demarches-declarations">démarches et déclarations du cumul</Link>.
          </p>

          <h2 id="progressive">Quelles conditions pour la retraite progressive ?</h2>
          <Reponse>
            Pour les pensions prenant effet depuis le 1er septembre 2025, il faut avoir au moins {RP.ageRetraiteProgressive} ans et {RP.trimestresRetraiteProgressive} trimestres de durée d'assurance, tous régimes de base confondus. L'activité doit représenter entre {RP.quotiteMin} % et {RP.quotiteMax} % d'un temps complet, avec un accord ou une absence de refus motivé de l'employeur.
          </Reponse>
          <p>
            Pour un salarié en forfait de {RP.forfaitJoursReference} jours, l'Assurance retraite indique un équivalent de {RP.forfaitJoursMin} à {RP.forfaitJoursMax} jours par an. La demande à la caisse peut être déposée au plus tôt {RP.delaiDemandeCaisseMois} mois avant la date souhaitée. Pour savoir quoi envoyer et quand, voir le guide sur la <Link to="/guide/retraite-progressive-demarche-delais-employeur">demande de retraite progressive et les délais avec l'employeur</Link>.
          </p>

          <h2 id="employeur">L'employeur peut-il refuser ?</h2>
          <Reponse>
            Pour une retraite progressive, oui, mais par écrit et avec un motif, par exemple si la durée de travail demandée est incompatible avec l'activité de l'entreprise. Vous faites votre demande par lettre et l'employeur a {RP.delaiReponseEmployeurMois} mois pour répondre. Sans réponse dans ce délai, l'accord est réputé acquis.
          </Reponse>
          <p>
            Si l'employeur accepte, le passage à temps partiel se fait par un avenant au contrat de travail. Regardez aussi votre convention collective, qui peut prévoir mieux. Pour le cumul emploi-retraite, il faut simplement qu'une entreprise vous embauche ou vous réembauche.
          </p>

          <h2 id="effet">Quel effet sur la pension ?</h2>
          <Reponse>
            En retraite progressive, la fraction de pension versée est égale à 100 % moins la quotité de travail : à 60 % d'activité, 40 % de la pension est perçue. En cumul emploi-retraite, la pension est maintenue, sous réserve de la réduction possible à partir de 2027 au-delà du seuil de revenus.
          </Reponse>
          <p>
            En retraite progressive, vous gagnez moins qu'à temps plein, mais vous continuez à cotiser et votre pension est recalculée au départ définitif. En cumul, la pension est fixée dès le départ : si vous partez avec une décote, vous la gardez (voir <Link to="/guide/surcote-decote-retraite">surcote et décote</Link>). Pour estimer votre pension de départ, voir <LienSal slug="pension-moyenne-taux-remplacement-salaries" /> et <LienSal slug="regime-general-agirc-arrco-salaries" />.
          </p>

          <h2 id="exemples">Deux exemples chiffrés</h2>
          <Reponse>
            Deux exemples fictifs, en brut. En retraite progressive à {prog.quotite} % d'un salaire de {euros(prog.salaireTempsPleinMensuel)}, le salaire devient {euros(salairePartiel)} et {fraction} % d'une pension entière de {euros(prog.pensionEntiereMensuelle)} est versée. En cumul 2027, la réduction dépend du dépassement du seuil annuel.
          </Reponse>
          <Tableau
            colonnes={["Exemple (montants bruts)", "Hypothèses", "Résultat"]}
            lignes={[
              [
                "Retraite progressive",
                `Salaire à temps plein ${euros(prog.salaireTempsPleinMensuel)} par mois ; quotité ${prog.quotite} % ; pension entière estimée ${euros(prog.pensionEntiereMensuelle)} par mois`,
                `Salaire ${euros(salairePartiel)} + pension ${euros(pensionPartielle)} (${fraction} %), soit ${euros(salairePartiel + pensionPartielle)} bruts par mois`,
              ],
              [
                "Cumul, pension à partir de 2027, entre l'âge légal et 67 ans",
                `Pension ${euros(cum.pensionAnnuelle)} par an ; salaire ${euros(cum.revenuActiviteAnnuel)} par an ; seuil ${euros(RP.seuilCumul2027)}`,
                `Dépassement ${euros(depassement)} ; réduction de ${RP.tauxReductionAuDela} %, soit ${euros(reduction)} par an`,
              ],
            ]}
            legende="Exemples fictifs ; montants bruts, hors prélèvements, règles décrites sur la base des fiches officielles citées en sources."
          />
          <p>
            Le seuil de 2027 se compare aux revenus d'activité et de remplacement, sans la pension. Ces calculs sont simplifiés. Avant de vous engager, demandez à votre caisse quels revenus elle prendra en compte et combien vous toucherez, prélèvements déduits.
          </p>

          <h2 id="choix">Laquelle choisir ?</h2>
          <Reponse>
            La retraite progressive, si vous voulez lever le pied dès {RP.ageRetraiteProgressive} ans et que votre employeur l'accepte : vous continuez à cotiser. Le cumul, si vous avez déjà votre taux plein et voulez un revenu en plus. Avant {RP.ageCumulLibre} ans, calculez d'abord la réduction, car elle peut rendre le cumul peu intéressant.
          </Reponse>
          <p>
            Vérifiez d'abord votre âge de départ (<LienSal slug="carriere-longue-age-depart-salaries" />) et les dernières règles (<LienSal slug="actualites-reformes-retraite-salaries" />). Pour savoir quoi faire et quand, voir <LienSal slug="calendrier-preparation-retraite-salarie" />, puis, à moins de cinq ans du départ, <LienSal slug="salarie-proche-retraite-que-faire" />. Votre épargne (PER, assurance-vie) peut aussi compenser une baisse de salaire, avec ses frais, son impôt de sortie et un risque de perte en capital.
          </p>

          <ARetenir
            points={[
              `Retraite progressive : à partir de ${RP.ageRetraiteProgressive} ans, ${RP.trimestresRetraiteProgressive} trimestres, activité à ${RP.quotiteMin} à ${RP.quotiteMax} % d'un temps complet (pensions depuis le 1er septembre 2025).`,
              "Cumul emploi-retraite : les règles dépendent de la date d'effet de la pension, avant ou à partir du 1er janvier 2027.",
              "L'employeur doit répondre par écrit et de façon motivée à une demande de retraite progressive ; le silence vaut accord.",
              "Pour lever le pied avant le départ, regardez d'abord la retraite progressive ; avant de cumuler, faites calculer la réduction par votre caisse.",
            ]}
          />
          <EncadreConformiteSal />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Service-public.gouv.fr — Retraite progressive du salarié (F12842)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F12842" },
              { label: "Service-public.gouv.fr — Cumul emploi-retraite du salarié (F13243)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F13243" },
              { label: "Service-public.gouv.fr — Âge légal de départ (F14043)", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F14043" },
              { label: "L'Assurance retraite — Retraite progressive et cumul emploi-retraite", url: "https://www.lassuranceretraite.fr" },
              { label: "Légifrance — Code du travail, art. L. 3123-4-1", url: "https://www.legifrance.gouv.fr" },
            ]}
            consultees="décembre 2026"
          />
          <LiensSal
            slugs={[
              "carriere-longue-age-depart-salaries",
              "salarie-proche-retraite-que-faire",
              "regime-general-agirc-arrco-salaries",
              "pension-moyenne-taux-remplacement-salaries",
              "actualites-reformes-retraite-salaries",
              "calendrier-preparation-retraite-salarie",
            ]}
            autres={[
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/guide/cumul-emploi-retraite-comment-ca-marche", "Cumul emploi-retraite : comment ça marche"],
              ["/guide/retraite-progressive-ou-cumul-emploi-retraite", "Retraite progressive ou cumul emploi-retraite"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer votre retraite de salarié." />
    </>
  );
}
