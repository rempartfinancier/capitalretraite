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
            Le cabinet est né en 2021 et a commencé avec des professions libérales. Nous travaillons
            aujourd'hui aussi avec des indépendants et des salariés.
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
            . Nous aidons nos clients à organiser leur patrimoine, et d'abord à préparer leur retraite.
          </p>

          <h2>Pourquoi les professions libérales en premier</h2>
          <p>
            Parmi nos premiers clients, ce sont les professions libérales qui avaient le plus besoin
            de préparer leur retraite. Un médecin, un avocat ou un architecte cotise à une caisse
            autonome, qui calcule la pension selon ses propres règles. Il a souvent commencé à
            travailler tard, après de longues études. Ses revenus sont élevés en fin de carrière,
            mais varient d'une année à l'autre. Quant au cabinet ou à la patientèle, il faut les
            vendre pour en tirer un capital.
          </p>
          <p>
            L'écart entre le dernier revenu et la première pension peut donc être important. Nous
            avons pris l'habitude de procéder dans cet ordre : relever la carrière, la caisse et les
            droits acquis, chiffrer un objectif avec des hypothèses prudentes, comparer plusieurs
            solutions, puis suivre les choses dans le temps. Nous travaillons toujours ainsi.
          </p>
          <p>
            L'espace <Link to="/professions-liberales">professions libérales</Link> du site réunit
            des guides par métier, des fiches sur les caisses, le PER et le Madelin, la cession du
            cabinet, ainsi qu'un simulateur.
          </p>

          <h2>Puis les indépendants et les salariés</h2>
          <p>
            Les libéraux ne sont plus les seuls concernés. Il y a de moins en moins de cotisants par
            retraité, on vit plus longtemps, les règles changent d'une réforme à l'autre, et la
            pension d'un salarié du privé ne remplace qu'une partie de son dernier revenu. Beaucoup
            s'en aperçoivent vers cinquante ans, en ouvrant leur relevé de carrière.
          </p>
          <p>Nous nous adressons désormais à trois publics :</p>
          <ul>
            <li>
              <strong>les professions libérales</strong>, par qui nous avons commencé ;
            </li>
            <li>
              <strong>les indépendants</strong> : artisans, commerçants, micro-entrepreneurs,
              gérants majoritaires, conjoints collaborateurs (
              <Link to="/independants">espace indépendants</Link>) ;
            </li>
            <li>
              <strong>les salariés</strong> : cadres et non-cadres, carrières hachées, salariés
              proches de la retraite, PER individuel et collectif, article 83, épargne salariale
              (<Link to="/salaries">espace salariés</Link>).
            </li>
          </ul>

          <h2>Notre façon de travailler</h2>
          <ul>
            <li>
              <strong>Nous partons de votre relevé de carrière.</strong> Une fois vérifié, il en dit
              plus qu'une moyenne nationale.
            </li>
            <li>
              <strong>Nous montrons nos hypothèses.</strong> Les chiffres sont datés, les simulations
              détaillées, et nous ne promettons aucun rendement.
            </li>
            <li>
              <strong>Nous comparons plusieurs solutions, y compris ne rien changer.</strong> La
              capitalisation vient en complément de la retraite par répartition.
            </li>
            <li>
              <strong>Une rémunération expliquée.</strong> Le détail est sur la page{" "}
              <Link to="/comment-nous-travaillons">comment nous travaillons</Link>, avec les
              conflits d'intérêts possibles.
            </li>
          </ul>

          <h2>Par où commencer</h2>
          <p>
            Le <Link to="/simulateur-retraite">simulateur</Link> vous donnera un premier ordre de
            grandeur. Pour en parler avec nous, prenez rendez-vous pour un{" "}
            <Link to="/bilan-retraite">bilan retraite</Link>. Et si vous préférez d'abord comprendre,
            tous nos guides sont classés sur la page{" "}
            <Link to="/retraite-par-capitalisation">retraite par capitalisation</Link>.
          </p>
        </div>
      </section>

      <RiskNotice />
      <CtaBanner title="Parlons de votre retraite, quel que soit votre statut" />
    </>
  );
}
