import { Link } from "react-router-dom";
import { AuthorBox, CtaBanner, RiskNotice } from "../../components/Layout.jsx";
import { Definition, EnBref, FaqSection, Reponse, Sommaire, Sources, Tableau } from "../../components/Contenu.jsx";
import { EncadreConformiteInd, EnTeteInd, LiensInd, LienInd } from "../../components/Ind.jsx";
import { euros, pct, PER_PLAFOND } from "../../components/hypotheses.js";
import { IND_S02, IND_S06 as C } from "../../components/hypotheses-ind.js";
import meta from "./GuideConjointCollaborateur.meta.js";


export default function GuideConjointCollaborateur() {
  const pass = PER_PLAFOND.pass2026;
  const forfait = Math.round(pass / C.fractionPassForfait);
  const cotisationBase = Math.round((forfait * C.tauxBaseIllustration) / 100);
  const seuilQuatreTrimestres = IND_S02.cotisationTrimestres[3][1];

  return (
    <>
      <EnTeteInd
        h1={meta.h1}
        sub="Le statut de conjoint collaborateur est limité à cinq ans, et beaucoup prennent fin au plus tard le 31 décembre 2026. Ce qu'il apporte pour la retraite, et ce qui peut le remplacer."
      />
      <section className="section">
        <div className="container prose">
          <EnBref>
            Le statut de conjoint collaborateur dure au maximum {C.dureeMaxStatutAns} ans. Si vous l'aviez avant 2022, l'Urssaf fixe son terme au plus tard au 31 décembre {C.finTransitionAnnee}. Il faut ensuite devenir salarié ou associé (Code de commerce, art. L121-4). Tant qu'il dure, ce statut vous fait cotiser à votre nom, sur une assiette que vous choisissez, et vous donne votre propre retraite. Validez le changement avec l'expert-comptable, car il est juridique autant que financier.
          </EnBref>
          <Sommaire
            items={[
              ["statut", "Travailler avec son conjoint, sans salaire ni parts"],
              ["conditions", "Qui a droit à ce statut"],
              ["duree", "Cinq ans au maximum, et l'échéance de fin 2026"],
              ["cotisations", "Choisir son assiette de cotisation"],
              ["droits", "Une retraite à son nom"],
              ["rachat", "Le rachat de trimestres"],
              ["comparaison", "Après cinq ans : salarié ou associé ?"],
              ["deces", "Si le chef d'entreprise décède"],
              ["epargne", "Épargner à son nom"],
              ["faq", "Questions fréquentes"],
              ["sources", "Sources"],
            ]}
          />

          <Definition terme="Conjoint collaborateur">
            conjoint, partenaire de PACS ou concubin d'un chef d'entreprise artisanale, commerciale ou libérale, qui y exerce régulièrement une activité professionnelle sans être rémunéré ni associé, et dont le statut est déclaré et mentionné au registre du commerce.
          </Definition>

          <h2 id="statut">Travailler avec son conjoint, sans salaire ni parts</h2>
          <Reponse>
            Vous tenez la boutique, la comptabilité ou le planning de l'entreprise de votre conjoint, régulièrement, sans être payé ni associé : c'est la situation du conjoint collaborateur. L'article L121-4 du Code de commerce prévoit deux autres statuts, conjoint salarié et conjoint associé. Vos droits sociaux découlent de celui qui est déclaré.
          </Reponse>
          <p>
            C'est au chef d'entreprise de déclarer l'activité de son conjoint et le statut choisi. S'il oublie l'un ou l'autre, le conjoint est réputé salarié. Seul le conjoint collaborateur est mentionné au registre du commerce (Code de commerce, art. L121-4, IV). Le régime de retraite auquel il cotise est celui du chef d'entreprise indépendant, présenté dans <LienInd slug="regime-ssi-base-complementaire-independants" />.
          </p>

          <h2 id="conditions">Qui a droit à ce statut</h2>
          <Reponse>
            Le mari, la femme, le partenaire de PACS ou le concubin d'un chef d'entreprise artisanale, commerciale ou libérale, s'il y travaille régulièrement sans être rémunéré (concubins : à confirmer auprès de l'Urssaf). En société, il faut que le chef d'entreprise soit gérant associé unique ou majoritaire d'une SARL ou d'une SELARL (Code de commerce, art. L121-4).
          </Reponse>
          <p>
            Si votre conjoint est gérant minoritaire ou dirige une SAS, ce statut vous est donc fermé : il reste le salariat ou l'association. Celui d'un micro-entrepreneur a ses propres règles, décrites par Service-public (fiche F33429). La déclaration se fait auprès du centre de formalités des entreprises ; sans elle, vous n'acquérez aucun droit à votre nom. Demandez à l'expert-comptable de vérifier qu'elle a été faite. Pour la retraite du chef d'entreprise lui-même, voir <LienInd slug="commercants-retraite-ssi" /> ou <LienInd slug="artisans-retraite-ssi" />.
          </p>

          <h2 id="duree">Cinq ans au maximum, et l'échéance de fin 2026</h2>
          <Reponse>
            Personne ne peut rester conjoint collaborateur plus de cinq ans, toutes périodes et toutes entreprises confondues (Code de commerce, art. L121-4, IV bis). Si vous continuez à travailler dans l'entreprise au-delà, vous devez opter pour le statut de conjoint salarié ou de conjoint associé. Sans choix de votre part, vous êtes réputé salarié.
          </Reponse>
          <Tableau
            colonnes={["Situation", "Durée de conservation du statut"]}
            lignes={[
              ["Statut acquis à partir du 1er janvier 2022", `${C.dureeMaxStatutAns} ans au maximum à compter du début du statut`],
              ["Statut acquis avant le 1er janvier 2022", `Au plus tard jusqu'au 31 décembre ${C.finTransitionAnnee}`],
              [`Né en ${C.exceptionGeneration} ou avant, statut acquis avant le 1er janvier 2022`, `Jusqu'à ${C.exceptionAge} ans au maximum`],
            ]}
            legende="Sources : Code de commerce, art. L121-4 (Légifrance) ; Urssaf, « Réforme du statut de conjoint collaborateur ». Consultées en décembre 2026."
          />
          <p>
            Si votre statut a été déclaré avant 2022, le 31 décembre {C.finTransitionAnnee} est votre date limite, sauf si vous êtes né en 1964 ou avant. Devenir salarié ou associé modifie votre rémunération, vos cotisations, vos droits et les charges de l'entreprise. Prenez rendez-vous avec l'expert-comptable sans attendre l'échéance, pour comparer les deux options avec les chiffres de votre foyer.
          </p>

          <h2 id="cotisations">Choisir son assiette de cotisation</h2>
          <Reponse>
            Vous cotisez à votre nom pour la retraite de base, la complémentaire et l'invalidité-décès, mais pas pour la maladie-maternité. Si l'entreprise est artisanale ou commerciale, vous choisissez votre assiette parmi cinq options (Urssaf). Sans choix de votre part, elle est forfaitaire et égale à un tiers du plafond de la Sécurité sociale.
          </Reponse>
          <Tableau
            colonnes={["Option d'assiette", "Principe"]}
            lignes={[
              ["Forfaitaire (par défaut)", `Un tiers du plafond de la Sécurité sociale, soit ${euros(forfait)} pour un PASS de ${euros(pass)} (2026)`],
              ["Revenu du chef d'entreprise, sans partage", "Un tiers ou la moitié du revenu du chef d'entreprise"],
              ["Revenu du chef d'entreprise, avec partage", "Un tiers ou la moitié du revenu, retranchés de celui du chef d'entreprise, qui cotise sur le reste"],
            ]}
            legende="Source : Urssaf, page « Conjoint collaborateur » (cinq options pour les artisans et commerçants ; assiette forfaitaire à défaut de choix). Consultée en décembre 2026."
          />
          <p>
            Plus l'assiette est élevée, plus vous cotisez et plus vous acquérez de droits. Avec partage du revenu, ce que vous gagnez en droits, votre conjoint le perd en proportion : regardez le total des deux retraites. Les cotisations se déduisent du revenu imposable du foyer, sauf en micro-entreprise (Urssaf).
            </p>
            <p>
              Les taux changent chaque année et la réforme de l'assiette sociale, applicable depuis avril 2026, peut modifier le calcul : prenez le barème de l'année sur urssaf.fr. Demandez aussi à l'Urssaf jusqu'à quelle date vous pouvez modifier votre option, car les sources secondaires se contredisent sur ce point.
          </p>

          <h2 id="droits">Une retraite à son nom</h2>
          <Reponse>
            C'est l'intérêt principal du statut. Vos cotisations vous ouvrent une retraite de base et une complémentaire à votre nom, calculées comme celles d'un indépendant. Le nombre de trimestres dépend de la cotisation versée, donc de l'assiette choisie. Un conjoint qui travaille sans être déclaré ne cotise pas et n'acquiert aucun droit personnel.
          </Reponse>
          <p>
            Prenons l'assiette forfaitaire de {euros(forfait)} en 2026. Au taux de {pct(C.tauxBaseIllustration)}, celui d'un artisan ou d'un commerçant, que nous appliquons ici par hypothèse, la cotisation de retraite de base serait d'environ {euros(cotisationBase)}. Or {euros(seuilQuatreTrimestres)} de cotisation suffisent à un indépendant pour valider quatre trimestres en 2026 (circulaire Cnav 2025-33). Le forfait par défaut dépasserait donc ce niveau. Le décompte qui fait foi est celui de l'Assurance retraite, sur votre relevé de carrière.
          </p>
          <p>
            Valider ses trimestres ne dit pas combien on touchera : la pension dépend aussi du revenu annuel moyen retenu et de l'âge de départ. Voir <LienInd slug="pension-moyenne-taux-remplacement-independants" /> et le guide <Link to="/guide/estimer-sa-pension-retraite-taux-de-remplacement">estimer sa pension</Link>.
          </p>

          <h2 id="rachat">Le rachat de trimestres</h2>
          <Reponse>
            Le rachat dit « Madelin » vous est fermé : l'Assurance retraite précise sur sa page que les conjoints collaborateurs n'en bénéficient pas. Vous pouvez en revanche regarder les autres rachats, par exemple celui des années d'études. Ils ont leurs propres règles et un coût élevé ; l'Assurance retraite vous dira lesquels vous sont ouverts.
          </Reponse>
          <p>
            Un rachat propre aux conjoints collaborateurs a existé par le passé. Nous n'avons pas pu confirmer qu'il soit encore ouvert : posez la question à l'Assurance retraite. Avant de payer, comparez le prix avec le gain de pension, qui varie selon l'âge, la durée d'assurance déjà acquise et le taux de pension. Le mécanisme est détaillé dans <LienInd slug="rachat-trimestres-independants" />.
          </p>

          <h2 id="comparaison">Après cinq ans : salarié ou associé ?</h2>
          <Reponse>
            Le conjoint salarié a un contrat de travail et un salaire ; il dépend du régime général. Le conjoint associé détient des parts de la société, et son régime de retraite varie selon qu'il est gérant ou non. Le conjoint collaborateur, lui, n'a ni salaire ni parts et cotise sur l'assiette qu'il a choisie.
          </Reponse>
          <Tableau
            colonnes={["Statut", "Rémunération", "Retraite"]}
            lignes={[
              ["Conjoint collaborateur", "Aucune", "Cotisations sur une assiette choisie, droits propres"],
              ["Conjoint salarié", "Salaire prévu au contrat de travail", "Régime général : droits selon le salaire soumis à cotisations"],
              ["Conjoint associé", "Selon les statuts de la société", "Régime selon la situation de l'associé (gérant, non gérant)"],
            ]}
            legende="Source : Code de commerce, art. L121-4 (statuts) ; régimes précisés par l'Urssaf et l'Assurance retraite. Consultées en décembre 2026."
          />
          <p>
            Le salariat donne des droits calculés sur le salaire, que l'entreprise doit pouvoir payer avec les cotisations. L'association fait entrer le conjoint au capital, avec des conséquences juridiques et fiscales. Un expert-comptable ou un avocat, ainsi que l'Urssaf, peuvent chiffrer les deux. Pour l'effet du statut du chef d'entreprise sur sa propre retraite, voir <LienInd slug="comparatif-statuts-retraite-independants" />.
          </p>

          <h2 id="deces">Si le chef d'entreprise décède</h2>
          <Reponse>
            Avoir été conjoint collaborateur ne donne aucune protection supplémentaire. La pension de réversion dépend du régime du défunt, de l'âge et des ressources du survivant, quel que soit le statut professionnel de ce dernier. Pour un capital décès ou une rente au-delà du minimum, il faut une prévoyance, à souscrire séparément.
          </Reponse>
          <p>
            Le mariage compte ici plus que le statut dans l'entreprise. Les conditions de la réversion, la prévoyance et le rôle du contrat de mariage ou du PACS sont dans <LienInd slug="protection-conjoint-independant" />.
          </p>

          <h2 id="epargne">Épargner à son nom</h2>
          <Reponse>
            Comme vos droits portent souvent sur une assiette modeste, une épargne à votre nom a du sens. Un PER peut réduire l'impôt du foyer, mais il bloque l'argent et la sortie est imposée. Une assurance-vie reste disponible ; ses unités de compte peuvent perdre de la valeur. L'immobilier rapporte des loyers, moins les frais et l'impôt.
          </Reponse>
          <p>
            Chaque membre du foyer a son propre plafond de déduction pour le PER. Des conjoints soumis à une imposition commune peuvent mettre leurs plafonds en commun (article 163 quatervicies du CGI) ; les conditions exactes se vérifient sur l'avis d'impôt ou auprès de l'administration fiscale. Voir <LienInd slug="per-madelin-tns-independants" /> et notre guide <Link to="/guide/per-vs-assurance-vie-retraite">PER ou assurance-vie</Link>.
          </p>

          <EncadreConformiteInd />
          <FaqSection items={meta.faq} />
          <Sources
            sources={[
              { label: "Légifrance — Code de commerce, article L121-4 (conjoint du chef d'entreprise)", url: "https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000044056252" },
              { label: "Urssaf — Réforme du statut de conjoint collaborateur", url: "https://www.urssaf.fr/accueil/actualites/reforme-conjoint-collaborateur.html" },
              { label: "Urssaf — Travailler avec votre conjoint", url: "https://www.urssaf.fr/accueil/independant/gerer-developper-activite/travailler-avec-conjoint.html" },
              { label: "Assurance retraite — Racheter des trimestres", url: "https://www.lassuranceretraite.fr/portail-info/home/actif/ma-carriere/rachat-trimestres-retraite.html" },
              { label: "Service-public — fiche F33429, conjoint-collaborateur du micro-entrepreneur", url: "https://entreprendre.service-public.gouv.fr/vosdroits/F33429" },
              { label: "Assurance retraite — circulaire Cnav 2025-33 (validation des trimestres)", url: "https://legislation.lassuranceretraite.fr/Pdf/circulaire_cnav_2025_33_23122025.pdf" },
            ]}
            consultees="décembre 2026"
          />
          <LiensInd
            slugs={[
              "protection-conjoint-independant",
              "regime-ssi-base-complementaire-independants",
              "rachat-trimestres-independants",
              "pension-moyenne-taux-remplacement-independants",
              "commercants-retraite-ssi",
              "artisans-retraite-ssi",
            ]}
            autres={[
              ["/independants", "Retraite des indépendants"],
              ["/simulateur-retraite", "Simulateur retraite"],
              ["/bilan-retraite", "Bilan retraite"],
              ["/guide/estimer-sa-pension-retraite-taux-de-remplacement", "Estimer sa pension"],
            ]}
          />
          <RiskNotice />
          <AuthorBox />
        </div>
      </section>
      <CtaBanner title="Un échange de 15 minutes pour situer la retraite du conjoint d'un indépendant." />
    </>
  );
}
