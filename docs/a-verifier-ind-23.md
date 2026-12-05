# À relire — session 23 (comparatif PER, Madelin, assurance-vie, SCPI)

Aucun point ci-dessous n'apparaît comme « à vérifier » dans le texte rendu.

1. **Prélèvements sociaux** : `FISCALITE.prelevementsSociaux` (hypotheses.js) porte 18,6 % pour le PER et 17,2 % pour l'assurance-vie et le foncier (LFSS 2026, art. 12), avec un marqueur interne « À VÉRIFIER » dans le fichier partagé. Repris tel quel ; à confirmer sur la fiche F2329.
2. **Frais de souscription des SCPI** : `IMMO.scpiMarche` contient une fourchette AMF (5 à 12 %) marquée à vérifier ; non publiée ici (cohérence avec la session 15, qui l'écarte). La page renvoie au DIC.
3. **Abattements de transmission de l'assurance-vie** : valeurs lues dans `IND_S15` (F22414), sans numéro d'article CGI (cohérence avec a-verifier-ind-15 point 5) ; le modèle libéral cite les art. 990 I et 757 B.
4. **Plafond du PER d'un TNS** : formule 10 % + 15 % entre 1 et 8 PASS reprise de `IND_S09` (BOFiP BOI-IR-BASE-20-50-20) ; montant maximal non publié (voir a-verifier-ind-9). Plancher de 4 710 € calculé à partir de `PER_PLAFOND`.
5. **Exemple illustratif** (versement 5 000 €, TMI 30 % puis 11 %) : repris de `IND_S09`, hypothèses pédagogiques.
6. **Sortie du Madelin existant** : décrite sans chiffre (rente, régime des pensions) ; conditions détaillées renvoyées au guide PER/Madelin (session 8).
7. **Lien BOFiP** : renvoi à la racine bofip.impots.gouv.fr (URL exacte du document non vérifiée).
8. **LMNP** : volontairement écarté du tableau (hors périmètre du plan) et renvoyé à la page session 15. Incohérence : le plafond micro-BIC longue durée diffère entre `IMMO.lmnp` (77 700 €, revenus 2025) et `IND_S15` (83 600 €, revenus 2026) : années différentes, non utilisés ici.
