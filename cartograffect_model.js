/**
 * CARTOGRAFFECT - Modèle Géométrique Officiel (Annexe exploratoire 176 états, parité 176/176 avec Cartograffect/Lexicon176.lean)
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * Manuel Cabelguen, Ph. D. en psychologie, psychologue clinicien • OPIC n° 1233199 (expression littéraire et graphique)
 * Compendium v3.0.0 — Noyau formel vérifié V1 sous Lean 4.35.0 (8 modules normatifs, 148 théorèmes substantiels / 169 déclarations, 0 sorry)
 * Discrétisation canonique : Z ∈ {0, 1, 2} (11 états) ; profondeur continue : Z ∈ [0, 5] ; pavage 176 (Z=0..7) = annexe exploratoire.
 * Arbitrage Option 1A : groupes fonctionnels neutres (sans rattachement de (-X, +Y) à Joie ni de (+X, -Y) à Tristesse).
 */

(function(root) {
    const CartograffectModel = {};

    // 8 Strates descriptives certifiées
    CartograffectModel.strata = [
        { z: 0, budget: 0, count: 1, name: "Point de Veille", operator: "Point de Veille", title: "Strate Z=0 : Point de Veille (0,0,0)", desc: "Origine structurale et attracteur d'équilibre homéostatique basal." },
        { z: 1, budget: 0, count: 1, name: "Surprise", operator: "Surprise", title: "Strate Z=1 : Opérateur Surprise (0,0,1)", desc: "Opérateur ascendant de rupture et de saillance perceptive sans déploiement spatial." },
        { z: 2, budget: 2, count: 8, name: "Affects Primaires", operator: "Anticipation", title: "Strate Z=2 : 8 Prototypes fondamentaux (|X|+|Y|=2)", desc: "Opérateur descendant d'Anticipation (0,0,2) et 8 prototypes (4 axiaux, 4 diagonaux)." },
        { z: 3, budget: 4, count: 16, name: "Émotions Réactives", operator: "Émoi", title: "Strate Z=3 : 16 Émotions réactives (|X|+|Y|=4)", desc: "Émoi central (0,0,3). Émotions rattachées à une cause inférée et son contexte immédiat." },
        { z: 4, budget: 6, count: 24, name: "Sentiments Réflexifs", operator: "Réserve", title: "Strate Z=4 : 24 Sentiments réflexifs (|X|+|Y|=6)", desc: "Réserve centrale (0,0,4). Modèles génératifs de second ordre soi/autrui et régulation relationnelle." },
        { z: 5, budget: 8, count: 32, name: "Orientations Durables", operator: "Recul", title: "Strate Z=5 : 32 Dispositions et humeurs (|X|+|Y|=8)", desc: "Recul central (0,0,5). Paramètres lents organisant l'inférence sur des horizons temporels étendus." },
        { z: 6, budget: 10, count: 40, name: "Identités Affectives", operator: "Saisissement", title: "Strate Z=6 : 40 Identités affectives (|X|+|Y|=10)", desc: "Saisissement central (0,0,6). Révisabilité du modèle de soi tenu pour invariant à travers les situations." },
        { z: 7, budget: 12, count: 48, name: "Sentiments Transcendantaux", operator: "Suspension", title: "Strate Z=7 : 48 Sentiments transcendantaux (|X|+|Y|=12)", desc: "Suspension centrale (0,0,7). Cadre ultime de signification à partir duquel toute évaluation est conduite." }
    ];

    // Répertoire exhaustif des 176 positions (Z=0 à Z=7)
    CartograffectModel.emotions = [
        {
                "id": 0,
                "name": "Point de Veille",
                "x": 0,
                "y": 0,
                "z": 0,
                "category": 0,
                "group": "Opérateur central",
                "code": "X0/Y0/Z0",
                "type": "operator",
                "desc": "Origine structurale du modèle (0,0,0). Bassin attracteur de repos homéostatique de fond."
        },
        {
                "id": 1,
                "name": "Surprise",
                "x": 0,
                "y": 0,
                "z": 1,
                "category": 1,
                "group": "Opérateur central",
                "code": "X0/Y0/Z1",
                "type": "operator",
                "desc": "Opérateur ascendant de rupture et de saillance (0,0,1). Amorce la trajectoire des huit prototypes sans constituer de couronne."
        },
        {
                "id": 2,
                "name": "Anticipation",
                "x": 0,
                "y": 0,
                "z": 2,
                "category": 2,
                "group": "Opérateur central",
                "code": "X0/Y0/Z2",
                "type": "operator",
                "desc": "Opérateur central descendant d'orientation (0,0,2). Les huit prototypes fondamentaux sont ses satellites sur la première couronne."
        },
        {
                "id": 8,
                "name": "Joie",
                "x": 0,
                "y": 2,
                "z": 2,
                "category": 2,
                "group": "Contrôle +",
                "code": "X0/Y+2/Z2",
                "type": "axial",
                "desc": "Orientation géométrique axiale Y+2 (contrôlabilité pragmatique maximale, modèle interne stable sans besoin de révision épistémique, X=0)."
        },
        {
                "id": 9,
                "name": "Tristesse",
                "x": 0,
                "y": -2,
                "z": 2,
                "category": 2,
                "group": "Contrôle −",
                "code": "X0/Y-2/Z2",
                "type": "axial",
                "desc": "Orientation géométrique axiale Y-2 (incontrôlabilité pragmatique constatée, modèle interne stable sans besoin de révision épistémique, X=0)."
        },
        {
                "id": 10,
                "name": "Peur",
                "x": -2,
                "y": 0,
                "z": 2,
                "category": 2,
                "group": "Attente −",
                "code": "X-2/Y0/Z2",
                "type": "axial",
                "desc": "Orientation géométrique axiale X-2 (modèle interne rigide/non-révisable face à la menace)."
        },
        {
                "id": 11,
                "name": "Courage",
                "x": 2,
                "y": 0,
                "z": 2,
                "category": 2,
                "group": "Attente +",
                "code": "X+2/Y0/Z2",
                "type": "axial",
                "desc": "Orientation géométrique axiale X+2 (modèle interne révisable, engagement de mise à jour)."
        },
        {
                "id": 12,
                "name": "Colère",
                "x": -1,
                "y": 1,
                "z": 2,
                "category": 2,
                "group": "Affrontement",
                "code": "X-1/Y+1/Z2",
                "type": "diagonal",
                "desc": "Position diagonale : modèle non révisable (X-1) et tentative de contrôle sur le monde (Y+1)."
        },
        {
                "id": 13,
                "name": "Calme",
                "x": 1,
                "y": -1,
                "z": 2,
                "category": 2,
                "group": "Accommodation",
                "code": "X+1/Y-1/Z2",
                "type": "diagonal",
                "desc": "Position diagonale : modèle révisable (X+1) et acceptation de non-contrôle sur le monde (Y-1)."
        },
        {
                "id": 14,
                "name": "Désir",
                "x": 1,
                "y": 1,
                "z": 2,
                "category": 2,
                "group": "Synergie +",
                "code": "X+1/Y+1/Z2",
                "type": "diagonal",
                "desc": "Position diagonale : modèle révisable (X+1) et contrôlabilité positive du monde (Y+1)."
        },
        {
                "id": 15,
                "name": "Dégoût",
                "x": -1,
                "y": -1,
                "z": 2,
                "category": 2,
                "group": "Synergie −",
                "code": "X-1/Y-1/Z2",
                "type": "diagonal",
                "desc": "Position diagonale : modèle non révisable (X-1) et rejet d'un monde non contrôlable (Y-1)."
        },
        {
                "id": 3,
                "name": "Émoi",
                "x": 0,
                "y": 0,
                "z": 3,
                "category": 3,
                "group": "Opérateur central",
                "code": "X0/Y0/Z3",
                "type": "operator",
                "desc": "Opérateur central de la strate Z=3 (0,0,3). Suspension précédant l'allocation attentionnelle réactive."
        },
        {
                "id": 16,
                "name": "Enthousiasme",
                "x": 0,
                "y": 4,
                "z": 3,
                "category": 3,
                "group": "Contrôle +",
                "code": "X0/Y+4/Z3",
                "type": "axial",
                "desc": "Secteur Contrôle + (axial) : projection vive d'énergie motrice sur le monde."
        },
        {
                "id": 17,
                "name": "Ennui",
                "x": 0,
                "y": -4,
                "z": 3,
                "category": 3,
                "group": "Contrôle −",
                "code": "X0/Y-4/Z3",
                "type": "axial",
                "desc": "Secteur Contrôle − (axial) : absence de relief et retrait du contrôle sensorimoteur."
        },
        {
                "id": 18,
                "name": "Crainte",
                "x": -4,
                "y": 0,
                "z": 3,
                "category": 3,
                "group": "Attente −",
                "code": "X-4/Y0/Z3",
                "type": "axial",
                "desc": "Secteur Attente − (axial) : attente fermée sur la potentialité d'un coût adaptatif."
        },
        {
                "id": 19,
                "name": "Curiosité",
                "x": 4,
                "y": 0,
                "z": 3,
                "category": 3,
                "group": "Attente +",
                "code": "X+4/Y0/Z3",
                "type": "axial",
                "desc": "Secteur Attente + (axial) : ouverture épistémique maximale, recherche active d'information."
        },
        {
                "id": 20,
                "name": "Consternation",
                "x": -1,
                "y": 3,
                "z": 3,
                "category": 3,
                "group": "Contrôle +",
                "code": "X-1/Y+3/Z3",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : choc de contrôle face à un modèle temporairement heurté."
        },
        {
                "id": 21,
                "name": "Euphorie",
                "x": 1,
                "y": 3,
                "z": 3,
                "category": 3,
                "group": "Contrôle +",
                "code": "X+1/Y+3/Z3",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : emballement positif conjoignant contrôle et révision fluide."
        },
        {
                "id": 22,
                "name": "Soulagement",
                "x": 1,
                "y": -3,
                "z": 3,
                "category": 3,
                "group": "Contrôle −",
                "code": "X+1/Y-3/Z3",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : relâchement consécutif à l'évitement d'une issue défavorable."
        },
        {
                "id": 23,
                "name": "Chagrin",
                "x": -1,
                "y": -3,
                "z": 3,
                "category": 3,
                "group": "Contrôle −",
                "code": "X-1/Y-3/Z3",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : douleur de la perte inscrite dans un modèle réticent."
        },
        {
                "id": 24,
                "name": "Panique",
                "x": -3,
                "y": 1,
                "z": 3,
                "category": 3,
                "group": "Attente −",
                "code": "X-3/Y+1/Z3",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : désorganisation réactive avec sursaut d'action motrice."
        },
        {
                "id": 25,
                "name": "Effroi",
                "x": -3,
                "y": -1,
                "z": 3,
                "category": 3,
                "group": "Attente −",
                "code": "X-3/Y-1/Z3",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : sidération apeurée avec inhibition du contrôle."
        },
        {
                "id": 26,
                "name": "Émerveillement",
                "x": 3,
                "y": -1,
                "z": 3,
                "category": 3,
                "group": "Attente +",
                "code": "X+3/Y-1/Z3",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : saisissement contemplatif face à une grandeur non modifiable."
        },
        {
                "id": 27,
                "name": "Aplomb",
                "x": 3,
                "y": 1,
                "z": 3,
                "category": 3,
                "group": "Attente +",
                "code": "X+3/Y+1/Z3",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : assurance motrice et calme épistémique en situation vive."
        },
        {
                "id": 28,
                "name": "Exaspération",
                "x": -2,
                "y": 2,
                "z": 3,
                "category": 3,
                "group": "Affrontement",
                "code": "X-2/Y+2/Z3",
                "type": "diagonal",
                "desc": "Groupe Colère (diagonal) : amplification de l'effort correctif contre un obstacle irritant."
        },
        {
                "id": 29,
                "name": "Détente",
                "x": 2,
                "y": -2,
                "z": 3,
                "category": 3,
                "group": "Accommodation",
                "code": "X+2/Y-2/Z3",
                "type": "diagonal",
                "desc": "Groupe Calme (diagonal) : dissolution des tensions somatiques et flexibilité interne."
        },
        {
                "id": 30,
                "name": "Attrait",
                "x": 2,
                "y": 2,
                "z": 3,
                "category": 3,
                "group": "Synergie +",
                "code": "X+2/Y+2/Z3",
                "type": "diagonal",
                "desc": "Groupe Désir (diagonal) : traction positive guidée par une promesse de renforcement."
        },
        {
                "id": 31,
                "name": "Retrait",
                "x": -2,
                "y": -2,
                "z": 3,
                "category": 3,
                "group": "Synergie −",
                "code": "X-2/Y-2/Z3",
                "type": "diagonal",
                "desc": "Groupe Dégoût (diagonal) : mouvement d'écartement physique et refus d'assimilation."
        },
        {
                "id": 4,
                "name": "Réserve",
                "x": 0,
                "y": 0,
                "z": 4,
                "category": 4,
                "group": "Opérateur central",
                "code": "X0/Y0/Z4",
                "type": "operator",
                "desc": "Opérateur central de la strate Z=4 (0,0,4). Suspension réflexive précédant l'évaluation relationnelle et sociale."
        },
        {
                "id": 32,
                "name": "Exaltation",
                "x": 0,
                "y": 6,
                "z": 4,
                "category": 4,
                "group": "Contrôle +",
                "code": "X0/Y+6/Z4",
                "type": "axial",
                "desc": "Secteur Contrôle + (axial) : haute intensité de contrôle partagé ou célébré."
        },
        {
                "id": 33,
                "name": "Langueur",
                "x": 0,
                "y": -6,
                "z": 4,
                "category": 4,
                "group": "Contrôle −",
                "code": "X0/Y-6/Z4",
                "type": "axial",
                "desc": "Strate Z=4 : Langueur (X0/Y-6/Z4). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 34,
                "name": "Doute",
                "x": -6,
                "y": 0,
                "z": 4,
                "category": 4,
                "group": "Attente −",
                "code": "X-6/Y0/Z4",
                "type": "axial",
                "desc": "Secteur Attente − (axial) : oscillation paralysante des hypothèses d'action."
        },
        {
                "id": 35,
                "name": "Assurance",
                "x": 6,
                "y": 0,
                "z": 4,
                "category": 4,
                "group": "Attente +",
                "code": "X+6/Y0/Z4",
                "type": "axial",
                "desc": "Secteur Attente + (axial) : solidité affirmée des priors épistémiques."
        },
        {
                "id": 36,
                "name": "Envie",
                "x": -2,
                "y": 4,
                "z": 4,
                "category": 4,
                "group": "Contrôle +",
                "code": "X-2/Y+4/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : comparaison sociale avec désir d'appropriation du bien d'autrui."
        },
        {
                "id": 37,
                "name": "Haine",
                "x": -1,
                "y": 5,
                "z": 4,
                "category": 4,
                "group": "Contrôle +",
                "code": "X-1/Y+5/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : focalisation destructrice sur l'objet haï avec fort levier de contrôle."
        },
        {
                "id": 38,
                "name": "Amour",
                "x": 1,
                "y": 5,
                "z": 4,
                "category": 4,
                "group": "Contrôle +",
                "code": "X+1/Y+5/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : don relationnel bienveillant et adhésion féconde à l'autre."
        },
        {
                "id": 39,
                "name": "Ferveur",
                "x": 2,
                "y": 4,
                "z": 4,
                "category": 4,
                "group": "Contrôle +",
                "code": "X+2/Y+4/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : élan passionné et dévouement ardent."
        },
        {
                "id": 40,
                "name": "Sérénité",
                "x": 2,
                "y": -4,
                "z": 4,
                "category": 4,
                "group": "Contrôle −",
                "code": "X+2/Y-4/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : paix intérieure acquise par le renoncement au contrôle forcé."
        },
        {
                "id": 41,
                "name": "Plénitude",
                "x": 1,
                "y": -5,
                "z": 4,
                "category": 4,
                "group": "Contrôle −",
                "code": "X+1/Y-5/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : sentiment de complétude paisible sans revendication motrice."
        },
        {
                "id": 42,
                "name": "Honte",
                "x": -2,
                "y": -4,
                "z": 4,
                "category": 4,
                "group": "Contrôle −",
                "code": "X-2/Y-4/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : effondrement du modèle de soi sous le regard d'autrui."
        },
        {
                "id": 43,
                "name": "Vide",
                "x": -1,
                "y": -5,
                "z": 4,
                "category": 4,
                "group": "Contrôle −",
                "code": "X-1/Y-5/Z4",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : perte de sens et creux existentiel dénué de ressource."
        },
        {
                "id": 44,
                "name": "Anxiété",
                "x": -4,
                "y": 2,
                "z": 4,
                "category": 4,
                "group": "Attente −",
                "code": "X-4/Y+2/Z4",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : anticipation craintive diffuse couplée à une hyperactivation de contrôle."
        },
        {
                "id": 45,
                "name": "Manque",
                "x": -5,
                "y": 1,
                "z": 4,
                "category": 4,
                "group": "Attente −",
                "code": "X-5/Y+1/Z4",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : tension douloureuse de la privation d'un lien essentiel."
        },
        {
                "id": 46,
                "name": "Mépris",
                "x": -5,
                "y": -1,
                "z": 4,
                "category": 4,
                "group": "Attente −",
                "code": "X-5/Y-1/Z4",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : dévalorisation d'autrui servant de bouclier défensif."
        },
        {
                "id": 47,
                "name": "Défiance",
                "x": -4,
                "y": -2,
                "z": 4,
                "category": 4,
                "group": "Attente −",
                "code": "X-4/Y-2/Z4",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : suspicion vigilante limitant l'engagement dans la relation."
        },
        {
                "id": 48,
                "name": "Fierté",
                "x": 4,
                "y": 2,
                "z": 4,
                "category": 4,
                "group": "Attente +",
                "code": "X+4/Y+2/Z4",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : valorisation légitime de la valeur de soi et des accomplissements."
        },
        {
                "id": 49,
                "name": "Épanouissement",
                "x": 5,
                "y": 1,
                "z": 4,
                "category": 4,
                "group": "Attente +",
                "code": "X+5/Y+1/Z4",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : expansion harmonieuse des compétences et des liens."
        },
        {
                "id": 50,
                "name": "Affection",
                "x": 5,
                "y": -1,
                "z": 4,
                "category": 4,
                "group": "Attente +",
                "code": "X+5/Y-1/Z4",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : chaleur relationnelle désintéressée sans visée de maîtrise."
        },
        {
                "id": 51,
                "name": "Admiration",
                "x": 4,
                "y": -2,
                "z": 4,
                "category": 4,
                "group": "Attente +",
                "code": "X+4/Y-2/Z4",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : reconnaissance joyeuse de l'excellence chez autrui."
        },
        {
                "id": 52,
                "name": "Frustration",
                "x": -3,
                "y": 3,
                "z": 4,
                "category": 4,
                "group": "Affrontement",
                "code": "X-3/Y+3/Z4",
                "type": "diagonal",
                "desc": "Groupe Colère (diagonal) : contrariété issue d'une attente contrariée persistante."
        },
        {
                "id": 53,
                "name": "Acceptation",
                "x": 3,
                "y": -3,
                "z": 4,
                "category": 4,
                "group": "Accommodation",
                "code": "X+3/Y-3/Z4",
                "type": "diagonal",
                "desc": "Groupe Calme (diagonal) : accord volontaire avec ce qui est, sans résistance stérile."
        },
        {
                "id": 54,
                "name": "Estime",
                "x": 3,
                "y": 3,
                "z": 4,
                "category": 4,
                "group": "Synergie +",
                "code": "X+3/Y+3/Z4",
                "type": "diagonal",
                "desc": "Groupe Désir (diagonal) : appréciation positive élevée consolidant le lien."
        },
        {
                "id": 55,
                "name": "Rejet",
                "x": -3,
                "y": -3,
                "z": 4,
                "category": 4,
                "group": "Synergie −",
                "code": "X-3/Y-3/Z4",
                "type": "diagonal",
                "desc": "Groupe Dégoût (diagonal) : exclusion catégorique d'un élément jugé inacceptable."
        },
        {
                "id": 5,
                "name": "Recul",
                "x": 0,
                "y": 0,
                "z": 5,
                "category": 5,
                "group": "Opérateur central",
                "code": "X0/Y0/Z5",
                "type": "operator",
                "desc": "Opérateur central de la strate Z=5 (0,0,5). Suspension intégratrice précédant l'ancrage des humeurs et dispositions durables."
        },
        {
                "id": 56,
                "name": "Puissance",
                "x": 0,
                "y": 8,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X0/Y+8/Z5",
                "type": "axial",
                "desc": "Secteur Contrôle + (axial) : sentiment souverain de capacité motrice et d'efficience globale."
        },
        {
                "id": 57,
                "name": "Impuissance",
                "x": 0,
                "y": -8,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X0/Y-8/Z5",
                "type": "axial",
                "desc": "Secteur Contrôle − (axial) : conviction profonde d'incapacité d'action face au réel."
        },
        {
                "id": 58,
                "name": "Méfiance",
                "x": -8,
                "y": 0,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-8/Y0/Z5",
                "type": "axial",
                "desc": "Secteur Attente − (axial) : posture durable de suspicion et de fermeture des priors."
        },
        {
                "id": 59,
                "name": "Confiance",
                "x": 8,
                "y": 0,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+8/Y0/Z5",
                "type": "axial",
                "desc": "Secteur Attente + (axial) : solidité sereine accordée à la fiabilité des prédictions."
        },
        {
                "id": 60,
                "name": "Invulnérabilité",
                "x": 1,
                "y": 7,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X+1/Y+7/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : croyance inébranlable en son immunité face aux heurts du monde."
        },
        {
                "id": 61,
                "name": "Attachement",
                "x": 2,
                "y": 6,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X+2/Y+6/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : lien stable et nourricier envers des figures d'ancrage."
        },
        {
                "id": 62,
                "name": "Engagement",
                "x": 3,
                "y": 5,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X+3/Y+5/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : dévouement actif et structuré envers un projet ou un être."
        },
        {
                "id": 63,
                "name": "Désenchantement",
                "x": -2,
                "y": 6,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X-2/Y+6/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : lucidité amère consécutive à l'effondrement d'une illusion."
        },
        {
                "id": 64,
                "name": "Intolérance",
                "x": -3,
                "y": 5,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X-3/Y+5/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : rejet actif de ce qui ne s'aligne pas avec le cadre rigide."
        },
        {
                "id": 65,
                "name": "Injustice",
                "x": -1,
                "y": 7,
                "z": 5,
                "category": 5,
                "group": "Contrôle +",
                "code": "X-1/Y+7/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2) : révolte contre l'iniquité perçue du monde."
        },
        {
                "id": 66,
                "name": "Quiétude",
                "x": 3,
                "y": -5,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X+3/Y-5/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : tranquillité d'âme profonde affranchie des soucis immédiats."
        },
        {
                "id": 67,
                "name": "Sécurité",
                "x": 2,
                "y": -6,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X+2/Y-6/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : sentiment stabilisé d'abri et de protection éprouvée."
        },
        {
                "id": 68,
                "name": "Patience",
                "x": 1,
                "y": -7,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X+1/Y-7/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : acceptation calme de la temporalité sans forçage."
        },
        {
                "id": 69,
                "name": "Pessimisme",
                "x": -2,
                "y": -6,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X-2/Y-6/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : prévision systématique d'issues défavorables."
        },
        {
                "id": 70,
                "name": "Fermeture",
                "x": -3,
                "y": -5,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X-3/Y-5/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : hermétisme protecteur bloquant les échanges extérieurs."
        },
        {
                "id": 71,
                "name": "Désespoir",
                "x": -1,
                "y": -7,
                "z": 5,
                "category": 5,
                "group": "Contrôle −",
                "code": "X-1/Y-7/Z5",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2) : effondrement de toute perspective d'issue positive."
        },
        {
                "id": 72,
                "name": "Insécurité",
                "x": -6,
                "y": 2,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-6/Y+2/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : vulnérabilité permanente avec hypervigilance motrice."
        },
        {
                "id": 73,
                "name": "Inquiétude",
                "x": -5,
                "y": 3,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-5/Y+3/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : souci persistant anticipant des dérèglements futurs."
        },
        {
                "id": 74,
                "name": "Impatience",
                "x": -7,
                "y": 1,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-7/Y+1/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : intolérance à l'attente avec agitation fébrile."
        },
        {
                "id": 75,
                "name": "Vulnérabilité",
                "x": -7,
                "y": -1,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-7/Y-1/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : conscience aiguë de sa fragilité somatique ou affective."
        },
        {
                "id": 76,
                "name": "Détachement",
                "x": -6,
                "y": -2,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-6/Y-2/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : désinvestissement affectif protecteur face aux menaces."
        },
        {
                "id": 77,
                "name": "Désengagement",
                "x": -5,
                "y": -3,
                "z": 5,
                "category": 5,
                "group": "Attente −",
                "code": "X-5/Y-3/Z5",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2) : retrait concerté des politiques d'action partagées."
        },
        {
                "id": 78,
                "name": "Optimisme",
                "x": 6,
                "y": 2,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+6/Y+2/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : anticipation confiante de dynamiques favorables."
        },
        {
                "id": 79,
                "name": "Ouverture",
                "x": 5,
                "y": 3,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+5/Y+3/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : réceptivité bienveillante aux nouveautés du monde."
        },
        {
                "id": 80,
                "name": "Espoir",
                "x": 7,
                "y": 1,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+7/Y+1/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : aspiration active et nourrie vers un avenir désirable."
        },
        {
                "id": 81,
                "name": "Enchantement",
                "x": 6,
                "y": -2,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+6/Y-2/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : ravissement contemplatif stabilisé face à la beauté."
        },
        {
                "id": 82,
                "name": "Tolérance",
                "x": 5,
                "y": -3,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+5/Y-3/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : bienveillance patiente accueillant la divergence."
        },
        {
                "id": 83,
                "name": "Justice",
                "x": 7,
                "y": -1,
                "z": 5,
                "category": 5,
                "group": "Attente +",
                "code": "X+7/Y-1/Z5",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2) : adhésion rigoureuse aux équilibres éthiques équitables."
        },
        {
                "id": 84,
                "name": "Insatisfaction",
                "x": -4,
                "y": 4,
                "z": 5,
                "category": 5,
                "group": "Affrontement",
                "code": "X-4/Y+4/Z5",
                "type": "diagonal",
                "desc": "Groupe Colère (diagonal) : discordance durable entre attente exigeante et réalité."
        },
        {
                "id": 85,
                "name": "Satisfaction",
                "x": 4,
                "y": -4,
                "z": 5,
                "category": 5,
                "group": "Accommodation",
                "code": "X+4/Y-4/Z5",
                "type": "diagonal",
                "desc": "Groupe Calme (diagonal) : contentement éprouvé d'un ajustement réussi."
        },
        {
                "id": 86,
                "name": "Intérêt",
                "x": 4,
                "y": 4,
                "z": 5,
                "category": 5,
                "group": "Synergie +",
                "code": "X+4/Y+4/Z5",
                "type": "diagonal",
                "desc": "Groupe Désir (diagonal) : attention captivée durablement par un domaine ou un être."
        },
        {
                "id": 87,
                "name": "Désintérêt",
                "x": -4,
                "y": -4,
                "z": 5,
                "category": 5,
                "group": "Synergie −",
                "code": "X-4/Y-4/Z5",
                "type": "diagonal",
                "desc": "Groupe Dégoût (diagonal) : atonie et délaissement complet sans animosité."
        },
        {
                "id": 6,
                "name": "Saisissement",
                "x": 0,
                "y": 0,
                "z": 6,
                "category": 6,
                "group": "Opérateur central",
                "code": "X0/Y0/Z6",
                "type": "operator",
                "desc": "Strate Z=6 : Saisissement (X0/Y0/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 88,
                "name": "Élan",
                "x": 0,
                "y": 10,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X0/Y+10/Z6",
                "type": "axial",
                "desc": "Secteur Contrôle + (axial)"
        },
        {
                "id": 89,
                "name": "Inertie",
                "x": 0,
                "y": -10,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X0/Y-10/Z6",
                "type": "axial",
                "desc": "Secteur Contrôle − (axial)"
        },
        {
                "id": 90,
                "name": "Effacement",
                "x": -10,
                "y": 0,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-10/Y0/Z6",
                "type": "axial",
                "desc": "Secteur Attente − (axial)"
        },
        {
                "id": 91,
                "name": "Affirmation",
                "x": 10,
                "y": 0,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+10/Y0/Z6",
                "type": "axial",
                "desc": "Secteur Attente + (axial)"
        },
        {
                "id": 92,
                "name": "Ardeur",
                "x": 3,
                "y": 7,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X+3/Y+7/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 93,
                "name": "Angoisse",
                "x": -3,
                "y": 7,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X-3/Y+7/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 94,
                "name": "Allégresse",
                "x": 4,
                "y": 6,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X+4/Y+6/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 95,
                "name": "Fureur",
                "x": -4,
                "y": 6,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X-4/Y+6/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 96,
                "name": "Fougue",
                "x": 2,
                "y": 8,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X+2/Y+8/Z6",
                "type": "lateral",
                "desc": "Strate Z=6 : Fougue (X+2/Y+8/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 97,
                "name": "Frénésie",
                "x": -2,
                "y": 8,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X-2/Y+8/Z6",
                "type": "lateral",
                "desc": "Strate Z=6 : Frénésie (X-2/Y+8/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 98,
                "name": "Jubilation",
                "x": 1,
                "y": 9,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X+1/Y+9/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 99,
                "name": "Terreur",
                "x": -1,
                "y": 9,
                "z": 6,
                "category": 6,
                "group": "Contrôle +",
                "code": "X-1/Y+9/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 100,
                "name": "Béatitude",
                "x": 3,
                "y": -7,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X+3/Y-7/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 101,
                "name": "Accablement",
                "x": -3,
                "y": -7,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X-3/Y-7/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 102,
                "name": "Apaisement",
                "x": 4,
                "y": -6,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X+4/Y-6/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 103,
                "name": "Morosité",
                "x": -4,
                "y": -6,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X-4/Y-6/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 104,
                "name": "Contemplation",
                "x": 2,
                "y": -8,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X+2/Y-8/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 105,
                "name": "Prostration",
                "x": -2,
                "y": -8,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X-2/Y-8/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 106,
                "name": "Félicité",
                "x": 1,
                "y": -9,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X+1/Y-9/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 107,
                "name": "Désolation",
                "x": -1,
                "y": -9,
                "z": 6,
                "category": 6,
                "group": "Contrôle −",
                "code": "X-1/Y-9/Z6",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 108,
                "name": "Rancœur",
                "x": -6,
                "y": 4,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-6/Y+4/Z6",
                "type": "lateral",
                "desc": "Strate Z=6 : Rancœur (X-6/Y+4/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 109,
                "name": "Amertume",
                "x": -6,
                "y": -4,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-6/Y-4/Z6",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 110,
                "name": "Affolement",
                "x": -7,
                "y": 3,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-7/Y+3/Z6",
                "type": "lateral",
                "desc": "Strate Z=6 : Affolement (X-7/Y+3/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 111,
                "name": "Écrasement",
                "x": -7,
                "y": -3,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-7/Y-3/Z6",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 112,
                "name": "Fébrilité",
                "x": -8,
                "y": 2,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-8/Y+2/Z6",
                "type": "lateral",
                "desc": "Strate Z=6 : Fébrilité (X-8/Y+2/Z6). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 113,
                "name": "Anéantissement",
                "x": -8,
                "y": -2,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-8/Y-2/Z6",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 114,
                "name": "Désarroi",
                "x": -9,
                "y": 1,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-9/Y+1/Z6",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 115,
                "name": "Lassitude",
                "x": -9,
                "y": -1,
                "z": 6,
                "category": 6,
                "group": "Attente −",
                "code": "X-9/Y-1/Z6",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 116,
                "name": "Entrain",
                "x": 6,
                "y": 4,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+6/Y+4/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 117,
                "name": "Placidité",
                "x": 6,
                "y": -4,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+6/Y-4/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 118,
                "name": "Liesse",
                "x": 7,
                "y": 3,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+7/Y+3/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 119,
                "name": "Limpidité",
                "x": 7,
                "y": -3,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+7/Y-3/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 120,
                "name": "Extase",
                "x": 8,
                "y": 2,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+8/Y+2/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 121,
                "name": "Équanimité",
                "x": 8,
                "y": -2,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+8/Y-2/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 122,
                "name": "Exultation",
                "x": 9,
                "y": 1,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+9/Y+1/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 123,
                "name": "Harmonie",
                "x": 9,
                "y": -1,
                "z": 6,
                "category": 6,
                "group": "Attente +",
                "code": "X+9/Y-1/Z6",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 124,
                "name": "Tourment",
                "x": -5,
                "y": 5,
                "z": 6,
                "category": 6,
                "group": "Affrontement",
                "code": "X-5/Y+5/Z6",
                "type": "diagonal",
                "desc": "Groupe Colère (diagonal)"
        },
        {
                "id": 125,
                "name": "Ataraxie",
                "x": 5,
                "y": -5,
                "z": 6,
                "category": 6,
                "group": "Accommodation",
                "code": "X+5/Y-5/Z6",
                "type": "diagonal",
                "desc": "Groupe Calme (diagonal)"
        },
        {
                "id": 126,
                "name": "Triomphe",
                "x": 5,
                "y": 5,
                "z": 6,
                "category": 6,
                "group": "Synergie +",
                "code": "X+5/Y+5/Z6",
                "type": "diagonal",
                "desc": "Groupe Désir (diagonal)"
        },
        {
                "id": 127,
                "name": "Abattement",
                "x": -5,
                "y": -5,
                "z": 6,
                "category": 6,
                "group": "Synergie −",
                "code": "X-5/Y-5/Z6",
                "type": "diagonal",
                "desc": "Groupe Dégoût (diagonal)"
        },
        {
                "id": 7,
                "name": "Suspension",
                "x": 0,
                "y": 0,
                "z": 7,
                "category": 7,
                "group": "Opérateur central",
                "code": "X0/Y0/Z7",
                "type": "operator",
                "desc": "Opérateur central de la strate Z=7 (0,0,7)."
        },
        {
                "id": 128,
                "name": "Infini",
                "x": 0,
                "y": 12,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X0/Y+12/Z7",
                "type": "axial",
                "desc": "Secteur Contrôle + (axial)"
        },
        {
                "id": 129,
                "name": "Néant",
                "x": 0,
                "y": -12,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X0/Y-12/Z7",
                "type": "axial",
                "desc": "Secteur Contrôle − (axial)"
        },
        {
                "id": 130,
                "name": "Déréliction",
                "x": -12,
                "y": 0,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-12/Y0/Z7",
                "type": "axial",
                "desc": "Secteur Attente − (axial)"
        },
        {
                "id": 131,
                "name": "Communion",
                "x": 12,
                "y": 0,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+12/Y0/Z7",
                "type": "axial",
                "desc": "Secteur Attente + (axial)"
        },
        {
                "id": 132,
                "name": "Transcendance",
                "x": 2,
                "y": 10,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X+2/Y+10/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 133,
                "name": "Déchirement",
                "x": -2,
                "y": 10,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X-2/Y+10/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 134,
                "name": "Exubérance",
                "x": 4,
                "y": 8,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X+4/Y+8/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 135,
                "name": "Horreur",
                "x": -4,
                "y": 8,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X-4/Y+8/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 136,
                "name": "Renaissance",
                "x": 1,
                "y": 11,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X+1/Y+11/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Renaissance (X+1/Y+11/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 137,
                "name": "Vertige",
                "x": -1,
                "y": 11,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X-1/Y+11/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Vertige (X-1/Y+11/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 138,
                "name": "Élévation",
                "x": 3,
                "y": 9,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X+3/Y+9/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 139,
                "name": "Détresse",
                "x": -3,
                "y": 9,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X-3/Y+9/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 140,
                "name": "Enivrement",
                "x": 5,
                "y": 7,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X+5/Y+7/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 141,
                "name": "Révolte",
                "x": -5,
                "y": 7,
                "z": 7,
                "category": 7,
                "group": "Contrôle +",
                "code": "X-5/Y+7/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle + (latéral, archive v2)"
        },
        {
                "id": 142,
                "name": "Nirvana",
                "x": 2,
                "y": -10,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X+2/Y-10/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 143,
                "name": "Perdition",
                "x": -2,
                "y": -10,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X-2/Y-10/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 144,
                "name": "Paix",
                "x": 4,
                "y": -8,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X+4/Y-8/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 145,
                "name": "Oppression",
                "x": -4,
                "y": -8,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X-4/Y-8/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 146,
                "name": "Pérennité",
                "x": 1,
                "y": -11,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X+1/Y-11/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Pérennité (X+1/Y-11/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 147,
                "name": "Abîme",
                "x": -1,
                "y": -11,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X-1/Y-11/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 148,
                "name": "Abandon",
                "x": 3,
                "y": -9,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X+3/Y-9/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 149,
                "name": "Damnation",
                "x": -3,
                "y": -9,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X-3/Y-9/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 150,
                "name": "Silence",
                "x": 5,
                "y": -7,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X+5/Y-7/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 151,
                "name": "Résignation",
                "x": -5,
                "y": -7,
                "z": 7,
                "category": 7,
                "group": "Contrôle −",
                "code": "X-5/Y-7/Z7",
                "type": "lateral",
                "desc": "Secteur Contrôle − (latéral, archive v2)"
        },
        {
                "id": 152,
                "name": "Hantise",
                "x": -10,
                "y": 2,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-10/Y+2/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Hantise (X-10/Y+2/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 153,
                "name": "Isolement",
                "x": -10,
                "y": -2,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-10/Y-2/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 154,
                "name": "Affliction",
                "x": -8,
                "y": 4,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-8/Y+4/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 155,
                "name": "Mélancolie",
                "x": -8,
                "y": -4,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-8/Y-4/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 156,
                "name": "Précarité",
                "x": -11,
                "y": 1,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-11/Y+1/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Précarité (X-11/Y+1/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 157,
                "name": "Déchéance",
                "x": -11,
                "y": -1,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-11/Y-1/Z7",
                "type": "lateral",
                "desc": "Strate Z=7 : Déchéance (X-11/Y-1/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 158,
                "name": "Sidération",
                "x": -9,
                "y": 3,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-9/Y+3/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 159,
                "name": "Engloutissement",
                "x": -9,
                "y": -3,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-9/Y-3/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 160,
                "name": "Tumulte",
                "x": -7,
                "y": 5,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-7/Y+5/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 161,
                "name": "Pétrification",
                "x": -7,
                "y": -5,
                "z": 7,
                "category": 7,
                "group": "Attente −",
                "code": "X-7/Y-5/Z7",
                "type": "lateral",
                "desc": "Secteur Attente − (latéral, archive v2)"
        },
        {
                "id": 162,
                "name": "Éblouissement",
                "x": 10,
                "y": 2,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+10/Y+2/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 163,
                "name": "Recueillement",
                "x": 10,
                "y": -2,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+10/Y-2/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 164,
                "name": "Rayonnement",
                "x": 8,
                "y": 4,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+8/Y+4/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 165,
                "name": "Contentement",
                "x": 8,
                "y": -4,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+8/Y-4/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 166,
                "name": "Ravissement",
                "x": 11,
                "y": 1,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+11/Y+1/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 167,
                "name": "Épiphanie",
                "x": 11,
                "y": -1,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+11/Y-1/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 168,
                "name": "Louange",
                "x": 9,
                "y": 3,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+9/Y+3/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 169,
                "name": "Lucidité",
                "x": 9,
                "y": -3,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+9/Y-3/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 170,
                "name": "Effusion",
                "x": 7,
                "y": 5,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+7/Y+5/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 171,
                "name": "Consentement",
                "x": 7,
                "y": -5,
                "z": 7,
                "category": 7,
                "group": "Attente +",
                "code": "X+7/Y-5/Z7",
                "type": "lateral",
                "desc": "Secteur Attente + (latéral, archive v2)"
        },
        {
                "id": 172,
                "name": "Rage",
                "x": -6,
                "y": 6,
                "z": 7,
                "category": 7,
                "group": "Affrontement",
                "code": "X-6/Y+6/Z7",
                "type": "diagonal",
                "desc": "Strate Z=7 : Rage (X-6/Y+6/Z7). Position certifiée conforme au référentiel Lean 4."
        },
        {
                "id": 173,
                "name": "Impassibilité",
                "x": 6,
                "y": -6,
                "z": 7,
                "category": 7,
                "group": "Accommodation",
                "code": "X+6/Y-6/Z7",
                "type": "diagonal",
                "desc": "Groupe Calme (diagonal)"
        },
        {
                "id": 174,
                "name": "Sublimation",
                "x": 6,
                "y": 6,
                "z": 7,
                "category": 7,
                "group": "Synergie +",
                "code": "X+6/Y+6/Z7",
                "type": "diagonal",
                "desc": "Groupe Désir (diagonal)"
        },
        {
                "id": 175,
                "name": "Dissolution",
                "x": -6,
                "y": -6,
                "z": 7,
                "category": 7,
                "group": "Synergie −",
                "code": "X-6/Y-6/Z7",
                "type": "diagonal",
                "desc": "Groupe Dégoût (diagonal)"
        }
];

    // Paires d'antagonismes axiaux (12 paires certifiées)
    CartograffectModel.axialPairs = [
        [
                "Joie",
                "Tristesse"
        ],
        [
                "Peur",
                "Courage"
        ],
        [
                "Enthousiasme",
                "Ennui"
        ],
        [
                "Crainte",
                "Curiosité"
        ],
        [
                "Exaltation",
                "Langueur"
        ],
        [
                "Doute",
                "Assurance"
        ],
        [
                "Puissance",
                "Impuissance"
        ],
        [
                "Méfiance",
                "Confiance"
        ],
        [
                "Élan",
                "Inertie"
        ],
        [
                "Effacement",
                "Affirmation"
        ],
        [
                "Infini",
                "Néant"
        ],
        [
                "Déréliction",
                "Communion"
        ]
];

    // Paires d'antagonismes diagonaux (12 paires certifiées)
    CartograffectModel.diagonalPairs = [
        [
                "Colère",
                "Calme"
        ],
        [
                "Désir",
                "Dégoût"
        ],
        [
                "Exaspération",
                "Détente"
        ],
        [
                "Attrait",
                "Retrait"
        ],
        [
                "Frustration",
                "Acceptation"
        ],
        [
                "Estime",
                "Rejet"
        ],
        [
                "Insatisfaction",
                "Satisfaction"
        ],
        [
                "Intérêt",
                "Désintérêt"
        ],
        [
                "Tourment",
                "Ataraxie"
        ],
        [
                "Triomphe",
                "Abattement"
        ],
        [
                "Rage",
                "Impassibilité"
        ],
        [
                "Sublimation",
                "Dissolution"
        ]
];

    // Paires d'antagonismes controlatéraux (60 paires certifiées)
    CartograffectModel.controlateralPairs = [
        [
                "Consternation",
                "Émerveillement"
        ],
        [
                "Euphorie",
                "Effroi"
        ],
        [
                "Soulagement",
                "Panique"
        ],
        [
                "Chagrin",
                "Aplomb"
        ],
        [
                "Envie",
                "Admiration"
        ],
        [
                "Haine",
                "Affection"
        ],
        [
                "Amour",
                "Mépris"
        ],
        [
                "Ferveur",
                "Défiance"
        ],
        [
                "Sérénité",
                "Anxiété"
        ],
        [
                "Plénitude",
                "Manque"
        ],
        [
                "Honte",
                "Fierté"
        ],
        [
                "Vide",
                "Épanouissement"
        ],
        [
                "Invulnérabilité",
                "Vulnérabilité"
        ],
        [
                "Attachement",
                "Détachement"
        ],
        [
                "Engagement",
                "Désengagement"
        ],
        [
                "Désenchantement",
                "Enchantement"
        ],
        [
                "Intolérance",
                "Tolérance"
        ],
        [
                "Injustice",
                "Justice"
        ],
        [
                "Quiétude",
                "Inquiétude"
        ],
        [
                "Sécurité",
                "Insécurité"
        ],
        [
                "Patience",
                "Impatience"
        ],
        [
                "Pessimisme",
                "Optimisme"
        ],
        [
                "Fermeture",
                "Ouverture"
        ],
        [
                "Désespoir",
                "Espoir"
        ],
        [
                "Ardeur",
                "Écrasement"
        ],
        [
                "Angoisse",
                "Limpidité"
        ],
        [
                "Allégresse",
                "Amertume"
        ],
        [
                "Fureur",
                "Placidité"
        ],
        [
                "Fougue",
                "Anéantissement"
        ],
        [
                "Frénésie",
                "Équanimité"
        ],
        [
                "Jubilation",
                "Lassitude"
        ],
        [
                "Terreur",
                "Harmonie"
        ],
        [
                "Béatitude",
                "Affolement"
        ],
        [
                "Accablement",
                "Liesse"
        ],
        [
                "Apaisement",
                "Rancœur"
        ],
        [
                "Morosité",
                "Entrain"
        ],
        [
                "Contemplation",
                "Fébrilité"
        ],
        [
                "Prostration",
                "Extase"
        ],
        [
                "Félicité",
                "Désarroi"
        ],
        [
                "Désolation",
                "Exultation"
        ],
        [
                "Transcendance",
                "Isolement"
        ],
        [
                "Déchirement",
                "Recueillement"
        ],
        [
                "Exubérance",
                "Mélancolie"
        ],
        [
                "Horreur",
                "Contentement"
        ],
        [
                "Renaissance",
                "Déchéance"
        ],
        [
                "Vertige",
                "Épiphanie"
        ],
        [
                "Élévation",
                "Engloutissement"
        ],
        [
                "Détresse",
                "Lucidité"
        ],
        [
                "Enivrement",
                "Pétrification"
        ],
        [
                "Révolte",
                "Consentement"
        ],
        [
                "Nirvana",
                "Hantise"
        ],
        [
                "Perdition",
                "Éblouissement"
        ],
        [
                "Paix",
                "Affliction"
        ],
        [
                "Oppression",
                "Rayonnement"
        ],
        [
                "Pérennité",
                "Précarité"
        ],
        [
                "Abîme",
                "Ravissement"
        ],
        [
                "Abandon",
                "Sidération"
        ],
        [
                "Damnation",
                "Louange"
        ],
        [
                "Silence",
                "Tumulte"
        ],
        [
                "Résignation",
                "Effusion"
        ]
];

    // Palette des groupes géométriques (Option 1A + rétrocompatibilité prototypes/opérateurs)
    CartograffectModel.groupColors = {
        "Contrôle +": "#facc15",
        "Contrôle −": "#38bdf8",
        "Attente −": "#c084fc",
        "Attente +": "#4ade80",
        "Affrontement": "#f87171",
        "Accommodation": "#22d3ee",
        "Synergie +": "#f472b6",
        "Synergie −": "#94a3b8",
        "Opérateur central": "#a78bfa",
        "Joie": "#facc15",
        "Tristesse": "#60a5fa",
        "Peur": "#c084fc",
        "Courage": "#4ade80",
        "Colère": "#f87171",
        "Calme": "#38bdf8",
        "Désir": "#f472b6",
        "Dégoût": "#94a3b8",
        // Opérateurs centraux
        "Veille": "#64748b",
        "Point de Veille": "#64748b",
        "Surprise": "#fbbf24",
        "Anticipation": "#a855f7",
        "Émoi": "#ec4899",
        "Réserve": "#818cf8",
        "Recul": "#06b6d4",
        "Saisissement": "#10b981",
        "Saisie": "#10b981",
        "Suspension": "#f43f5e"
    };

    // Fonctions d'accès
    CartograffectModel.getById = function(id) {
        return this.emotions.find(e => e.id === Number(id));
    };

    CartograffectModel.getByName = function(name) {
        if (!name) return null;
        const norm = String(name).trim().toLowerCase();
        return this.emotions.find(e => e.name.toLowerCase() === norm);
    };

    CartograffectModel.getByStrata = function(z) {
        return this.emotions.filter(e => e.z === Number(z));
    };

    CartograffectModel.getStrataMeta = function(z) {
        return this.strata.find(s => s.z === Number(z));
    };

    CartograffectModel.getOpposite = function(name) {
        if (!name) return null;
        const norm = String(name).trim().toLowerCase();
        
        let matchName = null;
        let relation = 'axial';

        // 1. Axial pairs
        if (this.axialPairs) {
            for (const p of this.axialPairs) {
                if (p[0].toLowerCase() === norm) { matchName = p[1]; relation = 'axial'; break; }
                if (p[1].toLowerCase() === norm) { matchName = p[0]; relation = 'axial'; break; }
            }
        }
        // 2. Diagonal pairs
        if (!matchName && this.diagonalPairs) {
            for (const p of this.diagonalPairs) {
                if (p[0].toLowerCase() === norm) { matchName = p[1]; relation = 'diagonal'; break; }
                if (p[1].toLowerCase() === norm) { matchName = p[0]; relation = 'diagonal'; break; }
            }
        }
        // 3. Controlateral pairs
        if (!matchName && this.controlateralPairs) {
            for (const p of this.controlateralPairs) {
                if (p[0].toLowerCase() === norm) { matchName = p[1]; relation = 'controlateral'; break; }
                if (p[1].toLowerCase() === norm) { matchName = p[0]; relation = 'controlateral'; break; }
            }
        }

        if (!matchName) return null;
        const obj = this.getByName(matchName);
        if (!obj) return { name: matchName, relation: relation };
        return Object.assign({}, obj, { relation: relation });
    };

    CartograffectModel.getSymmetryPair = function(name) {
        const opp = this.getOpposite(name);
        return opp ? opp.name : null;
    };

    // Exportation
    if (typeof module !== 'undefined' && module.exports) {
        module.exports = CartograffectModel;
    } else {
        root.CartograffectModel = CartograffectModel;
    }
})(typeof window !== 'undefined' ? window : this);
