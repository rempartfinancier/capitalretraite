/**
 * Photos des images de partage (public/og/). Toutes viennent de Wikimedia Commons, en CC0,
 * domaine public ou CC BY (créditée et signalée « recadrée »). Fichiers : scripts/og/photos/<id>.jpg.
 * `position` = cadrage (object-position).
 */
const C = "https://commons.wikimedia.org/wiki/File:";
const p = (titre, auteur, licence, fichier, position = "50% 50%") => ({
  titre,
  auteur,
  licence,
  source: C + fichier,
  position,
});

export const PHOTOS = {
  artisan: p("Artisan au travail", "Igor Ovsyannykov", "CC0", "Craft_Workshop_(Unsplash).jpg"),
  assemblee: p("Façade de l'Assemblée nationale, Paris", "Jebulon", "CC0", "Façade_Assemblée_Nationale.jpg", "50% 45%"),
  autres: p("Boulevard Haussmann, Paris", "Gerda Arendt", "CC0", "Boulevard_Haussmann_opposite_Mus%C3%A9e_Jacquemart-Andr%C3%A9.jpg"),
  "av-luxembourg": p("Pont Adolphe, Luxembourg-Ville", "Pierre Blaché", "CC0", "Adolphe_Bridge,_Luxembourg_City_(54540881995).jpg"),
  avion: p("Aile d'avion au-dessus des nuages", "Fuzz", "CC0", "Kieran.jpg", "50% 92%"),
  "bureau-cafe": p("Bureau avec carnet et café", "Cathryn Lavery", "CC0", "Coffee_at_work_(Unsplash).jpg"),
  cession: p("Poignée de main lors d'un accord", "rawpixel.com", "CC0", "Business_agreement_handshake_at_coffee_shop.jpg", "50% 12%"),
  cle: p("Clé posée sur une souche", "Hans", "CC0", "Key-182922.jpg"),
  defaut: p("Du Louvre à La Défense, Paris", "Alexander Baxevanis", "CC BY 2.0", "From_Louvre_to_La_D%C3%A9fense,_Paris_2012.jpg", "50% 62%"),
  "extra-immeuble": p("Immeuble haussmannien, rue La Fayette", "Artcontr", "CC0", "Paris_75009_Rue_La_Fayette_no_20.jpg", "50% 40%"),
  "extra-retraite": p("Couple de seniors main dans la main", "pasja1000", "CC0", "Senior-3336451_1920.jpg", "50% 8%"),
  "fonds-euros": p("Pièces et billets en euros", "Avij", "Domaine public", "Euro_coins_and_banknotes.jpg"),
  foret: p("Sentier en forêt", "Seaq68", "CC0", "Forest_Away_Path.jpg", "50% 60%"),
  "lac-constance": p("Coucher de soleil sur le lac de Constance", "blickpixel", "CC0", "Sunset_at_lake_Constance.jpg", "50% 68%"),
  lecteur: p("Homme âgé lisant le journal", "Jeff Sheldon", "CC0", "Old_man_reading_newspaper_with_tea_(Unsplash).jpg", "50% 35%"),
  "luxembourg-grund": p("Quartier du Grund, Luxembourg", "August Dominus", "CC0", "Luxembourg,_Veliko_Vojvodstvo_Luksemburg.jpg"),
  "luxembourg-ville": p("Ville haute de Luxembourg", "Shikhlinski", "Domaine public", "Luxembourg_view_from_mountain.JPG", "50% 0%"),
  "palais-justice": p("Palais de justice de Paris", "UHT", "Domaine public", "West_facade_of_Palais_de_justice_de_Paris,_August_2009.jpg"),
  "paris-panorama": p("Panorama de Paris", "Anthony Delanoix", "CC0", "Paris_skyline_view_(Unsplash).jpg", "50% 65%"),
  patrimoine: p("Maison au toit rouge", "Shixart1985", "CC BY 2.0", "Modern_house_exterior_with_red_roof_and_landscaped_garden_under_clear_blue_sky.jpg"),
  phare: p("Phare du cap Vilán, Galice", "rubns28", "CC0", "Faro-vilan-3875989_1920.jpg", "50% 40%"),
  "piles-pieces": p("Piles de pièces", "kschneider2991", "CC0", "Money-2180330_1920.jpg", "50% 65%"),
  "rendez-vous": p("Rendez-vous autour d'un café", "Alejandro Escamilla", "CC0", "Two_people_meeting_with_iphone_and_ipad_(Unsplash).jpg"),
  riquewihr: p("Maisons à Riquewihr, Alsace", "burobox", "CC0", "Riquewihr_Village_France_Alsace_House_Old_Houses_Facade.jpg"),
  "salle-reunion": p("Salle de réunion", "Breather", "CC0", "Minimalist_meeting_room_(Unsplash).jpg", "50% 60%"),
  toits: p("Toits de Paris", "Keith Ito", "CC0", "Rooftops_(Unsplash).jpg"),
  vignes: p("Vignes à Vosne-Romanée", "Urban", "Domaine public", "Vineyards_vosne-Romanée2.jpg"),
};

/** Crédit incrusté dans l'image. CC BY demande de signaler la modification (le recadrage). */
export const credit = ({ auteur, licence }) =>
  `${auteur}, ${licence === "Domaine public" ? "domaine public" : licence.startsWith("CC BY") ? `${licence}, recadrée` : licence}`;
