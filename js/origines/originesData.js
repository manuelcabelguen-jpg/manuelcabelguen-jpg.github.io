// @ts-check
/**
 * Données éditoriales et pédagogiques de la section
 * « Les Origines : Pourquoi nos émotions ne sont pas des anomalies ».
 *
 * Contenu autonome centré exclusivement sur la philosophie des affects
 * et le Traitement Prédictif.
 */
(function (global) {
    'use strict';

    /** @typedef {'bottom-up' | 'top-down' | 'balance' | 'neutral'} OrigAccent */

    /**
     * @typedef {Object} AuthorProfile
     * @property {string} id
     * @property {string} name
     * @property {string} meta
     * @property {string} role
     * @property {string} portrait
     * @property {string} alt
     * @property {OrigAccent} accent
     */

    /**
     * @typedef {Object} VisualAsset
     * @property {string} id
     * @property {string} src
     * @property {number} width
     * @property {number} height
     * @property {string} ratio
     * @property {string} alt
     * @property {string} eyebrow
     * @property {string} caption
     */

    /** @type {Record<string, AuthorProfile>} */
    const AUTHORS = {
        spinoza: {
            id: 'spinoza',
            name: 'Baruch Spinoza',
            meta: '1632–1677 · Philosophie moderne',
            role: 'Unité substance corps-esprit, conatus et naturalisation des affects (Éthique, 1677)',
            portrait: 'assets/images/origines/portrait-spinoza.webp',
            alt: 'Portrait éditorial monochrome chaleureux de Baruch Spinoza, cheveux longs ondulés et col blanc du XVIIe siècle',
            accent: 'bottom-up'
        },
        descartes: {
            id: 'descartes',
            name: 'René Descartes',
            meta: '1596–1650 · Philosophie & physiologie',
            role: 'Union substantielle, mécanique attentionnelle et admiration primitive (Les Passions de l’âme, 1649)',
            portrait: 'assets/images/origines/portrait-descartes.webp',
            alt: 'Portrait éditorial monochrome chaleureux de René Descartes, chevelure sombre, moustache et col du XVIIe siècle',
            accent: 'top-down'
        },
        friston: {
            id: 'friston',
            name: 'Karl Friston',
            meta: 'Neurosciences computationnelles',
            role: 'Principe de l’énergie libre, traitement prédictif et inférence active (2010)',
            portrait: 'assets/images/origines/portrait-friston.webp',
            alt: 'Portrait éditorial monochrome sobre de Karl Friston, chercheur en neurosciences computationnelles',
            accent: 'top-down'
        },
        damasio: {
            id: 'damasio',
            name: 'Antonio Damasio',
            meta: 'Neurologie & neurosciences affectives',
            role: 'Ancrage homéostatique, marqueurs somatiques et continuité corps-esprit (1994)',
            portrait: 'assets/images/origines/portrait-damasio.webp',
            alt: 'Portrait éditorial monochrome sobre d’Antonio Damasio, neurologue, portant de fines lunettes',
            accent: 'bottom-up'
        },
        kambouchner: {
            id: 'kambouchner',
            name: 'Denis Kambouchner',
            meta: 'Philosophie · Spécialiste de Descartes',
            role: 'Réévaluation de l’union substantielle et nuance critique sur « l’erreur de Descartes » (2010, 2018)',
            portrait: 'assets/images/origines/portrait-kambouchner.webp',
            alt: 'Portrait éditorial monochrome sobre de Denis Kambouchner, philosophe spécialiste de Descartes',
            accent: 'top-down'
        }
    };

    /** @type {Record<string, VisualAsset>} */
    const VISUALS = {
        hero: {
            id: 'hero',
            src: 'assets/images/origines/hero-pierre-cafe-conscience.webp',
            width: 1440,
            height: 810,
            ratio: '16 / 9',
            eyebrow: 'Fil conducteur · De la pierre au sujet prédictif',
            alt: 'Illustration éditoriale sur fond blanc reliant de gauche à droite une pierre en chute libre, une tasse de café fumante aux volutes terracotta et un entrelacs de courants ascendants terracotta et descendants indigo convergeant vers une figure géométrique d’équilibre',
            caption: 'De l’inertie physique à la surprise sensorielle d’un café matinal, jusqu’à la boucle entre flux ascendant corporel et anticipation descendante.'
        },
        inertie: {
            id: 'inertie',
            src: 'assets/images/origines/inertie-a-la-vie.webp',
            width: 1200,
            height: 900,
            ratio: '4 / 3',
            eyebrow: 'Seuil du vivant · Continuité physique → biologique → réflexive',
            alt: 'Illustration éditoriale en trois temps sur fond blanc : à gauche une pierre soumise à la gravité, au centre un bloc équipé de capteurs en laiton réagissant mécaniquement, à droite un organisme vivant auto-organisé parcouru de courants ocre et indigo',
            caption: 'Trois régimes d’organisation : la chute purement mécanique, la réactivité de capteur sans enjeu vital, puis l’auto-préservation active du vivant.'
        },
        cafe: {
            id: 'cafe',
            src: 'assets/images/origines/epreuve-cafe-matinal.webp',
            width: 1200,
            height: 900,
            ratio: '4 / 3',
            eyebrow: 'Expérience du matin · Écart de prédiction',
            alt: 'Illustration éditoriale sur fond blanc d’une tasse de café d’où s’élève une onde sensorielle vive ocre-terracotta percutant un voile descendant indigo, produisant une interférence qui se divise en deux arcs de résolution émeraude et indigo',
            caption: 'Le choc d’une amertume inattendue contre l’attente mentale d’un café sucré engendre un écart de prédiction que deux voies complémentaires peuvent résorber.'
        },
        dialogue: {
            id: 'dialogue',
            src: 'assets/images/origines/dialogue-spinoza-descartes.webp',
            width: 1440,
            height: 810,
            ratio: '16 / 9',
            eyebrow: 'Convergence philosophique · XVIIe siècle & neurosciences',
            alt: 'Illustration symbolique en miroir sur fond blanc montrant à gauche des filaments organiques et pulsations chaudes ocre-terracotta autour d’un cristal unifié, et à droite des lentilles optiques en laiton et faisceaux indigo convergeant vers un œil géométrique, s’engrenant harmonieusement au centre',
            caption: 'Deux regards qui s’emboîtent : l’élan vital corporel cherchant à persévérer dans son être et la précision optique d’une attention mise en éveil.'
        }
    };

    const TOC_ITEMS = [
        { id: 'origines-ouverture', shortLabel: 'Ouverture', title: 'Introduction · Le mouvement et la conscience' },
        { id: 'origines-inertie-vie', shortLabel: '1. Inertie → Vie', title: '1. De l’inertie à la vie' },
        { id: 'origines-double-dynamique', shortLabel: '2. Double dynamique', title: '2. La double dynamique' },
        { id: 'origines-spinoza-descartes', shortLabel: '3. Spinoza & Descartes', title: '3. Spinoza et Descartes' },
        { id: 'origines-references', shortLabel: 'Références', title: 'Références & Penseurs' }
    ];

    /**
     * Paliers interactifs « De la pierre au sujet ».
     */
    const STONE_STAGES = [
        {
            index: 0,
            badge: 'Palier 1 · Inertie physique',
            title: 'La pierre inerte',
            subtitle: 'Chute libre, choc mécanique, transfert d’énergie — aucune expérience intérieure',
            summary: 'Une pierre qui tombe obéit intégralement aux lois de la gravitation et de la mécanique. Lorsqu’elle heurte le sol, de l’énergie cinétique est dissipée sous forme de chaleur et de vibration, mais personne n’est « là » pour éprouver ce choc.',
            mechanism: 'Subit les forces extérieures sans référence à soi ni frontière active.',
            relationToExistence: 'Nulle : sa fragmentation ou sa conservation ne lui importent en rien.',
            accent: /** @type {OrigAccent} */ ('neutral'),
            metrics: {
                autonomie: 5,
                regulation: 0,
                subjectivite: 0
            },
            labels: {
                autonomie: 'Mouvement subi',
                regulation: 'Aucune boucle interne',
                subjectivite: 'Zéro conscience'
            }
        },
        {
            index: 1,
            badge: 'Palier 2 · Réactivité câblée',
            title: 'La pierre équipée de capteurs',
            subtitle: 'Réaction automatisée externe, mais aucun souci de sa propre existence',
            summary: 'Ajoutons à cette pierre un accéléromètre, une cellule photoélectrique et un petit actionneur : elle peut désormais freiner ou bipper à l’approche d’un obstacle. Pourtant, ce déclenchement reste purement mécanique — le dispositif ignore s’il continue ou non d’exister.',
            mechanism: 'Couplage entrée-sortie programmé de l’extérieur (stimulus → réponse mécanique).',
            relationToExistence: 'Indifférente : si sa batterie s’épuise, aucun enjeu biologique ne s’alarme.',
            accent: /** @type {OrigAccent} */ ('neutral'),
            metrics: {
                autonomie: 28,
                regulation: 25,
                subjectivite: 0
            },
            labels: {
                autonomie: 'Réaction externe',
                regulation: 'Seuil câblé sans enjeu',
                subjectivite: 'Toujours zéro conscience'
            }
        },
        {
            index: 2,
            badge: 'Palier 3 · Seuil biologique',
            title: 'L’organisme vivant',
            subtitle: 'Automouvement orienté vers la préservation de son intégrité',
            summary: 'Avec le vivant apparaît une frontière active qui distingue le dedans du dehors. L’organisme se meut de lui-même, compense activement les perturbations et maintient ses paramètres vitaux dans des bornes viables : l’erreur n’est plus neutre, elle menace la survie.',
            mechanism: 'Auto-organisation métabolique et régulation active face aux écarts du milieu.',
            relationToExistence: 'Orientée : persévérer dans son organisation devient la norme même de chaque réaction.',
            accent: /** @type {OrigAccent} */ ('bottom-up'),
            metrics: {
                autonomie: 74,
                regulation: 78,
                subjectivite: 45
            },
            labels: {
                autonomie: 'Automouvement orienté',
                regulation: 'Homéostasie active',
                subjectivite: 'Sentience vitale naissante'
            }
        },
        {
            index: 3,
            badge: 'Palier 4 · Sujet prédictif',
            title: 'Le sujet conscient',
            subtitle: 'Émergence de l’esprit, de la conscience d’être à la conscience de soi',
            summary: 'Lorsque la régulation du mouvement devient suffisamment profonde et anticipatrice, l’organisme ne se contente plus de corriger le présent : il simule l’avenir, éprouve intérieurement la valeur des écarts sous forme d’affects et se sait sujet de son expérience.',
            mechanism: 'Boucle prédictive hiérarchique intégrant signaux corporels ascendants et modèles anticipateurs descendants.',
            relationToExistence: 'Réflexive : de la conscience d’être (pour se mouvoir) à la conscience de soi (pour ressentir).',
            accent: /** @type {OrigAccent} */ ('top-down'),
            metrics: {
                autonomie: 96,
                regulation: 95,
                subjectivite: 98
            },
            labels: {
                autonomie: 'Agentivité intentionnelle',
                regulation: 'Allostasie & anticipation',
                subjectivite: 'Conscience de soi incarnée'
            }
        }
    ];

    /**
     * Frise de la généalogie continue.
     */
    const GENEALOGY_STEPS = [
        {
            id: 'mouvement',
            label: 'Mouvement',
            stageIndex: 0,
            caption: 'Déplacement physique et interaction mécanique dans l’espace : condition matérielle sans intériorité.'
        },
        {
            id: 'vie',
            label: 'Vie',
            stageIndex: 2,
            caption: 'Apparition d’une membrane et d’un métabolisme qui transforment les chocs externes en enjeux vitaux.'
        },
        {
            id: 'autonomie',
            label: 'Autonomie',
            stageIndex: 2,
            caption: 'Capacité d’initier son propre mouvement et de réguler activement ses échanges avec l’environnement.'
        },
        {
            id: 'esprit',
            label: 'Esprit',
            stageIndex: 3,
            caption: 'Modélisation interne du monde et du corps permettant d’anticiper les perturbations avant qu’elles ne frappent.'
        },
        {
            id: 'conscience-soi',
            label: 'Conscience de soi',
            stageIndex: 3,
            caption: 'Repli réflexif où la régulation du vivant devient éprouvé subjectif, émotion et récit de soi.'
        }
    ];

    /**
     * Comparateur visuel des deux flux sur 5 dimensions strictement fonctionnelles et phénoménologiques
     * (aucun modèle cognitif tiers cité).
     */
    const COMPARISON_DIMENSIONS = [
        {
            id: 'vecu',
            dimension: 'Expérience vécue',
            bottomUp: 'Ressenti immédiat et pré-réflexif ancré dans la chair : tension viscérale, variation du rythme corporel et saisie sensorielle directe (intéroception et extéroception).',
            topDown: 'Déploiement intentionnel, centrifuge et agentif : mise en scène de représentations mentales, anticipation, planification d’action et symbolisation consciente.'
        },
        {
            id: 'predictive',
            dimension: 'Dynamique prédictive',
            bottomUp: 'Remontée des écarts de prédiction depuis les surfaces sensorielles et viscérales, pondérés par la précision (fiabilité) estimée de chaque signal.',
            topDown: 'Émission descendante de prédictions de haut niveau guidant à la fois l’interprétation du monde (inférence perceptive) et l’action motrice (inférence active).'
        },
        {
            id: 'regulation',
            dimension: 'Mode de régulation',
            bottomUp: 'Régulation réactive et homéostatique : rapide, automatique, déclenchée dès qu’une variable interne ou sensorielle dévie de son point d’équilibre.',
            topDown: 'Régulation proactive et allostatique : plus lente et délibérative, anticipant les besoins futurs avant que le déséquilibre ne survienne.'
        },
        {
            id: 'moteur',
            dimension: 'Moteur primordial',
            bottomUp: 'La Surprise — le jaillissement d’un écart irréductible entre ce que le corps éprouve à l’instant présent et ce qui était attendu.',
            topDown: 'L’Anticipation — la projection active d’un futur probable ou désiré qui oriente l’attention et prépare l’organisme à l’action.'
        },
        {
            id: 'portee',
            dimension: 'Portée cognitive',
            bottomUp: 'Ancrée dans le ressenti corporel immédiat, la mobilisation énergétique de l’organisme et le contrôle perceptivo-moteur en temps réel.',
            topDown: 'Mobilisant le langage, les normes culturelles, le récit autobiographique et la réflexion consciente sur le sens de ce qui est vécu.'
        }
    ];

    /**
     * Étapes du simulateur « L'épreuve du café matinal ».
     */
    const COFFEE_STEPS = [
        {
            index: 0,
            stepLabel: 'Étape 1 / 4',
            title: 'Anticipation descendante',
            flowTag: 'Flux descendant (top-down)',
            flowAccent: /** @type {OrigAccent} */ ('top-down'),
            headline: '« Le café que je porte à mes lèvres sera doux et sucré. »',
            narrative: 'Avant même la première gorgée, votre esprit projette une attente précise issue de vos habitudes matinales. Les prédictions descendantes préparent les récepteurs gustatifs à reconnaître une saveur ronde et sucrée.',
            tension: 12,
            budgetSpent: 15,
            predictiveState: 'Accord attendu · Écart quasi nul',
            svgMode: 'anticipation'
        },
        {
            index: 1,
            stepLabel: 'Étape 2 / 4',
            title: 'Surprise sensorielle ascendante',
            flowTag: 'Flux ascendant (bottom-up)',
            flowAccent: /** @type {OrigAccent} */ ('bottom-up'),
            headline: 'Dès le contact avec la langue : une amertume sèche et inattendue.',
            narrative: 'Quelqu’un a oublié le sucre — ou remplacé votre mélange habituel par un espresso très corsé. Un signal gustatif et viscéral puissant remonte à contre-courant de l’attente initiale.',
            tension: 84,
            budgetSpent: 48,
            predictiveState: 'Rupture sensorielle · Alerte immédiate',
            svgMode: 'surprise'
        },
        {
            index: 2,
            stepLabel: 'Étape 3 / 4',
            title: 'Invalidation du modèle',
            flowTag: 'Collision des deux flux',
            flowAccent: /** @type {OrigAccent} */ ('bottom-up'),
            headline: 'L’écart de prédiction déclenche une micro-émotion corporelle.',
            narrative: 'Votre modèle anticipateur vient d’être pris en défaut : la prédiction « café sucré » ne colle plus aux données sensorielles. Le corps réagit (grimace légère, sursaut d’attention) car cet écart réclame une résolution immédiate.',
            tension: 92,
            budgetSpent: 72,
            predictiveState: 'Écart maximal · Tension à résorber',
            svgMode: 'invalidation'
        },
        {
            index: 3,
            stepLabel: 'Étape 4 / 4',
            title: 'Arbitrage attentionnel',
            flowTag: 'Budget adaptatif fini',
            flowAccent: /** @type {OrigAccent} */ ('balance'),
            headline: 'Choisissez comment résorber l’écart avec vos ressources du moment.',
            narrative: 'Face à un budget attentionnel et énergétique fini, le système prédictif dispose de deux voies pour faire coïncider de nouveau attente et réalité : agir sur la tasse, ou réviser ce qu’il attend d’elle.',
            tension: 24,
            budgetSpent: 100,
            predictiveState: 'Résolution engagée · Retour à l’équilibre',
            svgMode: 'arbitrage'
        }
    ];

    const COFFEE_STRATEGIES = {
        active: {
            id: 'active',
            label: 'Agir sur le monde',
            sublabel: 'Inférence active',
            actionExample: 'Ajouter un morceau de sucre ou reposer la tasse',
            explanation: 'Vous modifiez l’environnement matériel pour rendre les futures entrées sensorielles conformes à votre modèle initial (« un café sucré »). L’action physique contraint le réel à rejoindre la prédiction.',
            effortCost: 68,
            modelShift: 18,
            residualTension: 14,
            verdict: 'Le modèle interne reste inchangé : c’est la réalité gustative qui est transformée par votre geste.',
            accent: /** @type {OrigAccent} */ ('top-down')
        },
        perceptive: {
            id: 'perceptive',
            label: 'Réviser le modèle interne',
            sublabel: 'Inférence perceptive',
            actionExample: 'Mettre à jour vos attentes et apprivoiser l’amertume',
            explanation: 'Au lieu de transformer la tasse, vous assouplissez la confiance accordée à votre prédiction initiale et apprenez une nouvelle attente (« ce café-ci se déguste noir et amer »).',
            effortCost: 34,
            modelShift: 86,
            residualTension: 12,
            verdict: 'La tasse n’a pas changé, mais l’écart s’éteint : votre modèle interne s’est adapté à la réalité.',
            accent: /** @type {OrigAccent} */ ('balance')
        }
    };

    const THREE_LEVEL_BRIDGE = [
        {
            level: 'Niveau 1 · Métaphysique',
            concept: 'Conatus — persévérer dans son être',
            authorId: 'spinoza',
            citation: 'Spinoza (1677)',
            description: 'Chaque être s’efforce autant qu’il est en lui de persévérer dans son être : les affects traduisent directement l’augmentation ou la diminution de cette puissance d’agir.',
            accent: /** @type {OrigAccent} */ ('bottom-up')
        },
        {
            level: 'Niveau 2 · Biologique',
            concept: 'Homéostasie et allostasie',
            authorId: 'damasio',
            citation: 'Damasio (1994)',
            description: 'Les émotions et les marqueurs somatiques prolongent la régulation vitale : ils signalent dans la chair ce qui favorise ou menace l’intégrité de l’organisme.',
            accent: /** @type {OrigAccent} */ ('bottom-up')
        },
        {
            level: 'Niveau 3 · Computationnel',
            concept: 'Minimisation de l’énergie libre',
            authorId: 'friston',
            citation: 'Friston (2010)',
            description: 'Pour continuer d’exister face à la dispersion du milieu, un organisme vivant doit borner la surprise en réduisant continuellement ses écarts de prédiction.',
            accent: /** @type {OrigAccent} */ ('top-down')
        }
    ];

    /**
     * Cartes interactives « Les passions primitives en mode bayésien ».
     */
    const BAYESIAN_PASSIONS = [
        {
            id: 'admiration',
            title: 'Admiration',
            articles: 'Descartes · Art. 53, 70 & 71',
            bayesianTag: 'Écart de prédiction neutre & modulateur de gain attentionnel',
            accent: /** @type {OrigAccent} */ ('top-down'),
            shortHint: 'Surprise pure sans valeur bonne ni mauvaise : ouverture maximale de l’attention.',
            cartesianText: 'Première de toutes les passions, l’admiration saisit l’esprit devant ce qui lui paraît nouveau ou extraordinaire avant même qu’il ne sache si l’objet lui est convenable ou nuisible.',
            predictiveReading: 'En termes prédictifs, c’est le moment où un écart de prédiction survient sans valence encore assignée : le système augmente brutalement la précision (le « gain ») accordée aux signaux sensoriels pour apprendre vite et suspend l’impulsion.'
        },
        {
            id: 'amour-haine',
            title: 'Amour / Haine',
            articles: 'Descartes · Art. 56, 79 & 80',
            bayesianTag: 'Valeur des a priori de survie',
            accent: /** @type {OrigAccent} */ ('bottom-up'),
            shortHint: 'Évaluation de ce qui soutient ou menace durablement l’intégrité du sujet.',
            cartesianText: 'L’amour dispose l’âme à se joindre de volonté aux objets qui lui paraissent convenables ; la haine l’incite à se séparer de ceux qui se présentent comme nuisibles ou incompatibles.',
            predictiveReading: 'Dans une architecture prédictive, cette polarité reflète la structure des a priori homéostatiques et adaptatifs : les états vers lesquels l’organisme converge pour se maintenir en vie vs ceux qu’il doit tenir à distance.'
        },
        {
            id: 'desir',
            title: 'Désir',
            articles: 'Descartes · Art. 57 & 86',
            bayesianTag: 'Moteur de l’inférence active',
            accent: /** @type {OrigAccent} */ ('top-down'),
            shortHint: 'Projection motrice tournée vers l’avenir pour réaliser un état attendu.',
            cartesianText: 'Tourné non vers le présent mais vers l’avenir, le désir agite le cœur et dispose le corps à produire les mouvements capables d’acquérir un bien ou d’écarter un mal futur.',
            predictiveReading: 'C’est l’expression vécue de l’inférence active : lorsque l’organisme donne du poids à un futur préféré, l’écart entre ce futur et le présent génère une commande motrice pour transformer le monde.'
        },
        {
            id: 'joie-tristesse',
            title: 'Joie / Tristesse',
            articles: 'Descartes · Art. 61, 91 & 92',
            bayesianTag: 'Dynamique temporelle de la valence (taux de variation de l’écart)',
            accent: /** @type {OrigAccent} */ ('balance'),
            shortHint: 'Pente d’amélioration ou de dégradation de l’ajustement entre modèle et monde.',
            cartesianText: 'La joie naît lorsque l’âme jouit d’un bien qui renforce son état ; la tristesse marque l’épreuve d’un mal ou d’un défaut qui restreint sa puissance d’agir.',
            predictiveReading: 'La valence affective ne mesure pas seulement l’erreur instantanée, mais son évolution dans le temps : lorsque les écarts de prédiction se résorbent plus vite que prévu, la pente est positive (joie) ; lorsqu’ils s’accumulent sans issue, elle devient négative (tristesse).'
        }
    ];

    /**
     * Références bibliographiques exactes (parcours complet en 8 paliers).
     */
    const REFERENCES = [
        {
            key: 'Barrett (2017)',
            citation: 'Barrett, L. F. (2017). How Emotions Are Made: The Secret Life of the Brain. Boston : Houghton Mifflin Harcourt.',
            note: 'Approche constructionniste : rôle des concepts, du contexte socioculturel et de la prédiction dans la différenciation des émotions.',
            authorId: 'friston'
        },
        {
            key: 'Clark (2013)',
            citation: 'Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. Behavioral and Brain Sciences, 36(3), 181–204.',
            note: 'Synthèse du paradigme du cerveau prédictif liant perception, action et réduction continue des erreurs de prédiction.',
            authorId: 'friston'
        },
        {
            key: 'Damasio (1994)',
            citation: 'Damasio, A. R. (1994). Descartes’ Error: Emotion, Reason, and the Human Brain. New York : G. P. Putnam’s Sons. (Trad. fr. L’Erreur de Descartes : la raison des émotions, Paris, Odile Jacob, 1995.)',
            note: 'Montre que le raisonnement lucide et la décision dépendent des signaux homéostatiques et des marqueurs somatiques.',
            authorId: 'damasio'
        },
        {
            key: 'Darwin (1872)',
            citation: 'Darwin, C. (1872). The Expression of the Emotions in Man and Animals. London : John Murray.',
            note: 'Fonde l’étude évolutive de la continuité expressive et adaptative des émotions entre l’animal et l’humain.',
            authorId: 'damasio'
        },
        {
            key: 'Descartes (1649)',
            citation: 'Descartes, R. (1649). Les Passions de l’âme. Paris : Henry Le Gras.',
            note: 'Analyse l’union substantielle de l’âme et du corps, le rôle protecteur des passions et le statut inaugural de l’admiration (art. 53, 70 et 71).',
            authorId: 'descartes'
        },
        {
            key: 'Ekman (1992)',
            citation: 'Ekman, P. (1992). An argument for basic emotions. Cognition and Emotion, 6(3–4), 169–200.',
            note: 'Définit l’approche évolutive et discrète des familles d’émotions de base universelles.',
            authorId: 'damasio'
        },
        {
            key: 'Friston (2010)',
            citation: 'Friston, K. (2010). The free-energy principle: a unified brain theory? Nature Reviews Neuroscience, 11(2), 127–138.',
            note: 'Formule la dynamique commune liant perception, action et maintien de l’intégrité biologique par minimisation des écarts de prédiction.',
            authorId: 'friston'
        },
        {
            key: 'Hippocrate (Ve–IVe s. av. J.-C.)',
            citation: 'Corpus hippocratique (Ve–IVe siècle av. J.-C.). De la nature de l’homme (trad. J. Jouanna). Paris : Les Belles Lettres.',
            note: 'Premier ancrage physiologique : attribue les dispositions affectives et le tempérament à l’équilibre interne du corps plutôt qu’aux dieux.',
            authorId: 'spinoza'
        },
        {
            key: 'Kambouchner (2010, 2018)',
            citation: 'Kambouchner, D. (2010). Émotions et raison chez Descartes : l’erreur de Damasio. In S. Roux (dir.), Les Émotions. Paris : Vrin. — & Kambouchner, D. (2018). Oublier Descartes ? Les Passions de l’âme et les théories modernes des émotions. Acta Universitatis Carolinae — Philologica, 2018(3), 11–22.',
            note: 'Réhabilite la psychologie cartésienne de l’incarnation contre le stéréotype d’un dualisme désincarné.',
            authorId: 'kambouchner'
        },
        {
            key: 'Panksepp (1998)',
            citation: 'Panksepp, J. (1998). Affective Neuroscience: The Foundations of Human and Animal Emotions. New York : Oxford University Press.',
            note: 'Identifie les circuits affectifs sous-corticaux primaires partagés chez les mammifères (exploration, peur, rage, panique, jeu, soin).',
            authorId: 'damasio'
        },
        {
            key: 'Platon (IVe s. av. J.-C.)',
            citation: 'Platon (IVe siècle av. J.-C.). La République (Livre IV, 436a–444e) & Phèdre (246a–254e).',
            note: 'Modélise le conflit intérieur et la régulation des passions via la tripartition de l’âme : raison (logos), ardeur (thymos) et appétits (épithymia).',
            authorId: 'descartes'
        },
        {
            key: 'Rolls (2014)',
            citation: 'Rolls, E. T. (2014). Emotion and Decision-Making Explained. Oxford : Oxford University Press.',
            note: 'Définit rigoureusement les émotions comme des états déclenchés par la présentation, le maintien ou l’omission de récompenses et de punitions.',
            authorId: 'friston'
        },
        {
            key: 'Rothbaum, Weisz & Snyder (1982)',
            citation: 'Rothbaum, F., Weisz, J. R., & Snyder, S. S. (1982). Changing the world and changing the self: A two-process model of perceived control. Journal of Personality and Social Psychology, 42(1), 5–37.',
            note: 'Distingue contrôle primaire (modifier le monde extérieur) et contrôle secondaire (ajuster ses attentes internes pour s’accorder au réel).',
            authorId: 'spinoza'
        },
        {
            key: 'Russell (1980)',
            citation: 'Russell, J. A. (1980). A circumplex model of affect. Journal of Personality and Social Psychology, 39(6), 1161–1178.',
            note: 'Représente les états affectifs dans un espace continu bidimensionnel structuré par la valence et l’activation.',
            authorId: 'damasio'
        },
        {
            key: 'Scherer (2009)',
            citation: 'Scherer, K. R. (2009). The dynamic architecture of emotion: Evidence for the component process model. Cognition and Emotion, 23(7), 1307–1351.',
            note: 'Modélise l’émotion comme processus dynamique d’évaluation cognitive (appraisal) de la situation.',
            authorId: 'descartes'
        },
        {
            key: 'Spinoza (1677)',
            citation: 'Spinoza, B. (1677). Éthique (Ethica, ordine geometrico demonstrata), Partie III : De l’origine et de la nature des affects. Amsterdam : Opera Posthuma.',
            note: 'Fonde le concept de conatus et l’identité d’expression entre modification du corps et idée de l’esprit.',
            authorId: 'spinoza'
        }
    ];

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.DATA = {
        AUTHORS,
        VISUALS,
        TOC_ITEMS,
        STONE_STAGES,
        GENEALOGY_STEPS,
        COMPARISON_DIMENSIONS,
        COFFEE_STEPS,
        COFFEE_STRATEGIES,
        THREE_LEVEL_BRIDGE,
        BAYESIAN_PASSIONS,
        REFERENCES
    };
})(window);
