import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import App from "./App.jsx";

export { routesMeta, SITE_URL } from "./routes.jsx";
export { plPublies } from "./lib/pl-registry.js";
export { indPublies } from "./lib/ind-registry.js";
export { salPublies } from "./lib/sal-registry.js";

export function render(url) {
  return renderToString(
    <StaticRouter location={url}>
      <App />
    </StaticRouter>
  );
}
