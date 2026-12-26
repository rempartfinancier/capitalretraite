import { useState } from "react";

// Vidéos de la chaîne YouTube « Le Rempart Financier ». Titres vérifiés par oEmbed et format
// (vertical ou horizontal) par la redirection de /shorts/, le 26 décembre 2026.
// Dates de mise en ligne : transmises par le propriétaire, non relues sur YouTube.
export const VIDEOS = {
  calcul43ans: { id: "Smg3_0z21cA", titre: "Retraités : sont-ils vraiment gagnants ? Mon calcul sur 43 ans", horizontal: true },
  deuxPourUn: { id: "EAJUwX9AXCA", titre: "Retraite : 2 € reçus pour 1 € cotisé, ça vaut quoi ?" },
  huitPourCent: { id: "0oIS6Vo6M8Y", titre: "8 % par an en bourse : une utopie ?" },
  avCommune: { id: "g3Kg2l8fEH0", titre: "Pas d'assurance-vie commune sans avoir vu ça" },
  percoAbondement: { id: "9mBzp5K63EQ", titre: "Abonder son PERCO : il ne faut pas rater ça" },
  percoPieges: { id: "Yeg_5BDO9zs", titre: "PERCO : 2 pièges avant de verser vous-même" },
  bitcoin: { id: "JIqK9dw41Pc", titre: "Le Bitcoin protège-t-il vraiment votre patrimoine ?" },
  krach: { id: "-fVBwUzp-ZQ", titre: "-40 % en Bourse : retraite fichue ?" },
  perEnveloppe: { id: "Rco9oIFZao8", titre: "Le PER n'est pas un placement retraite" },
  prudents: { id: "IjAd8wYBKMc", titre: "L'erreur des épargnants prudents" },
};

const cadre = { margin: "1.75rem auto", textAlign: "center" };
const media = { display: "block", width: "100%", border: 0, borderRadius: "var(--radius)", background: "var(--marine)" };
const bouton = { ...media, color: "var(--blanc)", font: "inherit", padding: "1.75rem 1.25rem", cursor: "pointer" };

// Aucun appel à YouTube avant le clic : ni iframe, ni miniature distante.
// `video` = une entrée de VIDEOS ; vertical (9:16) par défaut, `horizontal: true` pour du 16:9.
export function VideoRempart({ video }) {
  const [lue, setLue] = useState(false);
  const { id, titre, horizontal } = video;
  return (
    <figure style={{ ...cadre, maxWidth: horizontal ? 640 : 340 }}>
      {lue ? (
        <iframe
          ref={(el) => el?.focus()}
          style={{ ...media, aspectRatio: horizontal ? "16 / 9" : "9 / 16" }}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1`}
          title={`Vidéo : ${titre}`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      ) : (
        <button type="button" style={bouton} onClick={() => setLue(true)}>
          <span aria-hidden="true" style={{ display: "block", fontSize: "2rem", lineHeight: 1.2 }}>▶</span>
          <span style={{ display: "block", fontWeight: 600 }}>Lire la vidéo</span>
          <span style={{ display: "block", marginTop: "0.4rem" }}>{titre}</span>
        </button>
      )}
      <figcaption style={{ fontSize: "0.85rem", marginTop: "0.5rem", color: "var(--gris-texte)" }}>
        La lecture charge le lecteur YouTube.{" "}
        <a
          href={`https://www.youtube.com/${horizontal ? "watch?v=" : "shorts/"}${id}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Voir sur YouTube : ${titre}`}
        >
          Voir sur YouTube
        </a>
      </figcaption>
    </figure>
  );
}
