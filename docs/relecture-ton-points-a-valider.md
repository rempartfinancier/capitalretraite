# Relecture du ton : points à valider

Relevés pendant la relecture. État au 27 décembre 2026.

**Corrigés depuis, d'après service-public.gouv.fr :** points 1 (réduction de 2 500 €, fiche F13243), 2 (PER interdit aux mineurs depuis 2024, F34982), 3 (sept cas de déblocage, F34982) et, dans le point 4, l'abattement global de 30 500 € (F22414, assurance-vie ; à confirmer pour le PER). Le reste est à trancher.

## 1. À vérifier en priorité

1. **Cumul emploi-retraite, exemple chiffré** (`sal/GuideCumulSalarie.jsx:15`). Le calcul ajoute la pension (20 400 €) au salaire (12 000 €) avant d'appliquer le seuil de 7 000 € : réduction affichée 12 700 € par an. Les pages `GuideCumulEmploiRetraiteDemarches` et `ind/GuideCumulIndependant` ne comptent que les revenus d'activité, ce qui donnerait 2 500 €. L'une des deux méthodes est fausse.
2. **PER ouvert par un mineur** (`GuideOuvrirPerEtapes`) : la page dit que c'est possible ; cela semble interdit depuis le 1er janvier 2024.
3. **Nombre de cas de déblocage du PER** : « six cas » dans GuideDeblocageAnticipePer, GuideAgeCommencerPer, GuidePerVsAv, GuideOuvrirPerEtapes, GuideFautIlOuvrirPer. GuideMeilleurPer, ArticlePerErreursCout et GuidePerEntrepriseOuIndividuel ajoutent l'affection grave d'un enfant à charge.
4. **Transmission** : dans GuidePerOuImmobilier, « 30 500 € par bénéficiaire » alors que cet abattement est global. Les règles de décès du PER diffèrent aussi entre GuidePerVsAv et GuidePeaOuPer / ArticlePerErreursCout.
5. **Frais de transfert** (FAQ de GuideCoutPer) : « nuls lorsque le contrat a été ouvert depuis peu chez un même distributeur », condition inhabituelle.
6. **Comparatif des caisses libérales** (`pl/ComparatifCaisses`) : « dix caisses » avec la CNBF, mais sans la CAVAMAC.
7. **Vétérinaires** (`pl/GuideVeterinaires`) : le livret de la CARPV et son site donnent des chiffres différents.

## 2. Prélèvements sociaux : 17,2 % ou 18,6 %

Le code (`src/components/hypotheses.js`, lignes 148 à 155, marquées « À VÉRIFIER ») applique partout la même règle :

| Taux | Utilisé pour |
|---|---|
| 18,6 % | PER, PEA, compte-titres, épargne salariale, dividendes, location meublée non professionnelle |
| 17,2 % | assurance-vie, revenus fonciers (location nue, SCPI) |

Aucune page n'a été changée. À trancher :

- la rente issue d'une assurance-vie : GuideAvApres8Ans retient 18,6 %, GuideFiscaliteRenteViagere signale l'hésitation avec 17,2 % ;
- la cohérence de GuideCoutInvestissementLocatif (lignes 138 et 188) et de GuidePilierImmobilierRetraite (ligne 227).

Pour lister les pages : `grep -rnE "17,2|18,6|prelevementsSociaux|psGainsPct|psMeuble|lmnpBicPct|pfuPsPct" src`.

## 3. Autres incohérences relevées

- Fonds en euros : GuidePerBancaire cite la moyenne 2024, d'autres pages celle de 2025.
- Inflation de novembre 2026 : « définitif attendu le 11 décembre » est dépassé.
- Projet de loi de finances 2027 : statut à mettre à jour (GuideRisquesFiscauxReglementaires, GuideScpiOuLmnp, GuidePlafondPerVersement2026).
- 172 trimestres sans distinction de génération : GuideAgircArrcoCadres:532, GuidePreparerRetraite40Ans:160.
- Fiche Agirc-Arrco de janvier 2019 citée dans `ind/GuideDirigeantAssimileSalarie`.
- Liens vers des partenaires sans mention : GuideLmnpRisques:270, GuideOuvrirAssuranceVieLuxembourgeoise:559.

## 4. Statut

Le bloc auteur affiche sur toutes les pages « conseiller en gestion de patrimoine chez EXP Capital ». Il n'a pas été modifié : à valider.

## 5. Avis plus tranchés qu'avant

Ces positions s'appuient sur les règles de chaque page, mais elles engagent le site :

- PER plutôt si la tranche d'imposition est élevée, assurance-vie si elle est basse ou si l'argent doit rester disponible ;
- épargne salariale d'abord, jusqu'à l'abondement maximal ;
- rachat de trimestres seulement pour effacer une décote à bon prix, sinon PER ;
- garder un vieux Madelin peu cher et bien garanti, transférer un contrat cher ;
- ne pas compter sur la seule vente de son cabinet ou de son entreprise ;
- dirigeants : épargner à côté si l'on se paie surtout en dividendes ;
- retraite progressive à regarder avant le cumul pour lever le pied ;
- ne pas prolonger son activité pour la seule seconde pension.
