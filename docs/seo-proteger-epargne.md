# SEO vague 7 B — « Protéger son épargne » (décembre 2026)

Méthode et limites (honnêteté sur les données) :

- **Autocomplétion Google FR** (`suggestqueries.google.com`, hl=fr, gl=fr, 5 décembre 2026) : signal d'existence d'une requête, **aucun volume**.
- **Search Console** (propriété `capitalretraite.com`, 3 mois au 3 décembre 2026, accès obtenu via Chrome) : 35 clics, ~6,5 k impressions, position moyenne 31,3. Aucune requête « protection d'épargne » ne génère de clic ; seules quelques requêtes à 1-7 impressions ressortent (listées ci-dessous). Ce n'est pas un signal de demande, seulement la preuve que le site est déjà exposé, à des positions très basses (40-70), sur des requêtes « garantie / sécuriser ». Beaucoup de ces requêtes sont des formulations longues de type assistant conversationnel : cohérent avec un calibrage « réponse directe » pour les IA.
- **« Autres questions posées » (PAA)** : non collectées (affichage personnalisé, pas d'accès fiable automatisé). Les H2/FAQ reprennent donc les formulations de l'autocomplétion et des requêtes GSC.
- Aucun volume de recherche n'est inventé. Les cases « signal » indiquent seulement : AC = apparaît dans l'autocomplétion ; GSC = déjà vu dans Search Console (impressions très faibles).

## Pages existantes proches (à enrichir/relier, pas à dupliquer)

| Page existante | Rôle | Relation |
|---|---|---|
| `/guide/risques-assurance-vie` | risques de l'AV (fonds euros, UC, assureur, frais) | le nouveau guide FGAP détaille la garantie ; lien croisé |
| `/guide/krach-avant-la-retraite-que-faire` | baisse des marchés juste avant la retraite (chiffrée) | le guide « sécuriser avant la retraite » traite la **méthode de sécurisation progressive**, renvoie au krach pour les scénarios |
| `/guide/risques-retraite-par-capitalisation-inflation-krach-longevite` | risques de la capitalisation | le guide inflation reprend l'inflation sous l'angle « protéger son épargne » (pouvoir d'achat), sans refaire les scénarios |
| `/guide/assurance-vie-garantie-repartir-plusieurs-contrats` | répartir un capital entre contrats | enrichi/relié par le guide « diversifier » (angle protection) |
| `/guide/assurance-vie-fonds-euros-ou-uc-a-55-ans` | fonds euros vs UC à 55 ans | relié par le guide fonds euros/UC (angle risque) |
| `/guide/assurance-vie-luxembourgeoise` | contrat luxembourgeois | relié depuis le guide FGAP (triangle de sécurité) |
| `/guide/fiscalite-retraite-par-capitalisation-per-assurance-vie-pea` | fiscalité de sortie | relié depuis le guide risques fiscaux |
| `/guide/pea-banque-ou-courtier`, `/guide/inconvenients-du-pea` | PEA | relié depuis le guide garantie des titres |

## Requêtes → décision → URL

| Requête / famille | Intention | Signal observé | Page proche | Décision | URL |
|---|---|---|---|---|---|
| garantie des dépôts, garantie des dépôts 100 000 euros, fgdr, fgdr banque, fgdr c'est quoi | informationnelle | AC (plusieurs variantes dont « garantie des dépôts bancaires », « assurance vie ») | aucune | **nouveau guide** | `/guide/garantie-des-depots-100000-euros-fgdr-banque-faillite` |
| faillite banque que devient mon argent | informationnelle (peur) | AC | aucune | traitée dans le guide dépôts + check-list | idem + `/guide/mon-epargne-est-elle-protegee-checklist` |
| fgap, fgap montant, garantie assurance vie, garantie assurance vie en cas de faillite, fonds de garantie assurance vie | informationnelle | AC ; GSC : « garantie assurance vie », « fonds de garantie assurance vie », « fonds de garantie des dépôts et de résolution assurance vie » (impressions très faibles, pos. 40-70) | `risques-assurance-vie` (survol) | **nouveau guide**, relié à `risques-assurance-vie` | `/guide/garantie-assurance-vie-fgap-faillite-assureur` |
| faillite assureur assurance vie, faillite compagnie d'assurance vie, mon assurance vie est-elle sûre, peut-on perdre son assurance vie | informationnelle (peur) | AC (« faillite compagnie d'assurance vie », « peut on perdre son capital avec une assurance vie ») | idem | dans le guide FGAP | idem |
| garantie titres, pea faillite banque, faillite courtier PEA, titres en cas de faillite | informationnelle | AC (« pea faillite banque ») | `pea-banque-ou-courtier` (frais, pas garantie) | **nouveau guide** | `/guide/garantie-des-titres-pea-compte-titres-faillite-courtier` |
| blocage assurance vie, assurance vie bloquée, loi blocage assurance vie, blocage assurance vie en cas de crise | informationnelle (peur) | AC (nombreuses variantes) | `risques-assurance-vie` (mention) | section dédiée du guide « risques fiscaux et réglementaires » + FAQ ; pas de page séparée (éviter la minceur) | `/guide/risques-fiscaux-reglementaires-epargne-taxe-blocage-assurance-vie` |
| nouvelle taxe sur l'épargne, taxe assurance vie 2026, fiscalité assurance vie changement | informationnelle (inquiétude) | AC (« nouvelle taxe épargne 2026 », « taxe assurance vie 2026 ») | `fiscalite-retraite-par-capitalisation-…` (fiscalité de sortie, pas le risque de changement) | **nouveau guide** | idem |
| fonds euros risques, fonds euros danger, fonds euros garantie capital, capital garanti assurance vie, assurance vie garantie | informationnelle | AC ; GSC : « capital garanti assurance vie », « assurance vie garantie », « assurance vie risques » (impressions très faibles) | `risques-assurance-vie`, `assurance-vie-fonds-euros-ou-uc-a-55-ans` | **nouveau guide** (angle : où est vraiment le risque) | `/guide/fonds-euros-ou-unites-de-compte-ou-est-le-risque` |
| protéger son épargne de l'inflation, comment protéger son argent de l'inflation, épargne inflation | informationnelle | AC | `risques-retraite-par-capitalisation-…` (inflation, un H2) | **nouveau guide** (pouvoir d'achat, sans promesse) | `/guide/proteger-son-epargne-de-l-inflation` |
| où placer son argent en cas de crise financière, protéger son argent en cas de crise, où placer en cas de krach | informationnelle (peur) | AC | `krach-avant-la-retraite-que-faire` | traitée dans le guide inflation (section crise) + check-list + hub ; pas de page séparée (cannibalisation, promesse implicite) | hub + guides |
| diversifier son épargne, comment diversifier son épargne, combien de contrats assurance vie peut-on avoir | informationnelle | AC | `assurance-vie-garantie-repartir-plusieurs-contrats` | **nouveau guide** (angle protection : établissements, plafonds de garantie, classes d'actifs), relié à l'existant | `/guide/diversifier-son-epargne-combien-de-contrats-quelle-repartition` |
| sécuriser son épargne, épargne sécurisée, sécuriser son capital avant la retraite, assurance vie sécurisation progressive du capital | informationnelle / décision | AC (« sécuriser son épargne », « épargne sécurisée ») ; GSC : « quelle assurance vie … sécurisation progressive du capital », « à 3 ans de la retraite, je veux sécuriser mon capital … » (impressions très faibles) | `krach-avant-la-retraite-que-faire`, `assurance-vie-fonds-euros-ou-uc-a-55-ans` | **nouveau guide** (méthode de glissement progressif, séquence), relié au krach | `/guide/securiser-son-capital-avant-la-retraite-glissement-progressif` |
| mon épargne est-elle protégée, protéger son épargne, protéger son argent | informationnelle / navigationnelle | AC (« protéger son épargne », « protéger son argent en cas de crise ») | aucune | **check-list** + **hub** | `/guide/mon-epargne-est-elle-protegee-checklist`, `/proteger-son-epargne` |

Requêtes écartées (hors périmètre ou à risque de conformité) : « protéger son argent de l'État » (suggestion à connotation de défiance, sans réponse factuelle utile ici), « protéger son épargne en cas de divorce » (hors sujet), « où mettre son argent en cas de guerre » (alarmisme).

## Choix éditoriaux

- 1 hub + 9 guides : dépôts, assurance-vie (FGAP), titres, fonds euros/UC, inflation, diversification, risques fiscaux/réglementaires (dont blocage Sapin 2), sécurisation avant retraite, check-list.
- Hub `/proteger-son-epargne` organisé par peur (banque, assureur, courtier, marchés, inflation, impôts) et par enveloppe, avec renvoi systématique vers `/retraite-par-capitalisation` et le pilier.
- Aucune promesse, aucun « fuyez » : chaque garantie est expliquée avec ses limites (plafond, exclusions, délais). Les points non confirmés par source primaire sont suivis dans `docs/a-verifier-proteger.md`.
