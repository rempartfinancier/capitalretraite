import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { VIDEOS, VideoRempart } from "./VideoRempart.jsx";
import { render } from "../entry-server.jsx";

const PAGES = {
  "/guide/2-euros-de-retraite-pour-1-euro-cotise": 2,
  "/guide/8-pour-cent-par-an-en-bourse-realiste": 1,
  "/guide/assurance-vie-commune-entre-epoux": 1,
  "/guide/bitcoin-et-retraite": 1,
  "/guide/per-entreprise-ou-per-individuel": 2,
  "/guide/krach-avant-la-retraite-que-faire": 1,
  "/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque": 1,
  "/strategies/per": 1,
};

describe("VideoRempart", () => {
  it("n'appelle pas YouTube avant le clic", () => {
    for (const video of Object.values(VIDEOS)) {
      const html = renderToStaticMarkup(<VideoRempart video={video} />);
      expect(html).toContain('<button type="button"');
      expect(html).not.toMatch(/<iframe|<img|youtube-nocookie|ytimg/);
      expect(html).toContain(video.id);
    }
  });

  it.each(Object.entries(PAGES))("%s contient ses vidéos", (url, nombre) => {
    const out = render(url);
    const html = typeof out === "string" ? out : out.html;
    expect(html.match(/Lire la vidéo/g)).toHaveLength(nombre);
    expect(html).not.toMatch(/<iframe/);
  });
});
