import { Link } from "react-router-dom";
import { CtaBanner, RiskNotice } from "../components/Layout.jsx";

export default function NotreHistoire() {
  return (
    <>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Qui sommes-nous</span>
          <h1>Notre histoire : des professions libérales à tous les actifs</h1>
          <p className="sub">
            Un cabinet de gestion de patrimoine né en 2021, d'abord au contact des professions
            libérales, qui ont été les premières à nous montrer à quel point la retraite se prépare
            tôt. Aujourd'hui, la question concerne tout le monde.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container prose">
          <h2>Un cabinet de gestion de patrimoine depuis 2021</h2>
          <p>
            Notre activité de conseil en gestion de patrimoine a débuté en 2021. Le site que vous
            lisez est édité par EXP Capital, cabinet de conseil en gestion de patrimoine
            immatriculé à l'ORIAS sous le n° 25005915 en qualité de conseiller en investissements
            financiers (CIF), une profession réglementée dont le registre est consultable sur{" "}
            <a href="https://www.orias.fr" target="_blank" rel="noopener noreferrer">
              orias.fr
            </a>
            . Notre métier tient en une phrase : aider chaque client à organiser son patrimoine
            pour qu'il serve ses projets, dont le plus structurant, celui de bien vivre sa retraite.
          </p>

          <h2>Pourquoi les professions libérales en premier</h2>
          <p>
            Dès les premiers dossiers, un constat s'est imposé : parmi nos clients, ce sont les
            professions libérales qui avaient le plus besoin de préparer leur retraite. Cela
            n'a rien d'un hasard. Un médecin, un avocat, un architecte, un expert-comptable ou un
            kinésithérapeute cotise à une caisse autonome, dont la pension est calculée selon des
            règles qui lui sont propres. Il est souvent entré tard dans la vie active, après de
            longues études. Ses revenus sont élevés en fin de carrière mais fluctuent selon les
            années. Et le cabinet ou la patientèle, qui font l'essentiel de son patrimoine
            professionnel, se transforment en capital seulement au moment de la cession.
          </p>
          <p>
            Pour ces clients, l'écart entre le dernier revenu d'activité et la première pension est
            un sujet très concret, parfois sensible. Nous avons donc construit pour eux une
            méthode : relever les faits (carrière, caisse, droits acquis), chiffrer un objectif avec
            des hypothèses prudentes, comparer plusieurs solutions, puis suivre dans le temps.
            Cette méthode est restée le socle de tout ce que nous faisons.
          </p>
          <p>
            Cet héritage se retrouve dans l'espace{" "}
            <Link to="/professions-liberales">professions libérales</Link> du site : des guides
            par métier, des fiches sur les caisses, le PER Madelin, la cession du cabinet et un
            simulateur.
          </p>

          <h2>Aujourd'hui, la préparation de la retraite concerne tout le monde</h2>
          <p>
            Ce qui était vrai des professions libérales l'est devenu pour presque tous les actifs.
            Le rapport entre le nombre de cotisants et de retraités se dégrade, la durée de vie
            s'allonge, les règles évoluent d'une réforme à l'autre, et la pension d'un salarié du
            privé ne remplace qu'une partie de son dernier revenu. Là où les libéraux avaient
            anticipé le sujet par nécessité, beaucoup d'actifs le découvrent à l'approche de la
            cinquantaine, en regardant leur relevé de carrière.
          </p>
          <p>Nous avons donc élargi notre accompagnement, par étapes :</p>
          <ul>
            <li>
              <strong>les professions libérales</strong>, notre cœur de métier historique ;
            </li>
            <li>
              <strong>les indépendants</strong> : artisans, commerçants, micro-entrepreneurs,
              gérants majoritaires, conjoints collaborateurs, avec leur régime et leurs leviers
              propres (<Link to="/independants">espace indépendants</Link>) ;
            </li>
            <li>
              <strong>les salariés</strong> : cadres et non-cadres, carrières hachées, salariés
              proches de la retraite, PER individuel et collectif, article 83, épargne salariale
              (<Link to="/salaries">espace salariés</Link>).
            </li>
          </ul>

          <h2>Ce qui n'a pas changé</h2>
          <ul>
            <li>
              <strong>Partir des faits.</strong> Un relevé de carrière vérifié vaut mieux qu'une
              moyenne nationale.
            </li>
            <li>
              <strong>Des hypothèses affichées.</strong> Chaque chiffre est daté, chaque simulation
              montre ses hypothèses, et aucun rendement n'est promis.
            </li>
            <li>
              <strong>Des solutions comparées, y compris ne rien changer.</strong> La capitalisation
              complète la retraite par répartition, elle ne la remplace pas.
            </li>
            <li>
              <strong>Une rémunération expliquée.</strong> Le détail est sur la page{" "}
              <Link to="/comment-nous-travaillons">comment nous travaillons</Link>, avec les
              conflits d'intérêts possibles.
            </li>
          </ul>

          <h2>Par où commencer</h2>
          <p>
            Si vous voulez situer votre retraite, le{" "}
            <Link to="/simulateur-retraite">simulateur</Link> donne un premier ordre de grandeur,
            et le <Link to="/bilan-retraite">bilan retraite</Link> permet d'en parler avec nous.
            Pour comprendre les mécanismes avant toute décision, le hub{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link> rassemble
            l'ensemble de la démarche.
          </p>
        </div>
      </section>

      <RiskNotice />
      <CtaBanner title="Parlons de votre retraite, quel que soit votre statut" />
    </>
  );
}
