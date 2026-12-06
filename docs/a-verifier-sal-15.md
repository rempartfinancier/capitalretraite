# À vérifier — session 15 (assurance-vie, SCPI, LMNP)

- Les règles fiscales (abattement 4 600 / 9 200 €, 7,5 %, seuil 150 000 €, PS 17,2 % AV, 18,6 % LMNP) et les données SCPI (ASPIM 2025 : 4,91 %, −3,45 %, parts en attente, frais AMF 5–12 %) sont lues dans `hypotheses.js` (blocs FISCALITE, AV_RACHAT, IMMO), dont certains champs portent un marqueur interne « à vérifier » : à confirmer sur Service-public (F22414, F2329, F32744), BOFiP et ASPIM avant mise en ligne.
- Seuil micro-BIC meublé : le guide affiche 83 600 € (revenus 2026, F32744) mais l'abattement de 50 % est lu dans IMMO.lmnp.
- Réintégration des amortissements (LF 2025, art. 84) : date précise d'application et éventuels amendements du PLF 2027 à revoir.
- Liens des sources AMF / ASPIM / BOFiP : pointent vers les pages d'accueil ; remplacer par les URL exactes des documents consultés.
- Dépend de pages futures non encore livrées au moment de la rédaction : liens affichés en texte tant que la cible n'existe pas.
