// Typographie française : empêche « ? », « : », « € », « % » de passer seuls à la ligne.
// Appliqué au texte affiché au moment de la construction ; les sources restent lisibles.
const NB = "\u00a0";
const TEXTE = /[a-zà-ÿ]/i;
export const insecables = (t) =>
  t.replace(/([^\s]) ([?!:;»€%])(?=$|[\s.,)…»<])/g, `$1${NB}$2`).replace(/« (?=\S)/g, `«${NB}`);

export default function babelEspaces() {
  return {
    name: "espaces-insecables",
    visitor: {
      JSXText({ node }) {
        const v = insecables(node.value);
        if (v !== node.value) {
          node.value = v;
          node.extra = { raw: v, rawValue: v };
        }
      },
      StringLiteral(path) {
        const { node, parent } = path;
        // Phrases seulement : ni imports, ni attributs, ni valeurs comparées.
        if (parent.type === "ImportDeclaration" || parent.type === "JSXAttribute" || parent.type === "BinaryExpression") return;
        if (!TEXTE.test(node.value) || !/[ ]/.test(node.value) || node.value.length < 12) return;
        const v = insecables(node.value);
        if (v !== node.value) {
          node.value = v;
          node.extra = undefined;
        }
      },
    },
  };
}
