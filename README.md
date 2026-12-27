# CARTOGRAFFECT : Vitrine Scientifique & Explorateur Interactif (Compendium v3.0.1 / Prépublication clinique v3.0.0)

Vitrine web statique (GitHub Pages) du programme théorique **CARTOGRAFFECT** : une architecture formelle et dimensionnelle de l'expérience affective fondée sur le traitement prédictif et l'inférence active.

## Statut Épistémique (V1 / V2 / V3)

- **V1 (Cohérence formelle) :** Noyau normatif vérifié sous l'assistant de preuve de référence **Lean 4 (`v4.35.0`)** : `8` modules normatifs, `148` théorèmes substantiels / `169` déclarations exportées (`8` théorèmes piliers prioritaires), `0 sorry`, `0 native_decide` (utilise explicitement `Classical.choice` sur `84` déclarations). Extension canonique distincte : `PredictiveEngineCanonical.lean` (`16` théorèmes propres + `5` auxiliaires = `21` déclarations). Suite unitaire Python : `11` tests.
  - Les 5 autres prouveurs historiques de la v2.1 (Rocq, Agda, Dafny, SMT/Z3, TLA+/TLC en *bounded model checking* fini) sont archivés hors du cœur actif v3.0.
- **V2 (Cadre théorique) :** Architecture v3.0.0 (`Option 1A` contrôlabilité instrumentale stricte `Y` avec mobilisation allostatique transversale découplée de `(X, Y, Z)`, `Option 2a` dynamique verticale pas-à-pas + court-circuit `2 → 0`, `Option 3b` asymétrie Charge/Décharge sous P2, profondeur continue `Z ∈ [0, 5]`, chaîne contractuelle **`11 ⊂ 86 ⊂ 246`** : `11` états canoniques Lean 4 en `Z ∈ {0, 1, 2}`, `86` positions entières `CANON86`, `246` positions actives Voie B en 2D/3D ; annexe exploratoire `176` états séparée du cœur normatif ; `198` Voie A dépréciée) avec `5` prédictions empiriques durcies (`P1-P5`).
- **V3 (Corroboration empirique) :** `0` donnée humaine ou clinique recueillie à ce stade. Modèle heuristique et non diagnostique.

## Architecture & Synchronisation (Schema 2.0)

- **Source de vérité unique :** [`data/site-payload.json`](data/site-payload.json) (`schema_version = "2.0"`, `version = "3.0.1"`), exporté depuis le dépôt scientifique `CARTOGRAFFECT` (`scripts/export_site_payload.py`).
- **Validation & synchronisation :** `python scripts/sync_from_payload.py --apply` et `--check`.
- **Styles statiques & Prépublication clinique PDF (Workflow C — Option 2) :** Tailwind CSS précompilé dans `assets/styles.min.css` (aucune dépendance CDN runtime) ; `article.html` expose l'article compagnon formel (Strate 3b, Zenodo Code `10.5281/zenodo.23833938`), tandis que `assets/Cartograffect_v3.0.0_preprint.pdf` est l'export PDF direct de la prépublication clinique principale (Strate 3a, parité SHA-256 avec Zenodo `10.5281/zenodo.24022794` / v3.0.0 : `10.5281/zenodo.25551357` — **ne jamais écraser via HeadlessChrome depuis `article.html`**).

## Licences (Séparation physique Phase 3)

- **Code, scripts et visualisateurs JS/Python :** `AGPL-3.0-or-later`
- **Textes scientifiques, manuscrit, schémas et données :** `CC-BY-4.0`
- **Expression littéraire et graphique originale :** Dépôt OPIC / CIPO n° 1233199 (ne porte pas sur les idées scientifiques ni les formulations mathématiques).
