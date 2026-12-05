// Maillage : les pages d'entrée du site renvoient vers l'espace « Professions libérales ».
import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "../App.jsx";

const rendre = (path) =>
  renderToString(
    <StaticRouter location={path}>
      <App />
    </StaticRouter>
  );

describe.each(["/", "/retraite-par-capitalisation", "/proteger-son-epargne", "/guides"])(
  "page %s",
  (path) => {
    it("contient un lien vers /professions-liberales", () => {
      expect(rendre(path)).toMatch(/href="\/professions-liberales"/);
    });
  }
);
