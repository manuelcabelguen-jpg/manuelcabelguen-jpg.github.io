/**
 * CARTOGRAFFECT : Moteur interactif des synthèses scientifiques (v3.0.0)
 * Pilote :
 *   1. Présentation théorique (8 planches, vue grille, notes, boussole L1 Z=2 interactive, PDF/Print)
 *   2. 4 Planches schématiques annotées (filtres, repères cliquables, sélecteur Rolls/antagonistes, Lightbox)
 * License: AGPL-3.0-or-later
 */
(function () {
  'use strict';

  function getPayload() {
    const P = (typeof window !== 'undefined' && window.CartograffectPayload) ? window.CartograffectPayload : null;
    return {
      version: P ? P.get('release.version', '3.0.1') : '3.0.1',
      tag: P ? P.get('release.tag', 'v3.0.1') : 'v3.0.1',
      manuscriptVersion: P ? P.get('manuscript_version', '3.0.0') : '3.0.0',
      manuscriptTag: P ? P.get('manuscript_tag', 'v3.0.0') : 'v3.0.0',
      prover: P ? P.get('strate_0_core.reference_prover', 'Lean 4') : 'Lean 4',
      proverVer: P ? P.get('strate_0_core.prover_version', '4.35.0') : '4.35.0',
      modules: P ? P.get('strate_0_core.normative_modules_count', 8) : 8,
      theorems: P ? P.get('strate_0_core.theorems_substantial', 148) : 148,
      declarations: P ? P.get('strate_0_core.exported_declarations', 169) : 169,
      pillars: P ? P.get('strate_0_core.pillar_theorems_count', 8) : 8,
      sorry: P ? P.get('strate_0_core.sorry_count', 0) : 0,
      canonicalStates: P ? P.get('strate_0_core.canonical_states_count', 11) : 11,
      predictions: P ? P.get('strate_0_core.predictions_count', 5) : 5,
      tests: P ? P.get('strate_0_core.python_unit_tests_count', 11) : 11
    };
  }

  function isEn() {
    return Boolean(
      typeof window !== 'undefined' &&
      ((window.CartograffectI18n && window.CartograffectI18n.getLang() === 'en') ||
        document.documentElement.getAttribute('data-lang') === 'en')
    );
  }

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Prototypes canoniques Z=2 (découplage Y/A + Rolls 2005, 2014, 2025 + antagoniste par morceaux)
  function getPrototypes() {
    const en = isEn();
    return [
      {
        id: 'Joie',
        name: en ? 'Joy (Joie)' : 'Joie',
        coord: '(0, +2, 2)',
        x: 0, y: 2, z: 2,
        axisType: 'Axial · Y+',
        color: '#d97706',
        svgX: 0, svgY: -96,
        rolls: en ? 'Pure axial pole (outside Rolls 2×2 diagonal bijection)' : 'Pôle axial pur (hors bijection diagonale 2×2 de Rolls)',
        axisReading: en ? 'Instrumental action succeeded (+Y = +2), expectation update neutral (X = 0); positive Discharge pole.' : 'Contrôlabilité instrumentale élevée (+Y = +2), révision neutre (X = 0) ; pôle positif de Décharge.',
        antagonist: en ? 'Sadness (Tristesse) (0, -2, 2) via (-X, -Y, Z) since XY = 0' : 'Tristesse (0, −2, 2) par (−X, −Y, Z) car XY = 0',
        polarDynamics: en ? 'Direct relaxation toward Wake Point (0,0,0), without diagonal destabilization.' : 'Relaxation directe vers le Point de Veille (0,0,0), sans déstabilisation diagonale.'
      },
      {
        id: 'Tristesse',
        name: en ? 'Sadness (Tristesse)' : 'Tristesse',
        coord: '(0, −2, 2)',
        x: 0, y: -2, z: 2,
        axisType: 'Axial · Y−',
        color: '#2563eb',
        svgX: 0, svgY: 96,
        rolls: en ? 'Pure axial pole (outside Rolls 2×2 diagonal bijection)' : 'Pôle axial pur (hors bijection diagonale 2×2 de Rolls)',
        axisReading: en ? 'Low perceived instrumental control (-Y = -2), expectation held (X = 0); negative Charge pole.' : 'Contrôlabilité instrumentale nulle (−Y = −2), attente neutre (X = 0) ; pôle négatif de Charge.',
        antagonist: en ? 'Joy (Joie) (0, +2, 2) via (-X, -Y, Z) since XY = 0' : 'Joie (0, +2, 2) par (−X, −Y, Z) car XY = 0',
        polarDynamics: en ? 'Axial instability (χ > 0): may bifurcate diagonally when unresolved.' : 'Instabilité axiale (χ > 0) : susceptible de bifurquer en diagonale si non résolue.'
      },
      {
        id: 'Courage',
        name: 'Courage',
        coord: '(+2, 0, 2)',
        x: 2, y: 0, z: 2,
        axisType: 'Axial · X+',
        color: '#0891b2',
        svgX: 96, svgY: 0,
        rolls: en ? 'Pure axial pole (outside Rolls 2×2 diagonal bijection)' : 'Pôle axial pur (hors bijection diagonale 2×2 de Rolls)',
        axisReading: en ? 'High epistemic revisability (+X = +2), action suspended (Y = 0); positive Discharge pole.' : 'Ouverture / révisabilité maximale (+X = +2), action suspendue (Y = 0) ; pôle positif de Décharge.',
        antagonist: en ? 'Fear (Peur) (-2, 0, 2) via (-X, -Y, Z) since XY = 0' : 'Peur (−2, 0, 2) par (−X, −Y, Z) car XY = 0',
        polarDynamics: en ? 'Direct relaxation toward Wake Point (0,0,0), without diagonal destabilization.' : 'Relaxation directe vers le Point de Veille (0,0,0), sans déstabilisation diagonale.'
      },
      {
        id: 'Peur',
        name: en ? 'Fear (Peur)' : 'Peur',
        coord: '(−2, 0, 2)',
        x: -2, y: 0, z: 2,
        axisType: 'Axial · X−',
        color: '#7c3aed',
        svgX: -96, svgY: 0,
        rolls: en ? 'Pure axial pole (outside Rolls 2×2 diagonal bijection)' : 'Pôle axial pur (hors bijection diagonale 2×2 de Rolls)',
        axisReading: en ? 'Non-revisable critical expectation (-X = -2), action frozen (Y = 0); negative Charge pole.' : 'Attente critique non révisable (−X = −2), action suspendue (Y = 0) ; pôle négatif de Charge.',
        antagonist: en ? 'Courage (+2, 0, 2) via (-X, -Y, Z) since XY = 0' : 'Courage (+2, 0, 2) par (−X, −Y, Z) car XY = 0',
        polarDynamics: en ? 'Axial instability (χ > 0): pivots into Anger (−1,+1,2) or Disgust (−1,−1,2) depending on Y.' : 'Instabilité axiale (χ > 0) : pivote vers Colère (−1,+1,2) ou Dégoût (−1,−1,2) selon Y.'
      },
      {
        id: 'Desir',
        name: en ? 'Desire (Désir)' : 'Désir',
        coord: '(+1, +1, 2)',
        x: 1, y: 1, z: 2,
        axisType: 'Diagonal · +X/+Y',
        color: '#db2777',
        svgX: 48, svgY: -48,
        rolls: en ? 'Rew+ (Reward presentation · Q1)' : 'Rew+ (Présentation de récompense · Q1)',
        axisReading: en ? 'Flexible means (+X) coupled with instrumental action (+Y); transversal allostatic mobilization.' : 'Souplesse cognitive (+X) couplée à une action engagée (+Y) ; mobilisation allostatique transversale.',
        antagonist: en ? 'Disgust (Dégoût) (-1, -1, 2) via (-sgn(X)|Y|, -sgn(Y)|X|, Z)' : 'Dégoût (−1, −1, 2) par (−sgn(X)|Y|, −sgn(Y)|X|, Z)',
        polarDynamics: en ? 'Diagonal equilibrium on the L₁ ring (|X| + |Y| = 2).' : 'Équilibre diagonal sur la couronne L₁ (|X| + |Y| = 2).'
      },
      {
        id: 'Colere',
        name: en ? 'Anger (Colère)' : 'Colère',
        coord: '(−1, +1, 2)',
        x: -1, y: 1, z: 2,
        axisType: 'Diagonal · −X/+Y',
        color: '#be123c',
        svgX: -48, svgY: -48,
        rolls: en ? 'Rew− (Omission / termination of reward · Q2)' : 'Rew− (Omission / retrait de récompense · Q2)',
        axisReading: en ? 'Expectation held firm (-X) while acting to bend the world (+Y), with high allostatic mobilization.' : 'Exigence maintenue (−X) avec action de force pour modifier la situation (+Y) à forte mobilisation allostatique.',
        antagonist: en ? 'Calm (Calme) (+1, -1, 2) via (-sgn(X)|Y|, -sgn(Y)|X|, Z)' : 'Calme (+1, −1, 2) par (−sgn(X)|Y|, −sgn(Y)|X|, Z)',
        polarDynamics: en ? 'Ergotropic pole opposite Calm across central inversion.' : 'Pôle ergotropique opposé au Calme par inversion centrale.'
      },
      {
        id: 'Calme',
        name: en ? 'Calm (Calme)' : 'Calme',
        coord: '(+1, −1, 2)',
        x: 1, y: -1, z: 2,
        axisType: 'Diagonal · +X/−Y',
        color: '#047857',
        svgX: 48, svgY: 48,
        rolls: en ? 'Pun− (Termination / omission of punishment · Q4)' : 'Pun− (Terminaison / omission de punition · Q4)',
        axisReading: en ? 'Objective action limit recognized (-Y) + peaceful expectation revision (+X), bounded to Z = 2.' : 'Limite d’action reconnue (−Y) et révision sereine des attentes (+X), bornée à Z = 2.',
        antagonist: en ? 'Anger (Colère) (-1, +1, 2) via (-sgn(X)|Y|, -sgn(Y)|X|, Z)' : 'Colère (−1, +1, 2) par (−sgn(X)|Y|, −sgn(Y)|X|, Z)',
        polarDynamics: en ? 'Symmetry restored on Y− by separating instrumental controllability Y from transversal allostatic mobilization.' : 'Symétrie restaurée sur Y− en dissociant la contrôlabilité instrumentale Y de la mobilisation allostatique transversale.'
      },
      {
        id: 'Degout',
        name: en ? 'Disgust (Dégoût)' : 'Dégoût',
        coord: '(−1, −1, 2)',
        x: -1, y: -1, z: 2,
        axisType: 'Diagonal · −X/−Y',
        color: '#c2410c',
        svgX: -48, svgY: 48,
        rolls: en ? 'Pun+ (Presentation of punishment / aversive · Q3)' : 'Pun+ (Présentation de punition / aversif · Q3)',
        axisReading: en ? 'Unacceptable mismatch (-X) and unmodifiable external boundary (-Y), prompting rejection.' : 'Écart inacceptable (−X) et situation non modifiable (−Y), déclenchant le rejet / retrait.',
        antagonist: en ? 'Desire (Désir) (+1, +1, 2) via (-sgn(X)|Y|, -sgn(Y)|X|, Z)' : 'Désir (+1, +1, 2) par (−sgn(X)|Y|, −sgn(Y)|X|, Z)',
        polarDynamics: en ? 'Diagonal aversive pole opposite Desire.' : 'Pôle aversif diagonal opposé au Désir.'
      }
    ];
  }

  function getStaticDictionary() {
    const en = isEn();
    const p = getPayload();
    if (!en) {
      return {
        eyebrow: `Synthèses Scientifiques · Architecture ${p.manuscriptTag}`,
        title_html: 'Synthèses de l’architecture <span class="syn-title-accent">CARTOGRAFFECT</span>',
        lead: `Présentation structurée du cadre théorique (${p.manuscriptTag}) et du compendium formel (${p.tag}) : diaporama d’exposition en 8 planches et quatre planches schématiques synchronisées.`,
        summary_title: 'Supports de synthèse théorique',
        sum_1_title: '1. Présentation théorique (8 planches)',
        sum_1_sub: 'Exposé formel, couronne interactive Z=2 et export PDF',
        sum_2_title: '2. Planches schématiques (4 figures)',
        sum_2_sub: 'Planches annotées du circuit, de la couronne L₁, de la dynamique verticale et du statut V1-V3',
        tab_deck: '1. Présentation (8 planches)',
        tab_info: '2. Planches schématiques (4)',
        view_all: 'Tout afficher',
        view_focus: 'Vue focalisée',
        p1_kicker: 'Section 1 · Présentation Théorique',
        p1_title: 'Exposé formel de l’architecture en 8 planches',
        p1_sub: 'Navigation séquentielle (touches ← / →), vue d’ensemble en 8 vignettes ou export imprimable du support théorique.',
        deck_slide: 'Diaporama',
        deck_grid: 'Grille (8)',
        deck_print: 'PDF / Imprimer',
        p2_kicker: 'Section 2 · Planches Schématiques Annotées',
        p2_title: 'Quatre planches de synthèse de l’architecture v3.0.0',
        p2_sub: 'Figures schématiques sur fond blanc (#FFFFFF) associées aux repères formels exacts, tableaux normatifs et fiches d’analyse interactives.'
      };
    }
    return {
      eyebrow: `Scientific Syntheses · Architecture ${p.manuscriptTag}`,
      title_html: 'Syntheses of the <span class="syn-title-accent">CARTOGRAFFECT</span> Architecture',
      lead: `Structured exposition of the theoretical framework (${p.manuscriptTag}) and formal compendium (${p.tag}): an 8-plate presentation deck and four annotated schematic plates.`,
      summary_title: 'Theoretical synthesis formats',
      sum_1_title: '1. Theoretical Presentation (8 plates)',
      sum_1_sub: 'Formal exposition, interactive Z=2 crown, and printable PDF export',
      sum_2_title: '2. Schematic Plates (4 figures)',
      sum_2_sub: 'Annotated plates covering the circuit, L₁ crown, vertical dynamics, and V1-V3 epistemic status',
      tab_deck: '1. Presentation (8 plates)',
      tab_info: '2. Schematic Plates (4)',
      view_all: 'Show all',
      view_focus: 'Focused view',
      p1_kicker: 'Section 1 · Theoretical Presentation',
      p1_title: 'Formal exposition of the architecture in 8 plates',
      p1_sub: 'Step-by-step navigation (← / → keys), 8-plate overview grid, or printable PDF export of the theoretical deck.',
      deck_slide: 'Slide View',
      deck_grid: 'Grid (8)',
      deck_print: 'Print / PDF',
      p2_kicker: 'Section 2 · Annotated Schematic Plates',
      p2_title: 'Four synthesis plates of the v3.0.0 architecture',
      p2_sub: 'Schematic figures on pure archival white paper (#FFFFFF) paired with exact formal definitions, normative tables, and interactive inspection panels.'
    };
  }

  function getSlides() {
    const en = isEn();
    const p = getPayload();
    if (!en) {
      return [
        {
          num: '01',
          kicker: `Planche 01 · Architecture ${p.manuscriptTag}`,
          title: 'CARTOGRAFFECT : architecture hiérarchique et dimensionnelle de l’expérience affective',
          lead: 'Modélisation formelle articulant écart de prédiction, allocation attentionnelle sous contrainte budgétaire et stratification hiérarchique des processus affectifs.',
          points: [
            'Auteur : Manuel Cabelguen, Ph. D. (psychologue clinicien, chercheur indépendant, Québec).',
            `Noyau canonique : ${p.canonicalStates} états (Z ∈ {0, 1, 2}), profondeur continue Z ∈ [0, 5] et ${p.predictions} prédictions empiriques P1-P5.`,
            `Statut épistémique : cohérence formelle V1 vérifiée sous ${p.prover} ${p.proverVer} (${p.theorems} th., ${p.sorry} sorry), cadre théorique V2, sans donnée clinique à ce stade.`
          ],
          img: 'assets/diagrams/boussole-interieure.svg',
          caption: 'Figure schématique · Boussole vectorielle en losanges de Manhattan imbriqués (Z=2..5).',
          notes: 'Cette première planche pose le périmètre scientifique : cadre théorique formalisé.'
        },
        {
          num: '02',
          kicker: 'Planche 02 · Ancrages épistémologiques',
          title: 'Ancrages épistémologiques : de la tradition philosophique à l’inférence active',
          lead: 'Filiation conceptuelle reliant l’approche naturaliste des passions chez Spinoza et Descartes au cadre computationnel du traitement prédictif.',
          points: [
            'Baruch Spinoza (1677) : étudier les affects comme des propriétés régulières de la nature humaine.',
            'René Descartes (1649) : temporiser l’activation somatique afin d’orienter la réponse adaptative.',
            'Inférence active (Friston, 2010) : formulation variationnelle de la minimisation de l’énergie libre.'
          ],
          img: 'assets/diagrams/origines-spinoza-descartes.svg',
          caption: 'Filiation conceptuelle de Spinoza (1677) et Descartes (1649) vers l’inférence active (Friston, 2010).',
          notes: 'Souligner la continuité entre intuition philosophique classique et modélisation moderne par erreur de prédiction.'
        },
        {
          num: '03',
          kicker: 'Planche 03 · Triade fonctionnelle & Moteur prédictif',
          title: 'Triade fonctionnelle (Affect, Émotion, Sentiment) et moteur prédictif',
          lead: 'Distinction structurale entre le signal de divergence sensorielle (affect), la politique d’action sélectionnée (émotion) et l’intégration réflexive prolongée (sentiment).',
          points: [
            '1. Affect (Z=0 → Z=1) : signal d’écart entre prédiction descendante et flux sensoriel ascendant.',
            '2. Émotion (Z=2) : sélection d’une politique sur la couronne canonique au-delà d’un seuil d’hystérésis.',
            '3. Sentiment (Z=3..5) : intégration temporelle, métacognitive et relationnelle via les gradients A/C.'
          ],
          img: 'assets/diagrams/moteur-predictif-hero.svg',
          caption: 'Trois interfaces fonctionnelles couplées autour d’un seuil d’hystérésis.',
          notes: 'Insister sur le seuil d’hystérésis : de micro-variations inférieures au seuil n’arrachent pas le système à la Veille (0,0,0).'
        },
        {
          num: '04',
          kicker: 'Planche 04 · Axes Y, X & mobilisation',
          title: 'Contrôlabilité instrumentale Y, révisabilité X et mobilisation transversale',
          lead: 'La v3.0 sépare strictement l’évaluation instrumentale du monde de la mobilisation physiologique afin de restaurer la symétrie sémantique sur Y−.',
          points: [
            'Axe X (Révisabilité épistémique) : Ajuster les attentes (+X) vs Tenir les exigences (−X) ; la valence émerge en Matrice par primauté lexicographique de X.',
            'Axe Y (Contrôlabilité instrumentale stricte) : Agir sur la situation (+Y) vs Accommoder sous limite objective (−Y).',
            'Activation vécue (mobilisation allostatique transversale) : qualifie l’amplitude de mobilisation de la trajectoire (vitesse de transition et précision sur les écarts ascendants), sans constituer une coordonnée spatiale ni un canal formel supplémentaire.'
          ],
          img: 'assets/diagrams/deux-leviers-xy.svg',
          caption: 'Figure schématique · Croisement orthogonal de la contrôlabilité Y et de la révisabilité X.',
          notes: 'Point clé : l’Axe Y code exclusivement la contrôlabilité instrumentale perçue (affrontement agentique en +Y ; limite objective ou retrait en −Y), distincte de la mobilisation allostatique transversale.'
        },
        {
          num: '05',
          kicker: 'Planche 05 · Couronne canonique Z = 2',
          title: 'Norme L₁ de Manhattan et prototypes primaires de la couronne Z = 2',
          lead: 'Sélectionnez un prototype du losange pour inspecter sa coordonnée exacte, son couplage à Rolls (2005, 2014, 2025) et son antagoniste par morceaux.',
          points: [
            'Postulat de conservation attentionnelle en norme L₁ : |X| + |Y| = 2Z − 2, soit N(Z) = 8(Z − 1) positions par couronne (pour Z ≥ 2).',
            'Formule antagoniste exacte : (−X, −Y, Z) lorsque XY = 0 ; (−sgn(X)|Y|, −sgn(Y)|X|, Z) lorsque XY ≠ 0.',
            'La boussole vectorielle ci-contre permet de vérifier chaque paire symétrique.'
          ],
          interactiveCompass: true,
          caption: 'Boussole vectorielle interactive Z=2 · Sélectionnez l’un des 8 prototypes pour afficher sa lecture et son antagoniste.',
          notes: 'La formule antagoniste par morceaux préserve l’orientation orthogonale sur les axes et croise les signes/amplitudes sur les quadrants diagonaux.'
        },
        {
          num: '06',
          kicker: 'Planche 06 · Dynamique verticale & Asymétrie',
          title: 'Dynamique verticale pas-à-pas et asymétrie Charge / Décharge',
          lead: 'La profondeur Z évolue par incréments unitaires avec un unique court-circuit de retour, tandis que l’instabilité axiale distingue Charge et Décharge.',
          points: [
            'Transitions verticales : ΔZ ∈ {−1, 0, +1} avec un unique court-circuit descendant 2 → 0 contournant la Surprise (Z=1).',
            'Asymétrie Charge / Décharge (prédiction P2) : l’instabilité axiale χ > 0 ne s’applique qu’aux pôles de Charge négatifs (Peur, Tristesse).',
            'Les pôles de Décharge positifs (Joie, Courage) relaxent directement vers le Point de Veille (0,0,0).'
          ],
          img: 'assets/diagrams/planche-dynamique-verticale.svg',
          caption: 'Figure schématique · Trois paliers losanges, court-circuit 2→0 et asymétrie polaire.',
          notes: 'Expliquer pourquoi Peur et Tristesse peuvent bifurquer vers des états diagonaux (Colère/Dégoût) si la tension persiste.'
        },
        {
          num: '07',
          kicker: 'Planche 07 · Taxonomie 5 Couches & Prédictions P1-P5',
          title: 'Architecture à 5 couches (Z ∈ [0, 5]), 17 sous-secteurs et prédictions P1-P5',
          lead: 'L’architecture déploie le cœur canonique jusqu’à Z = 5 en 246 repères (Voie B) et formule cinq prédictions empiriques réfutables.',
          points: [
            'Fondation canonique : Z ∈ {0, 1, 2} (11 états) dans une profondeur continue Z ∈ [0, 5].',
            'Taxonomie à 5 couches : 6 opérateurs centraux et 120 paires antagonistes réparties sur 17 sous-secteurs fonctionnels.',
            '5 prédictions durcies (P1-P5) : frontière de capacité L₁ (|X|^p + |Y|^p = R^p, p > 0 libre a priori ; P1), proximité L₁ et asymétrie Charge/Décharge χ > 0 (P2), profondeur continue Z ∈ [0, 5] (persistance et inertie de révision ; P3), primauté lexicographique de la valence sur X (+X faible, −Y fort ; P4), médiation instrumentale depuis Peur (+Y → Colère vs −Y → Dégoût ; P5).'
          ],
          img: 'assets/diagrams/taxonomie-affective-hero.svg',
          caption: 'Figure schématique · Cinq strates losanges concentriques en cône inversé.',
          notes: 'La taxonomie 5 couches s’explore directement en 2D et en 3D depuis l’onglet Taxonomie Affective.'
        },
        {
          num: '08',
          kicker: 'Planche 08 · Audit formel & Horizon V3',
          title: 'Vérification formelle sous Lean 4 (V1) et statut empirique (V3 = 0)',
          lead: 'Chaque théorème du noyau est compilé sous assistant de preuve et auditable librement.',
          points: [
            `V1 (Cohérence interne) : ${p.modules} modules ${p.prover} (${p.proverVer}), ${p.theorems} théorèmes substantiels / ${p.declarations} déclarations, ${p.sorry} sorry, ${p.tests} tests Python.`,
            'Archives publiques reproductibles : GitHub (FORMAL_AUDIT_PACK.md), Zenodo et OSF.',
            'Transparence V3 = 0 : aucune donnée humaine recueillie à ce jour ; appel ouvert aux protocoles expérimentaux.'
          ],
          img: 'assets/diagrams/planche-statut-epistemique.svg',
          caption: 'Partition épistémique en trois registres : V1 (Lean 4), V2 (théorie & P1-P5), V3 (horizon empirique).',
          notes: 'Mentionner FORMAL_AUDIT_PACK.md et les DOI Zenodo (24022794 Concept / 25551357 v3.0.0 pour l’article, 23833938 pour le compendium formel).'
        }
      ];
    }

    // English version
    return [
      {
        num: '01',
        kicker: `Plate 01 · Architecture ${p.manuscriptTag}`,
        title: 'CARTOGRAFFECT: A Hierarchical and Dimensional Architecture of Affective Experience',
        lead: 'Formal modeling linking prediction error signals, attentional budget allocation, and gradual stratification of affective processes in a unified geometry.',
        points: [
          'Author: Manuel Cabelguen, Ph.D. (clinical psychologist, independent researcher, Quebec).',
          `Canonical core: ${p.canonicalStates} states (Z ∈ {0, 1, 2}), continuous depth Z ∈ [0, 5], and ${p.predictions} falsifiable predictions P1-P5.`,
          `Epistemic status: V1 formal consistency verified in ${p.prover} ${p.proverVer} (${p.theorems} th., ${p.sorry} sorry), V2 theoretical framework, zero clinical dataset yet.`
        ],
        img: 'assets/diagrams/boussole-interieure.svg',
        caption: 'Schematic figure · Nested Manhattan diamond vector compass (Z=2..5).',
        notes: 'Frame the scope upfront: a formalized theoretical architecture.'
      },
      {
        num: '02',
        kicker: 'Plate 02 · Epistemological Anchors',
        title: 'Epistemological Anchors: From Philosophical Tradition to Active Inference',
        lead: 'Conceptual lineage connecting the naturalistic analysis of affects in Spinoza and Descartes to modern predictive processing.',
        points: [
          'Baruch Spinoza (1677): examine affects as regular geometric properties of human nature.',
          'René Descartes (1649): regulate bodily arousal before motor execution to re-orient adaptive responses.',
          'Active Inference (Friston, 2010): variational minimization of free energy across hierarchical predictions.'
        ],
        img: 'assets/diagrams/origines-spinoza-descartes.svg',
        caption: 'Conceptual lineage from Spinoza (1677) and Descartes (1649) to Active Inference (Friston, 2010).',
        notes: 'Bridge classical philosophy of emotion with modern predictive-coding mechanics.'
      },
      {
        num: '03',
        kicker: 'Plate 03 · Functional Triad & Predictive Engine',
        title: 'Functional Triad (Affect, Emotion, Feeling) and the Predictive Engine',
        lead: 'Structural distinction between raw prediction mismatch (affect), fast action policy selection (emotion), and extended reflective integration (feeling).',
        points: [
          '1. Affect (Z=0 → Z=1): mismatch signal between top-down prediction and bottom-up sensory evidence.',
          '2. Emotion (Z=2): fast policy choice on the canonical ring across a hysteresis threshold.',
          '3. Feeling (Z=3..5): reflective, relational, and trait-level integration via A/C gradients.'
        ],
        img: 'assets/diagrams/moteur-predictif-hero.svg',
        caption: 'Three coupled functional interfaces around a hysteresis threshold ring.',
        notes: 'Highlight the hysteresis ring: sub-threshold noise does not pull the agent out of Wake (0,0,0).'
      },
      {
        num: '04',
        kicker: 'Plate 04 · Axes Y, X & Mobilization',
        title: 'Instrumental Controllability Y, Revisability X, and Transversal Mobilization',
        lead: 'v3.0 decouples perceived instrumental control from physiological arousal, restoring semantic symmetry on Y−.',
        points: [
          'X Axis (Epistemic revisability): Adjust expectations (+X) vs Hold expectations firm (−X); valence emerges in the Matrix via lexicographic primacy on X.',
          'Y Axis (Strict instrumental controllability): Act (+Y) vs Accommodate under objective limits (−Y).',
          'Lived activation (transversal allostatic mobilization): qualifies the trajectory’s mobilization amplitude (arising from transition speed and precision on ascending errors), without forming an extra spatial coordinate or formal channel.'
        ],
        img: 'assets/diagrams/deux-leviers-xy.svg',
        caption: 'Schematic figure · Orthogonal intersection of instrumental controllability Y and expectation flexibility X.',
        notes: 'Explain the distinction between strict instrumental controllability Y and transversal allostatic mobilization.'
      },
      {
        num: '05',
        kicker: 'Plate 05 · Canonical Z = 2 Crown',
        title: 'L₁ Manhattan Crown Law and Primary Prototypes on Z = 2',
        lead: 'Select any node on the diamond to inspect its exact coordinate, Rolls (2005, 2014, 2025) contingency, and piecewise antagonist.',
        points: [
          'L₁ attentional budget: |X| + |Y| = 2Z − 2, giving N(Z) = 8(Z − 1) positions per crown (for Z ≥ 2).',
          'Exact piecewise antagonist: (−X, −Y, Z) when XY = 0; (−sgn(X)|Y|, −sgn(Y)|X|, Z) when XY ≠ 0.',
          'Select any prototype on the right to verify symmetric pairs live.'
        ],
        interactiveCompass: true,
        caption: 'Interactive Z=2 vector compass · Select any of the 8 nodes to inspect its reading & antagonist.',
        notes: 'Note how XY=0 preserves axial direction while XY≠0 swaps magnitudes and flips both signs.'
      },
      {
        num: '06',
        kicker: 'Plate 06 · Vertical Dynamics & Polar Asymmetry',
        title: 'Stepwise Vertical Dynamics and Charge/Discharge Asymmetry',
        lead: 'Depth evolves in unit steps with a single recovery shortcut, and negative Charge poles differ structurally from positive Discharge poles.',
        points: [
          'Vertical transitions: ΔZ ∈ {−1, 0, +1} with a single downward short-circuit 2 → 0 bypassing Surprise (Z=1).',
          'Charge/Discharge asymmetry (P2): axial instability (χ > 0) applies exclusively to negative Charge poles (Fear, Sadness).',
          'Positive Discharge poles (Joy, Courage) relax straight back toward Wake Point (0,0,0).'
        ],
        img: 'assets/diagrams/planche-dynamique-verticale.svg',
        caption: 'Schematic figure · Three stacked diamond tiers, 2→0 bypass arc, and polar asymmetry.',
        notes: 'Clarify why Fear and Sadness can destabilize diagonally while Joy and Courage settle smoothly.'
      },
      {
        num: '07',
        kicker: 'Plate 07 · 5-Layer Taxonomy & Predictions P1-P5',
        title: '5-Layer Taxonomy (Z ∈ [0, 5]), 17 Subsectors, and Predictions P1-P5',
        lead: 'The architecture deploys 246 states (Path B) across 5 hierarchical layers while specifying five concrete predictions for empirical falsification.',
        points: [
          'Canonical core: Z ∈ {0, 1, 2} (11 states) inside continuous depth Z ∈ [0, 5].',
          '5-layer taxonomy: 6 central operators and 120 antagonist pairs across 17 functional subsectors.',
          'Hardened predictions P1-P5: L₁ capacity frontier (|X|^p + |Y|^p = R^p, free p > 0 a priori; P1), L₁ proximity and Charge/Discharge asymmetry χ > 0 (P2), continuous depth Z ∈ [0, 5] (persistence and revision inertia; P3), lexicographic valence primacy on X (weak +X, strong −Y; P4), instrumental mediation from Fear (+Y → Anger vs −Y → Disgust; P5).'
        ],
        img: 'assets/diagrams/taxonomie-affective-hero.svg',
        caption: 'Schematic figure · Five concentric Manhattan diamond terraces in inverted depth.',
        notes: 'Explore the 5-layer taxonomy in both 2D and 3D in the Affective Taxonomy view.'
      },
      {
        num: '08',
        kicker: 'Plate 08 · Formal Verification & V3 Horizon',
        title: 'Formal Verification in Lean 4 (V1) and Empirical Status (V3 = 0)',
        lead: 'All core theorems compile cleanly in Lean 4 with zero sorry and are openly auditable.',
        points: [
          `V1 (Formal consistency): ${p.modules} ${p.prover} (${p.proverVer}) modules, ${p.theorems} substantial theorems / ${p.declarations} declarations, ${p.sorry} sorry, ${p.tests} Python tests.`,
          'Reproducible public archives: GitHub (FORMAL_AUDIT_PACK.md), Zenodo, and OSF.',
          'V3 = 0 transparency: zero human or clinical data gathered yet; open invitation for experimental validation.'
        ],
        img: 'assets/diagrams/planche-statut-epistemique.svg',
        caption: 'Three-register epistemic partition: V1 (Lean 4), V2 (theory & P1-P5), V3 (open empirical horizon).',
        notes: 'Point reviewers to FORMAL_AUDIT_PACK.md and Zenodo DOIs (24022794 Concept / 25551357 v3.0.0 paper, 23833938 formal compendium).'
      }
    ];
  }

  function getSchematicPlatesData() {
    const en = isEn();
    const p = getPayload();
    return {
      filters: [
        { id: 'all', label: en ? 'All (4)' : 'Toutes (4)' },
        { id: 'circuit', label: en ? 'I · Circuit' : 'I · Circuit' },
        { id: 'compass', label: en ? 'II · L₁ & Rolls' : 'II · L₁ & Rolls' },
        { id: 'dynamics', label: en ? 'III · Vertical & χ' : 'III · Dynamique' },
        { id: 'epistemic', label: en ? 'IV · V1 / V2 / V3' : 'IV · V1 / V2 / V3' }
      ],
      plate1: {
        kicker: en ? 'Plate I · Affective Circuit (Z = 0..5)' : 'Planche I · Circuit affectif (Z = 0..5)',
        title: en ? 'Functional Chain: From Wake Point (Z = 0) to Differentiated Strata (Z = 2..5)' : 'Chaîne fonctionnelle : du Point de Veille (Z = 0) aux strates différenciées (Z = 2..5)',
        img: 'assets/diagrams/planche-circuit-affectif.svg',
        alt: en
          ? 'Horizontal vector schematic showing Wake point (Z=0), prediction error mismatch (Z=1), orthogonal X/Y engine operators, ascending Manhattan diamonds (Z=2..5), and recursive feedback arc'
          : 'Schéma vectoriel horizontal montrant le Point de Veille (Z=0), l’écart de prédiction (Z=1), les opérateurs orthogonaux X/Y, les strates losanges (Z=2..5) et la boucle récursive',
        caption: en
          ? 'Select each formal marker to inspect its functional role in the circuit.'
          : 'Sélectionnez chaque repère pour lire son rôle fonctionnel exact dans le circuit.',
        hotspots: [
          {
            id: 'h1',
            btn: en ? '01 · Wake (0,0,0)' : '01 · Veille (0,0,0)',
            kicker: en ? 'Z = 0 · Basal Equilibrium' : 'Z = 0 · Attracteur basal',
            title: en ? 'Point de Veille (0,0,0): Basal Homeostatic Equilibrium' : 'Point de Veille (0,0,0) : Équilibre homéostatique basal',
            desc: en
              ? 'Predictions align with interoceptive and external sensory signals below the hysteresis threshold. Energy stays minimal; no emotion is mobilized.'
              : 'Les prédictions correspondent aux signaux sensoriels en deçà du seuil d’hystérésis. Aucune émotion n’est déclenchée : le système reste au repos vigilant.',
            link: 'moteur-predictif.html',
            linkLabel: en ? 'Inspect threshold in Predictive Engine →' : 'Voir le seuil dans le Moteur Prédictif →'
          },
          {
            id: 'h2',
            btn: en ? '02 · Surprise (0,0,1)' : '02 · Surprise (0,0,1)',
            kicker: en ? 'Z = 1 · Prediction Mismatch' : 'Z = 1 · Écart de prédiction',
            title: en ? 'Surprise (0,0,1): Precision-Weighted Prediction Error Signal' : 'Surprise (0,0,1) : Signal d’écart de prédiction pondéré par la précision',
            desc: en
              ? 'An unexpected event crosses the hysteresis ring. Precision-weighted error surges, interrupting automatic habits and mobilizing attention.'
              : 'Un imprévu franchit le seuil d’hystérésis. L’erreur de prédiction pondérée par sa précision interrompt le pilote automatique et mobilise l’attention.',
            link: 'voyage.html',
            linkLabel: en ? 'Experience Z=0 → Z=1 in Affect Mapping →' : 'Vivre Z=0 → Z=1 dans Cartographie des affects →'
          },
          {
            id: 'h3',
            btn: en ? '03 · Axes X & Y' : '03 · Axes X & Y',
            kicker: en ? 'Z = 2 · Anticipation & Orthogonal Axes' : 'Z = 2 · Anticipation & Axes orthogonaux',
            title: en ? 'Anticipation (0,0,2): Orthogonal Arbitration (X, Y) & Transversal Mobilization' : 'Anticipation (0,0,2) : Arbitrage (X, Y) et mobilisation transversale',
            desc: en
              ? 'Attention bifurcates across X (Adjust +X vs Hold −X expectations) and Y (Act +Y vs Accommodate −Y), while lived activation transversally qualifies allostatic mobilization without forming an extra coordinate or channel.'
              : 'L’évaluation arbitre entre X (Ajuster +X vs Tenir −X) et Y (Agir +Y vs Laisser −Y), avec un budget L₁ |X|+|Y|=2Z−2, tandis que l’activation vécue qualifie transversalement l’amplitude de mobilisation allostatique sans constituer de canal supplémentaire.',
            link: 'noyau-affectif.html',
            linkLabel: en ? 'Open Affective Core (X,Y,Z) →' : 'Ouvrir le Noyau Affectif (X,Y,Z) →'
          },
          {
            id: 'h4',
            btn: en ? '04 · Strata Z=2..5' : '04 · Strates Z=2..5',
            kicker: en ? 'Continuous Depth Z ∈ [0, 5]' : 'Profondeur continue Z ∈ [0, 5]',
            title: en ? '5-Layer Taxonomy (Z ∈ [0, 5], 17 Functional Subsectors)' : 'Taxonomie à 5 couches (Z ∈ [0, 5], 17 sous-secteurs)',
            desc: en
              ? 'The 5-layer taxonomy deploys 246 states (Path B) across 17 functional subsectors up to Z=5 (enduring dispositions), explorable in 2D and 3D.'
              : 'La taxonomie à 5 couches déploie 246 états (Voie B) sur 17 sous-secteurs fonctionnels jusqu’à Z=5 (dispositions durables), explorables en 2D et 3D.',
            link: 'taxonomie-affective.html',
            linkLabel: en ? 'Open Taxonomy (2D / 3D) →' : 'Ouvrir la Taxonomie (2D / 3D) →'
          }
        ]
      },
      plate2: {
        kicker: en ? 'Plate II · L₁ Crown & Rolls Bijection (2005, 2014, 2025)' : 'Planche II · Couronne L₁ & Bijection de Rolls (2005, 2014, 2025)',
        title: en ? 'Canonical Prototypes (Z = 2), Rolls Contingencies, and Piecewise Antagonist' : 'Prototypes canoniques (Z = 2), contingences de Rolls et antagoniste par morceaux',
        img: 'assets/diagrams/planche-couronne-rolls.svg',
        alt: en
          ? 'Top-down vector schematic of the Z=2 Manhattan diamond partitioned into the four Rolls (2005, 2014, 2025) 2x2 reinforcement quadrants with eight prototype nodes'
          : 'Schéma vectoriel vu du dessus de la couronne losange Z=2 partitionnée en quatre quadrants de renforçateurs de Rolls (2005, 2014, 2025) avec huit prototypes',
        caption: en
          ? 'Select any prototype below to inspect its X/Y/A reading, Rolls (2005, 2014, 2025) contingency, and piecewise antagonist.'
          : 'Sélectionnez un prototype ci-dessous pour afficher sa lecture X/Y/A, la contingence Rolls (2005, 2014, 2025) et son antagoniste.'
      },
      plate3: {
        kicker: en ? 'Plate III · Vertical Dynamics & Asymmetry' : 'Planche III · Dynamique verticale & Asymétrie',
        title: en ? 'Vertical Transitions ΔZ ∈ {−1, 0, +1}, 2 → 0 Shortcut, and Axial Instability χ' : 'Transitions verticales ΔZ ∈ {−1, 0, +1}, court-circuit 2 → 0 et instabilité axiale χ',
        img: 'assets/diagrams/planche-dynamique-verticale.svg',
        alt: en
          ? 'Isometric vector schematic showing stepwise vertical transitions, 2-to-0 bypass arc, and polar asymmetry chi > 0 on Charge poles'
          : 'Schéma vectoriel isométrique montrant les transitions pas-à-pas, le court-circuit 2→0 et l’asymétrie polaire χ > 0 sur les pôles de Charge',
        rows: en
          ? [
              ['Stepwise Transitions', 'Unit steps ΔZ ∈ {−1, 0, +1} plus single downward shortcut 2 → 0 bypassing Surprise (Z=1).'],
              ['Charge Poles (P2)', 'Fear (−2,0,2) and Sadness (0,−2,2) carry axial instability (χ > 0) and may pivot diagonally.'],
              ['Discharge Poles', 'Joy (0,+2,2) and Courage (+2,0,2) relax smoothly back to Wake (0,0,0) without χ instability.'],
              ['Scope & Layers', 'Canonical core: Z ∈ {0,1,2} (11 states); 5-layer taxonomy across Z ∈ [0,5] (246 states, Path B).']
            ]
          : [
              ['Transitions pas-à-pas', 'Dynamique pas-à-pas ΔZ ∈ {−1, 0, +1} et court-circuit descendant unique 2 → 0 contournant la Surprise (Z=1).'],
              ['Pôles de Charge (P2)', 'Peur (−2,0,2) et Tristesse (0,−2,2) portent seuls une instabilité axiale (χ > 0) pouvant bifurquer en diagonale.'],
              ['Pôles de Décharge', 'Joie (0,+2,2) et Courage (+2,0,2) relaxent directement vers le Point de Veille (0,0,0) sans instabilité χ.'],
              ['Périmètre 5 couches', 'Cœur canonique : Z ∈ {0,1,2} (11 états) ; taxonomie sur Z ∈ [0, 5] (246 états Voie B en 2D/3D).']
            ]
      },
      plate4: {
        kicker: en ? 'Plate IV · Epistemic Status (V1 / V2 / V3)' : 'Planche IV · Statut épistémique (V1 / V2 / V3)',
        title: en ? 'Epistemic Partition: Formal Consistency V1, Theoretical Framework V2, and Corroboration V3' : 'Partition épistémique : cohérence formelle V1, cadre théorique V2 et corroboration V3',
        img: 'assets/diagrams/planche-statut-epistemique.svg',
        alt: en
          ? 'Three-panel vector triptych presenting V1 formal Lean 4 consistency, V2 theoretical framework P1-P5, and V3 open empirical horizon'
          : 'Triptyque vectoriel présentant V1 cohérence formelle Lean 4, V2 cadre théorique P1-P5 et V3 horizon empirique ouvert',
        v1Title: `${p.theorems} ${en ? 'theorems' : 'théorèmes'} (${p.prover})`,
        v1Text: en
          ? `${p.modules} normative modules (${p.prover} ${p.proverVer}, ${p.declarations} exported declarations, ${p.pillars} pillar theorems, ${p.sorry} sorry) + ${p.tests} Python unit tests. Guarantees internal consistency only.`
          : `${p.modules} modules normatifs (${p.prover} ${p.proverVer}, ${p.declarations} déclarations exportées, ${p.pillars} théorèmes piliers, ${p.sorry} sorry) + ${p.tests} tests unitaires Python. Garantit uniquement la cohérence interne.`,
        v2Title: `${p.predictions} ${en ? 'predictions P1-P5' : 'prédictions P1-P5'}`,
        v2Text: en
          ? `Architectural model ${p.manuscriptTag} (${p.canonicalStates} canonical states across Z ∈ [0, 5]; compendium ${p.tag}) with 5 falsifiable hypotheses ready for behavioral & psychophysiological testing.`
          : `Modèle théorique ${p.manuscriptTag} (${p.canonicalStates} états canoniques dans Z ∈ [0, 5] ; compendium ${p.tag}) accompagné de 5 prédictions falsifiables prêtes pour des protocoles expérimentaux.`,
        v3Title: 'V3 = 0',
        v3Text: en
          ? '0 human dataset collected at this stage: experimental protocols ahead.'
          : '0 donnée humaine recueillie à ce stade : protocoles expérimentaux à conduire.'
      }
    };
  }

  // =========================================================================
  // STATE & INITIALIZATION
  // =========================================================================
  const state = {
    viewMode: 'all', // 'all' | 'focus'
    activeTab: 'presentation', // 'presentation' | 'planches'
    // Slide deck
    slideIdx: 0,
    deckMode: 'slide', // 'slide' | 'grid'
    selectedProtoId: 'Joie',
    // Schematic plates
    plateFilter: 'all',
    hotspotIdx: 0,
    rollsProtoId: 'Joie',
    // Lightbox trigger restore focus
    lastFocusedEl: null
  };

  // =========================================================================
  // RENDER STATIC LABELS & VIEW SWITCHING
  // =========================================================================
  function applyStaticLabels() {
    const dict = getStaticDictionary();
    document.querySelectorAll('[data-syn-i18n]').forEach((el) => {
      const key = el.getAttribute('data-syn-i18n');
      if (!key || !(key in dict)) return;
      if (key.endsWith('_html')) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });
  }

  function updateSectionVisibility() {
    const sections = ['presentation', 'planches'];
    sections.forEach((id) => {
      const sec = document.getElementById(id);
      if (!sec) return;
      const show = state.viewMode === 'all' || state.activeTab === id;
      sec.classList.toggle('is-hidden-by-filter', !show);
    });
    document.querySelectorAll('[data-syn-tab]').forEach((btn) => {
      btn.classList.toggle('is-active', btn.getAttribute('data-syn-tab') === state.activeTab);
    });
    const allBtn = document.getElementById('synViewAllBtn');
    const focusBtn = document.getElementById('synViewFocusBtn');
    if (allBtn) allBtn.classList.toggle('is-active', state.viewMode === 'all');
    if (focusBtn) focusBtn.classList.toggle('is-active', state.viewMode === 'focus');
  }

  // =========================================================================
  // SECTION 1 : PRÉSENTATION THÉORIQUE (8 PLANCHES)
  // =========================================================================
  function renderInteractiveCompassSVG() {
    const protos = getPrototypes();
    const selected = protos.find((p) => p.id === state.selectedProtoId) || protos[0];
    const en = isEn();

    const nodesHtml = protos.map((pt) => {
      const active = pt.id === selected.id;
      const r = active ? 13 : 9.5;
      const labelDx = pt.svgX === 0 ? 0 : (pt.svgX > 0 ? 15 : -15);
      const labelDy = pt.svgY === 0 ? -15 : (pt.svgY > 0 ? 22 : -15);
      const anchor = pt.svgX === 0 ? 'middle' : (pt.svgX > 0 ? 'start' : 'end');
      return `
        <g class="syn-proto-node" data-slide-proto="${escHtml(pt.id)}" role="button" tabindex="0" aria-label="${escHtml(pt.name)} ${escHtml(pt.coord)}">
          ${active ? `<circle cx="${pt.svgX}" cy="${pt.svgY}" r="19" fill="none" stroke="${pt.color}" stroke-width="2" stroke-dasharray="3 2"/>` : ''}
          <circle cx="${pt.svgX}" cy="${pt.svgY}" r="${r}" fill="${pt.color}" stroke="#ffffff" stroke-width="2.2"/>
          <text x="${pt.svgX + labelDx}" y="${pt.svgY + labelDy}" text-anchor="${anchor}" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="${active ? '#0f172a' : '#334155'}" paint-order="stroke" stroke="#ffffff" stroke-width="3">${escHtml(pt.id === 'Degout' ? 'Dégoût' : (pt.id === 'Colere' ? 'Colère' : (pt.id === 'Desir' ? 'Désir' : pt.id)))}</text>
        </g>`;
    }).join('');

    return `
      <div class="syn-mini-compass-wrap">
        <svg viewBox="-165 -140 330 280" class="syn-mini-compass-svg" role="img" aria-label="${en ? 'Interactive Z=2 L1 diamond' : 'Losange L1 interactif Z=2'}">
          <line x1="-118" y1="0" x2="118" y2="0" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>
          <line x1="0" y1="-118" x2="0" y2="118" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4 3"/>
          <polygon points="0,-96 96,0 0,96 -96,0" fill="rgba(67,56,202,0.04)" stroke="#059669" stroke-width="2.2"/>
          <rect x="-34" y="-10" width="68" height="20" rx="10" fill="#4338ca" stroke="#ffffff" stroke-width="1.8"/>
          <text x="0" y="3" text-anchor="middle" fill="#ffffff" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700">Z=2 (0,0,2)</text>
          ${nodesHtml}
        </svg>
        <div class="syn-proto-readout">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;margin-bottom:0.25rem;">
            <strong style="color:${selected.color};font-size:0.9rem;">${escHtml(selected.name)}</strong>
            <code style="font-family:'JetBrains Mono',monospace;font-size:0.74rem;color:#3730a3;background:#eef2ff;padding:0.1rem 0.45rem;border-radius:0.4rem;">${escHtml(selected.coord)}</code>
          </div>
          <div style="font-size:0.77rem;color:#334155;">${escHtml(selected.axisReading)}</div>
          <div style="font-size:0.75rem;color:#475569;margin-top:0.25rem;"><strong>${en ? 'Antagonist:' : 'Antagoniste :'}</strong> ${escHtml(selected.antagonist)}</div>
        </div>
      </div>`;
  }

  function renderDeck() {
    const slides = getSlides();
    const en = isEn();
    const cur = slides[state.slideIdx] || slides[0];

    const counterEl = document.getElementById('synDeckCounter');
    if (counterEl) counterEl.textContent = `${cur.num} / 0${slides.length}`;

    const modeSlideBtn = document.getElementById('synDeckModeSlide');
    const modeGridBtn = document.getElementById('synDeckModeGrid');
    if (modeSlideBtn) modeSlideBtn.classList.toggle('syn-btn--active', state.deckMode === 'slide');
    if (modeGridBtn) modeGridBtn.classList.toggle('syn-btn--active', state.deckMode === 'grid');

    const stageEl = document.getElementById('synSlideStage');
    const gridEl = document.getElementById('synDeckOverview');
    const footerEl = document.getElementById('synDeckFooter');
    const notesEl = document.getElementById('synDeckNotesBox');

    if (state.deckMode === 'grid') {
      if (stageEl) stageEl.hidden = true;
      if (footerEl) footerEl.hidden = true;
      if (notesEl) notesEl.hidden = true;
      if (gridEl) {
        gridEl.hidden = false;
        gridEl.innerHTML = slides.map((s, idx) => `
          <button type="button" class="syn-thumb-card ${idx === state.slideIdx ? 'is-active' : ''}" data-slide-jump="${idx}">
            <img src="${escHtml(s.img || 'assets/diagrams/planche-couronne-rolls.svg')}" alt="${escHtml(s.title)}" loading="lazy">
            <span class="syn-thumb-card__num">${escHtml(s.num)} / 0${slides.length}</span>
            <span class="syn-thumb-card__title">${escHtml(s.title)}</span>
          </button>`).join('');
      }
      return;
    }

    if (gridEl) gridEl.hidden = true;
    if (stageEl) stageEl.hidden = false;
    if (footerEl) footerEl.hidden = false;
    if (notesEl) notesEl.hidden = false;

    if (stageEl) {
      const rightCol = cur.interactiveCompass
        ? renderInteractiveCompassSVG()
        : `<img src="${escHtml(cur.img)}" alt="${escHtml(cur.title)}" loading="lazy">`;

      stageEl.innerHTML = `
        <div class="syn-slide-grid">
          <div>
            <div class="syn-slide-kicker">${escHtml(cur.kicker)}</div>
            <h3 class="syn-slide-heading">${escHtml(cur.title)}</h3>
            <p class="syn-slide-lead">${escHtml(cur.lead)}</p>
            <ul class="syn-slide-points">
              ${cur.points.map((pt, i) => `
                <li>
                  <span class="syn-slide-point-num">0${i + 1}</span>
                  <span>${escHtml(pt)}</span>
                </li>`).join('')}
            </ul>
          </div>
          <div class="syn-slide-visual">
            ${rightCol}
            <div class="syn-slide-caption">${escHtml(cur.caption)}</div>
          </div>
        </div>`;
    }

    const dotsEl = document.getElementById('synSlideDots');
    if (dotsEl) {
      dotsEl.innerHTML = slides.map((s, idx) => `
        <button type="button" class="syn-slide-dot ${idx === state.slideIdx ? 'is-active' : ''}" data-slide-jump="${idx}" aria-label="${en ? 'Slide' : 'Planche'} ${s.num}">${s.num}</button>`).join('');
    }

    const prevBtn = document.getElementById('synSlidePrev');
    const nextBtn = document.getElementById('synSlideNext');
    if (prevBtn) {
      prevBtn.disabled = state.slideIdx === 0;
      prevBtn.textContent = en ? '← Previous' : '← Précédente';
    }
    if (nextBtn) {
      nextBtn.disabled = state.slideIdx === slides.length - 1;
      nextBtn.textContent = en ? 'Next →' : 'Suivante →';
    }

    const notesSummary = document.getElementById('synNotesSummary');
    const notesBody = document.getElementById('synNotesBody');
    if (notesSummary) notesSummary.textContent = en ? 'Presenter notes & methodological context' : 'Notes de présentation & repères méthodologiques';
    if (notesBody) notesBody.textContent = cur.notes;
  }

  // =========================================================================
  // SECTION 3 : 4 PLANCHES SCHÉMATIQUES ANNOTÉES
  // =========================================================================
  function renderSchematicPlates() {
    const data = getSchematicPlatesData();
    const protos = getPrototypes();
    const en = isEn();

    const filterBar = document.getElementById('synInfoFilters');
    if (filterBar) {
      filterBar.innerHTML = data.filters.map((f) => `
        <button type="button" class="syn-mode-btn ${state.plateFilter === f.id ? 'is-active' : ''}" data-info-filter="${escHtml(f.id)}">${escHtml(f.label)}</button>`).join('');
    }

    document.querySelectorAll('.syn-info-plate').forEach((plate) => {
      const cat = plate.getAttribute('data-info-cat');
      const hidden = state.plateFilter !== 'all' && state.plateFilter !== cat;
      plate.classList.toggle('is-filtered-out', hidden);
    });

    // Plate 1
    const p1 = document.getElementById('synPlate1');
    if (p1) {
      const hs = data.plate1.hotspots;
      const curHs = hs[state.hotspotIdx] || hs[0];
      p1.innerHTML = `
        <div class="syn-info-plate__header">
          <div>
            <div class="syn-section-kicker">${escHtml(data.plate1.kicker)}</div>
            <h3 style="margin:0;font-family:'Outfit',sans-serif;font-size:1.15rem;font-weight:800;color:#0f172a;">${escHtml(data.plate1.title)}</h3>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="syn-btn syn-btn--sm" data-lightbox-img="${escHtml(data.plate1.img)}" data-lightbox-title="${escHtml(data.plate1.title)}" data-lightbox-cap="${escHtml(data.plate1.caption)}">${en ? 'Zoom Plate' : 'Agrandir'}</button>
          </div>
        </div>
        <div class="syn-info-plate__body syn-info-plate__body--split">
          <figure class="syn-info-figure">
            <img src="${escHtml(data.plate1.img)}" alt="${escHtml(data.plate1.alt)}" loading="lazy">
          </figure>
          <div>
            <p style="font-size:0.8rem;color:#475569;margin:0 0 0.65rem;">${escHtml(data.plate1.caption)}</p>
            <div class="syn-hotspot-bar">
              ${hs.map((h, i) => `
                <button type="button" class="syn-hotspot-btn ${i === state.hotspotIdx ? 'is-active' : ''}" data-hotspot-idx="${i}">${escHtml(h.btn)}</button>`).join('')}
            </div>
            <div class="syn-detail-panel">
              <div class="syn-detail-panel__kicker">${escHtml(curHs.kicker)}</div>
              <h4 class="syn-detail-panel__title">${escHtml(curHs.title)}</h4>
              <p class="syn-detail-panel__desc">${escHtml(curHs.desc)}</p>
              <div style="margin-top:0.75rem;">
                <a href="${escHtml(curHs.link)}" class="syn-btn syn-btn--sm syn-btn--primary">${escHtml(curHs.linkLabel)}</a>
              </div>
            </div>
          </div>
        </div>`;
    }

    // Plate 2
    const p2 = document.getElementById('synPlate2');
    if (p2) {
      const activeProto = protos.find((pr) => pr.id === state.rollsProtoId) || protos[0];
      p2.innerHTML = `
        <div class="syn-info-plate__header">
          <div>
            <div class="syn-section-kicker">${escHtml(data.plate2.kicker)}</div>
            <h3 style="margin:0;font-family:'Outfit',sans-serif;font-size:1.15rem;font-weight:800;color:#0f172a;">${escHtml(data.plate2.title)}</h3>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="syn-btn syn-btn--sm" data-lightbox-img="${escHtml(data.plate2.img)}" data-lightbox-title="${escHtml(data.plate2.title)}" data-lightbox-cap="${escHtml(data.plate2.caption)}">${en ? 'Zoom Plate' : 'Agrandir'}</button>
          </div>
        </div>
        <div class="syn-info-plate__body syn-info-plate__body--split">
          <figure class="syn-info-figure">
            <img src="${escHtml(data.plate2.img)}" alt="${escHtml(data.plate2.alt)}" loading="lazy">
          </figure>
          <div>
            <p style="font-size:0.8rem;color:#475569;margin:0 0 0.65rem;">${escHtml(data.plate2.caption)}</p>
            <div class="syn-hotspot-bar">
              ${protos.map((pr) => `
                <button type="button" class="syn-hotspot-btn ${pr.id === activeProto.id ? 'is-active' : ''}" data-rolls-proto="${escHtml(pr.id)}">${escHtml(pr.id === 'Degout' ? 'Dégoût' : (pr.id === 'Colere' ? 'Colère' : (pr.id === 'Desir' ? 'Désir' : pr.id)))}</button>`).join('')}
            </div>
            <div class="syn-detail-panel">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
                <span class="syn-detail-panel__kicker" style="color:${activeProto.color};">${escHtml(activeProto.axisType)}</span>
                <code style="font-family:'JetBrains Mono',monospace;font-size:0.75rem;color:#3730a3;background:#eef2ff;padding:0.15rem 0.48rem;border-radius:0.45rem;">${escHtml(activeProto.coord)}</code>
              </div>
              <h4 class="syn-detail-panel__title">${escHtml(activeProto.name)}</h4>
              <p class="syn-detail-panel__desc"><strong>Rolls (2005, 2014, 2025) :</strong> ${escHtml(activeProto.rolls)}</p>
              <p class="syn-detail-panel__desc" style="margin-top:0.35rem;"><strong>${en ? 'Axes (X, Y) & Mobilization:' : 'Axes (X, Y) & Mobilisation :'}</strong> ${escHtml(activeProto.axisReading)}</p>
              <p class="syn-detail-panel__desc" style="margin-top:0.35rem;"><strong>${en ? 'Piecewise Antagonist:' : 'Antagoniste par morceaux :'}</strong> ${escHtml(activeProto.antagonist)}</p>
              <p class="syn-detail-panel__desc" style="margin-top:0.35rem;"><strong>${en ? 'Polar Dynamics:' : 'Dynamique polaire :'}</strong> ${escHtml(activeProto.polarDynamics)}</p>
            </div>
          </div>
        </div>`;
    }

    // Plate 3
    const p3 = document.getElementById('synPlate3');
    if (p3) {
      p3.innerHTML = `
        <div class="syn-info-plate__header">
          <div>
            <div class="syn-section-kicker">${escHtml(data.plate3.kicker)}</div>
            <h3 style="margin:0;font-family:'Outfit',sans-serif;font-size:1.15rem;font-weight:800;color:#0f172a;">${escHtml(data.plate3.title)}</h3>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="syn-btn syn-btn--sm" data-lightbox-img="${escHtml(data.plate3.img)}" data-lightbox-title="${escHtml(data.plate3.title)}" data-lightbox-cap="${escHtml(data.plate3.title)}">${en ? 'Zoom Plate' : 'Agrandir'}</button>
          </div>
        </div>
        <div class="syn-info-plate__body syn-info-plate__body--split">
          <figure class="syn-info-figure">
            <img src="${escHtml(data.plate3.img)}" alt="${escHtml(data.plate3.alt)}" loading="lazy">
          </figure>
          <div style="overflow-x:auto;">
            <table class="syn-table-compact">
              <thead>
                <tr>
                  <th>${en ? 'Architectural Rule' : 'Règle architecturale'}</th>
                  <th>${en ? 'Canonical Specification (v3.0)' : 'Spécification canonique (v3.0)'}</th>
                </tr>
              </thead>
              <tbody>
                ${data.plate3.rows.map((r) => `
                  <tr>
                    <td style="font-weight:700;color:#0f172a;white-space:nowrap;">${escHtml(r[0])}</td>
                    <td style="color:#334155;">${escHtml(r[1])}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </div>`;
    }

    // Plate 4
    const p4 = document.getElementById('synPlate4');
    if (p4) {
      p4.innerHTML = `
        <div class="syn-info-plate__header">
          <div>
            <div class="syn-section-kicker">${escHtml(data.plate4.kicker)}</div>
            <h3 style="margin:0;font-family:'Outfit',sans-serif;font-size:1.15rem;font-weight:800;color:#0f172a;">${escHtml(data.plate4.title)}</h3>
          </div>
          <div style="display:flex;gap:0.45rem;">
            <button type="button" class="syn-btn syn-btn--sm" data-lightbox-img="${escHtml(data.plate4.img)}" data-lightbox-title="${escHtml(data.plate4.title)}" data-lightbox-cap="${escHtml(data.plate4.title)}">${en ? 'Zoom Plate' : 'Agrandir'}</button>
          </div>
        </div>
        <div class="syn-info-plate__body">
          <figure class="syn-info-figure">
            <img src="${escHtml(data.plate4.img)}" alt="${escHtml(data.plate4.alt)}" loading="lazy" style="max-height:300px;">
          </figure>
          <div class="syn-triptych-cards">
            <div class="syn-ep-card">
              <div class="syn-ep-card__kicker">${en ? 'V1 · Formal Consistency' : 'V1 · Cohérence formelle'}</div>
              <div class="syn-ep-card__big">${escHtml(data.plate4.v1Title)}</div>
              <p class="syn-ep-card__text">${escHtml(data.plate4.v1Text)}</p>
            </div>
            <div class="syn-ep-card syn-ep-card--v2">
              <div class="syn-ep-card__kicker">${en ? 'V2 · Theoretical Scope' : 'V2 · Cadre théorique'}</div>
              <div class="syn-ep-card__big">${escHtml(data.plate4.v2Title)}</div>
              <p class="syn-ep-card__text">${escHtml(data.plate4.v2Text)}</p>
            </div>
            <div class="syn-ep-card syn-ep-card--v3">
              <div class="syn-ep-card__kicker">${en ? 'V3 · Empirical Testing' : 'V3 · Corroboration empirique'}</div>
              <div class="syn-ep-card__big">${escHtml(data.plate4.v3Title)}</div>
              <p class="syn-ep-card__text">${escHtml(data.plate4.v3Text)}</p>
            </div>
          </div>
        </div>`;
    }
  }

  // =========================================================================
  // LIGHTBOX MODAL
  // =========================================================================
  function openLightbox(src, title, caption, triggerEl) {
    const lb = document.getElementById('synLightbox');
    const lbImg = document.getElementById('synLightboxImg');
    const lbTitle = document.getElementById('synLightboxTitle');
    const lbCap = document.getElementById('synLightboxCaption');
    const closeBtn = document.getElementById('synLightboxClose');
    if (!lb || !lbImg) return;
    state.lastFocusedEl = triggerEl || document.activeElement;
    lbImg.setAttribute('src', src);
    lbImg.setAttribute('alt', title || '');
    if (lbTitle) lbTitle.textContent = title || '';
    if (lbCap) lbCap.textContent = caption || '';
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const lb = document.getElementById('synLightbox');
    if (!lb || !lb.classList.contains('is-open')) return;
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === 'function') {
      state.lastFocusedEl.focus();
    }
  }

  function renderAll() {
    applyStaticLabels();
    updateSectionVisibility();
    renderDeck();
    renderSchematicPlates();
  }

  // =========================================================================
  // EVENT BINDING
  // =========================================================================
  function bindEvents() {
    // Mode tabs & view switch
    document.querySelectorAll('[data-syn-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-syn-tab');
        if (!target) return;
        state.activeTab = target;
        updateSectionVisibility();
        const el = document.getElementById(target);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    const allBtn = document.getElementById('synViewAllBtn');
    const focusBtn = document.getElementById('synViewFocusBtn');
    if (allBtn) {
      allBtn.addEventListener('click', () => {
        state.viewMode = 'all';
        updateSectionVisibility();
      });
    }
    if (focusBtn) {
      focusBtn.addEventListener('click', () => {
        state.viewMode = 'focus';
        updateSectionVisibility();
      });
    }

    // Delegated clicks inside deck & schematic plates
    document.addEventListener('click', (e) => {
      const slideJump = e.target.closest('[data-slide-jump]');
      if (slideJump) {
        const idx = parseInt(slideJump.getAttribute('data-slide-jump'), 10);
        if (!isNaN(idx)) {
          state.slideIdx = idx;
          state.deckMode = 'slide';
          renderDeck();
        }
        return;
      }

      const protoNode = e.target.closest('[data-slide-proto]');
      if (protoNode) {
        state.selectedProtoId = protoNode.getAttribute('data-slide-proto');
        renderDeck();
        return;
      }

      const infoFilterBtn = e.target.closest('[data-info-filter]');
      if (infoFilterBtn) {
        state.plateFilter = infoFilterBtn.getAttribute('data-info-filter') || 'all';
        renderSchematicPlates();
        return;
      }

      const hotspotBtn = e.target.closest('[data-hotspot-idx]');
      if (hotspotBtn) {
        const idx = parseInt(hotspotBtn.getAttribute('data-hotspot-idx'), 10);
        if (!isNaN(idx)) {
          state.hotspotIdx = idx;
          renderSchematicPlates();
        }
        return;
      }

      const rollsBtn = e.target.closest('[data-rolls-proto]');
      if (rollsBtn) {
        state.rollsProtoId = rollsBtn.getAttribute('data-rolls-proto');
        renderSchematicPlates();
        return;
      }

      const lbTrigger = e.target.closest('[data-lightbox-img]');
      if (lbTrigger) {
        openLightbox(
          lbTrigger.getAttribute('data-lightbox-img'),
          lbTrigger.getAttribute('data-lightbox-title'),
          lbTrigger.getAttribute('data-lightbox-cap'),
          lbTrigger
        );
      }
    });

    // Slide deck controls
    const slidePrev = document.getElementById('synSlidePrev');
    const slideNext = document.getElementById('synSlideNext');
    const modeSlide = document.getElementById('synDeckModeSlide');
    const modeGrid = document.getElementById('synDeckModeGrid');
    const deckFs = document.getElementById('synDeckFsBtn');
    const deckPrint = document.getElementById('synDeckPrintBtn');

    if (slidePrev) {
      slidePrev.addEventListener('click', () => {
        if (state.slideIdx > 0) {
          state.slideIdx -= 1;
          renderDeck();
        }
      });
    }
    if (slideNext) {
      slideNext.addEventListener('click', () => {
        if (state.slideIdx < getSlides().length - 1) {
          state.slideIdx += 1;
          renderDeck();
        }
      });
    }
    if (modeSlide) {
      modeSlide.addEventListener('click', () => {
        state.deckMode = 'slide';
        renderDeck();
      });
    }
    if (modeGrid) {
      modeGrid.addEventListener('click', () => {
        state.deckMode = 'grid';
        renderDeck();
      });
    }
    if (deckFs) {
      deckFs.addEventListener('click', () => {
        const card = document.getElementById('synDeckCard');
        if (!card) return;
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (card.requestFullscreen) card.requestFullscreen().catch(() => {});
      });
    }
    if (deckPrint) {
      deckPrint.addEventListener('click', () => window.print());
    }

    // Keyboard navigation (Esc for lightbox, arrows for deck)
    document.addEventListener('keydown', (e) => {
      const lb = document.getElementById('synLightbox');
      if (lb && lb.classList.contains('is-open') && e.key === 'Escape') {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'Enter' || e.key === ' ') {
        const protoNode = e.target.closest('[data-slide-proto]');
        if (protoNode) {
          e.preventDefault();
          state.selectedProtoId = protoNode.getAttribute('data-slide-proto');
          renderDeck();
          return;
        }
      }
      const deckCard = document.getElementById('synDeckCard');
      if (deckCard && state.deckMode === 'slide' && (deckCard.contains(document.activeElement) || document.fullscreenElement === deckCard)) {
        if (e.key === 'ArrowLeft' && state.slideIdx > 0) {
          e.preventDefault();
          state.slideIdx -= 1;
          renderDeck();
        } else if (e.key === 'ArrowRight' && state.slideIdx < getSlides().length - 1) {
          e.preventDefault();
          state.slideIdx += 1;
          renderDeck();
        }
      }
    });

    const lbClose = document.getElementById('synLightboxClose');
    const lbBackdrop = document.getElementById('synLightbox');
    if (lbClose) lbClose.addEventListener('click', closeLightbox);
    if (lbBackdrop) {
      lbBackdrop.addEventListener('click', (e) => {
        if (e.target === lbBackdrop) closeLightbox();
      });
    }

    // Deep-link hash support (#presentation, #planches)
    function syncHashTab() {
      const hash = window.location.hash ? window.location.hash.slice(1) : '';
      if (['presentation', 'planches'].includes(hash)) {
        state.activeTab = hash;
        updateSectionVisibility();
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    const initHash = window.location.hash ? window.location.hash.slice(1) : '';
    if (['presentation', 'planches'].includes(initHash)) {
      state.activeTab = initHash;
    }

    window.addEventListener('hashchange', syncHashTab);
    window.addEventListener('cartograffect:lang-change', renderAll);
    window.addEventListener('cartograffect:payload-ready', renderAll);
  }

  function initScrollProgress() {
    const bar = document.getElementById('scrollProgressBar');
    if (!bar) return;
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    let ticking = false;
    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          ticking = false;
          update();
        });
      }
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderAll();
    initScrollProgress();
  });
})();
