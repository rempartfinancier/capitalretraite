// Découpe le JavaScript du navigateur : un fichier par page au lieu d'un seul pour tout le site.
// Ne s'applique qu'à la compilation cliente. Le prérendu (SSR) et les tests gardent les
// imports directs, donc le HTML généré est le même. Aucune page à déclarer : tout
// `import X from "./pages/X.jsx"` de App.jsx et tout glob de composants des registres est concerné.
const IMPORT_PAGE = /^import (\w+) from "(\.\/pages\/[^"]+\.jsx)";$/gm;
const GLOB_PAGES = /compMods: (import\.meta\.glob\(\[[^\]]*\]), \{ eager: true \}\)/;

export function pagesParesseuses() {
  return {
    name: "pages-paresseuses",
    apply: (_config, env) => env.command === "build" && !env.isSsrBuild,
    enforce: "pre",
    transform(code, id) {
      if (id.endsWith("/src/App.jsx")) {
        const corps = code.replace(IMPORT_PAGE, 'const $1 = lazy(() => import("$2"));');
        return { code: `import { lazy } from "react";\n${corps}`, map: null };
      }
      if (/\/src\/lib\/\w+-registry\.js$/.test(id) && code.includes("compMods: import.meta.glob")) {
        if (!GLOB_PAGES.test(code)) this.error(`Registre non reconnu : ${id}`);
        const corps = code.replace(
          GLOB_PAGES,
          "compMods: Object.fromEntries(Object.entries($1)).map(([c, f]) => [c, { default: lazy(f) }]))",
        );
        return { code: `import { lazy } from "react";\n${corps}`, map: null };
      }
      return null;
    },
  };
}
