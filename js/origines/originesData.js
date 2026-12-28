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
     * @property {string} initials
     * @property {OrigAccent} accent
     */

    /** @type {Record<string, AuthorProfile>} */
    const AUTHORS = {
        spinoza: {
            id: 'spinoza',
            name: 'Baruch Spinoza',
            meta: '1632-1677 · Philosophie moderne',
            role: 'Unité substance corps-esprit, conatus et naturalisation des affects (Éthique, 1677)',
            initials: 'BS',
            accent: 'bottom-up'
        },
        descartes: {
            id: 'descartes',
            name: 'René Descartes',
            meta: '1596-1650 · Philosophie & physiologie',
            role: 'Union substantielle, mécanique attentionnelle et admiration primitive (Les Passions de l’âme, 1649)',
            initials: 'RD',
            accent: 'top-down'
        },
        friston: {
            id: 'friston',
            name: 'Karl Friston',
            meta: 'Neurosciences computationnelles',
            role: 'Principe de l’énergie libre, traitement prédictif et inférence active (2010)',
            initials: 'KF',
            accent: 'top-down'
        },
        damasio: {
            id: 'damasio',
            name: 'Antonio Damasio',
            meta: 'Neurologie & neurosciences affectives',
            role: 'Ancrage homéostatique, marqueurs somatiques et continuité corps-esprit (1994)',
            initials: 'AD',
            accent: 'bottom-up'
        },
        kambouchner: {
            id: 'kambouchner',
            name: 'Denis Kambouchner',
            meta: 'Philosophie · Spécialiste de Descartes',
            role: 'Réévaluation de l’union substantielle et nuance critique sur « l’erreur de Descartes » (2010, 2018)',
            initials: 'DK',
            accent: 'top-down'
        }
    };

    const TOC_ITEMS = [
        { id: 'origines-ouverture', shortLabel: 'Ouverture', title: 'Introduction · Le mouvement et la conscience' },
        { id: 'origines-inertie-vie', shortLabel: '1. Inertie → Vie', title: '1. De l’inertie à la vie' },
        { id: 'origines-double-dynamique', shortLabel: '2. Double dynamique', title: '2. La double dynamique' },
        { id: 'origines-spinoza-descartes', shortLabel: '3. Spinoza & Descartes', title: '3. Spinoza et Descartes' },
        { id: 'origines-references', shortLabel: 'Références', title: 'Références bibliographiques' }
    ];

    /**
     * Paliers interactifs « De la pierre au sujet ».
     */
    const STONE_STAGES = [
        {
            index: 0,
            badge: 'Palier 1 · Inertie physique',
            title: 'La pierre inerte',
            subtitle: 'Chute libre, choc mécanique, transfert d’énergie : aucune expérience intérieure',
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
            summary: 'Ajoutons à cette pierre un accéléromètre, une cellule photoélectrique et un petit actionneur : elle peut désormais freiner ou bipper à l’approche d’un obstacle. Pourtant, ce déclenchement reste purement mécanique : le dispositif ignore s’il continue ou non d’exister.',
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
            bottomUp: 'La Surprise : le jaillissement d’un écart irréductible entre ce que le corps éprouve à l’instant présent et ce qui était attendu.',
            topDown: 'L’Anticipation : la projection active d’un futur probable ou désiré qui oriente l’attention et prépare l’organisme à l’action.'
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
            narrative: 'Quelqu’un a oublié le sucre, ou remplacé votre mélange habituel par un espresso très corsé. Un signal gustatif et viscéral puissant remonte à contre-courant de l’attente initiale.',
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
            concept: 'Conatus : persévérer dans son être',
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
            bayesianTag: 'Dynamique temporelle de la valence : vitesse de résolution de l’incertitude (Joffily & Coricelli, 2013 ; Van de Cruys, 2017)',
            accent: /** @type {OrigAccent} */ ('balance'),
            shortHint: 'Pente d’amélioration ou de dégradation de l’ajustement entre modèle et monde.',
            cartesianText: 'La joie naît lorsque l’âme jouit d’un bien qui renforce son état ; la tristesse marque l’épreuve d’un mal ou d’un défaut qui restreint sa puissance d’agir.',
            predictiveReading: 'Sur le plan formel, Joffily et Coricelli (2013) puis Van de Cruys (2017) définissent la valence comme la vitesse de résolution de l’incertitude : elle ne mesure pas seulement l’erreur instantanée, mais son évolution dans le temps. Lorsque les écarts de prédiction se résorbent plus vite que prévu, la pente est positive (joie) ; lorsqu’ils s’accumulent sans issue, elle devient négative (tristesse).'
        }
    ];

    /**
     * Bibliographie unifiée, dédoublonnée et triée alphabétiquement (105 références, format APA 7).
     */
    const REFERENCES = [
        {
            key: 'Adolphs & Anderson (2018)',
            citationHtml: 'Adolphs, R., &amp; Anderson, D. J. (2018). <em>The neuroscience of emotion: A new synthesis</em>. Princeton University Press.',
            note: 'Distingue rigoureusement les états émotionnels fonctionnels (partagés entre espèces) des sentiments subjectifs conscients.'
        },
        {
            key: 'American Psychiatric Association (1980)',
            citationHtml: 'American Psychiatric Association. (1980). <em>Diagnostic and statistical manual of mental disorders</em> (3<sup>e</sup> éd.). American Psychiatric Association.',
            note: 'Marque le tournant descriptif et athéorique de la nosographie psychiatrique moderne en standardisant les critères diagnostiques observables.'
        },
        {
            key: 'American Psychiatric Association (2022)',
            citationHtml: 'American Psychiatric Association. (2022). <em>Diagnostic and statistical manual of mental disorders</em> (5<sup>e</sup> éd., révision du texte). https://doi.org/10.1176/appi.books.9780890425787',
            note: 'Édition contemporaine de référence de la classification catégorielle des troubles mentaux et des troubles de l’humeur.'
        },
        {
            key: 'Aristote (IVe s. av. J.-C.)',
            citationHtml: 'Aristote. (IV<sup>e</sup> siècle av. J.-C.). <em>Rhétorique</em> (Livre II, 1378a-1388b) &amp; <em>De l’âme</em> (<em>De Anima</em>, I, 1, 403a).',
            note: 'Définit les passions comme des formes incarnées (logoi enhyloi) et propose dans la Rhétorique la première typologie cognitive et motrice (kinèsis) des affects.'
        },
        {
            key: 'Arnold (1960)',
            citationHtml: 'Arnold, M. B. (1960). <em>Emotion and personality</em>. Columbia University Press.',
            note: ''
        },
        {
            key: 'Barrett (2006)',
            citationHtml: 'Barrett, L. F. (2006). Are emotions natural kinds? <em>Perspectives on Psychological Science</em>, <em>1</em>(1), 28-58.',
            note: ''
        },
        {
            key: 'Barrett (2017)',
            citationHtml: 'Barrett, L. F. (2017). <em>How emotions are made: The secret life of the brain</em>. Houghton Mifflin Harcourt.',
            note: 'Approche constructionniste : rôle des concepts, du contexte socioculturel et de la prédiction dans la différenciation des émotions.'
        },
        {
            key: 'Barrett & Simmons (2015)',
            citationHtml: 'Barrett, L. F., &amp; Simmons, W. K. (2015). Interoceptive predictions in the brain. <em>Nature Reviews Neuroscience</em>, <em>16</em>(7), 419-429.',
            note: ''
        },
        {
            key: 'Berridge & Robinson (2016)',
            citationHtml: 'Berridge, K. C., &amp; Robinson, T. E. (2016). Liking, wanting, and the incentive-sensitization theory of addiction. <em>American Psychologist</em>, <em>71</em>(8), 670-679. https://doi.org/10.1037/amp0000059',
            note: 'Dissocie empiriquement la saillance incitative motrice (wanting) du plaisir hédonique consommé (liking).'
        },
        {
            key: 'Bleuler (1911)',
            citationHtml: 'Bleuler, E. (1911). <em>Dementia praecox oder Gruppe der Schizophrenien</em>. Franz Deuticke.',
            note: 'Introduit le concept d’ambivalence affective pour désigner la coexistence simultanée de sentiments opposés envers un même objet.'
        },
        {
            key: 'Bowlby (1969)',
            citationHtml: 'Bowlby, J. (1969). <em>Attachment and loss: Vol. 1. Attachment</em>. Basic Books.',
            note: 'Fonde la théorie de l’attachement en ancrant le lien relationnel précoce comme système biologique primaire de sécurité et de co-régulation affective.'
        },
        {
            key: 'Breuer & Freud (1895/1956)',
            citationHtml: 'Breuer, J., &amp; Freud, S. (1956). <em>Études sur l’hystérie</em> (A. Berman, trad.). Presses Universitaires de France. (Œuvre originale publiée en 1895).',
            note: 'Ouvrage fondateur de l’approche clinique des affects retenus et de la notion de catharsis, qui diffuse un premier lexique psychodynamique.'
        },
        {
            key: 'Cabelguen (2026)',
            citationHtml: 'Cabelguen, M. (2026). <em>Cartographie des affects : une architecture hiérarchique de l’expérience affective fondée sur le traitement prédictif</em> (Version 3.0.0) [Manuscrit théorique]. Zenodo. https://doi.org/10.5281/zenodo.24022794 (v3.0.0 : https://doi.org/10.5281/zenodo.25551357)',
            note: ''
        },
        {
            key: 'Canguilhem (1943/1966)',
            citationHtml: 'Canguilhem, G. (1966). <em>Le normal et le pathologique</em>. Presses Universitaires de France. (Œuvre originale publiée en 1943).',
            note: 'Définit la santé non comme l’absence de perturbation, mais comme la capacité normative d’un organisme à s’ajuster aux variations de son milieu.'
        },
        {
            key: 'Cannon (1927)',
            citationHtml: 'Cannon, W. B. (1927). The James-Lange theory of emotions: A critical examination and an alternative theory. <em>The American Journal of Psychology</em>, <em>39</em>(1/4), 106-124.',
            note: ''
        },
        {
            key: 'Carhart-Harris & Friston (2010)',
            citationHtml: 'Carhart-Harris, R. L., &amp; Friston, K. J. (2010). The default-mode, ego-functions and free-energy: A neurobiological account of Freudian ideas. <em>Brain</em>, <em>133</em>(4), 1265-1283. https://doi.org/10.1093/brain/awq010',
            note: 'Met en correspondance les processus psychodynamiques primaires/secondaires et la hiérarchie corticale de minimisation de l’énergie libre.'
        },
        {
            key: 'Carver & Harmon-Jones (2009)',
            citationHtml: 'Carver, C. S., &amp; Harmon-Jones, E. (2009). Anger is an approach-related affect: Evidence and implications. <em>Psychological Bulletin</em>, <em>135</em>(2), 183-204. https://doi.org/10.1037/a0013965',
            note: 'Démontre que la colère relève d’une motivation d’approche malgré sa valence négative, invalidant la confusion peur/colère du circomplexe bidimensionnel.'
        },
        {
            key: 'Carver & Scheier (1990)',
            citationHtml: 'Carver, C. S., &amp; Scheier, M. F. (1990). Origins and functions of positive and negative affect: A control-process view. <em>Psychological Review</em>, <em>97</em>(1), 19-35. https://doi.org/10.1037/0033-295X.97.1.19',
            note: 'Modèle cybernétique reliant la valence affective à la vitesse de réduction de l’écart par rapport à un but.'
        },
        {
            key: 'Clark (2013)',
            citationHtml: 'Clark, A. (2013). Whatever next? Predictive brains, situated agents, and the future of cognitive science. <em>Behavioral and Brain Sciences</em>, <em>36</em>(3), 181-204.',
            note: 'Synthèse du paradigme du cerveau prédictif liant perception, action et réduction continue des erreurs de prédiction.'
        },
        {
            key: 'Cowen & Keltner (2017)',
            citationHtml: 'Cowen, A. S., &amp; Keltner, D. (2017). Self-report captures 27 distinct categories of emotion bridged by continuous gradients. <em>Proceedings of the National Academy of Sciences</em>, <em>114</em>(38), E7900-E7909. https://doi.org/10.1073/pnas.1702247114',
            note: 'Cartographie empiriquement 27 variétés d’émotions reliées par des gradients continus plutôt que par des frontières discrètes étanches.'
        },
        {
            key: 'Craig (2002)',
            citationHtml: 'Craig, A. D. (2002). How do you feel? Interoception: The sense of the physiological condition of the body. <em>Nature Reviews Neuroscience</em>, <em>3</em>(8), 655-666. https://doi.org/10.1038/nrn894',
            note: 'Décrit les bases neuroanatomiques de l’intéroception comme sens de l’état physiologique global du corps.'
        },
        {
            key: 'Cramer (2000)',
            citationHtml: 'Cramer, P. (2000). Defense mechanisms in psychology today: Further processes for adaptation. <em>American Psychologist</em>, <em>55</em>(6), 637-646. https://doi.org/10.1037/0003-066X.55.6.637',
            note: 'Réintègre les mécanismes de défense dans la psychologie empirique contemporaine comme processus implicites d’adaptation et de régulation affective.'
        },
        {
            key: 'Damasio (1994)',
            citationHtml: 'Damasio, A. R. (1994). <em>Descartes’ Error: Emotion, Reason, and the Human Brain</em>. G. P. Putnam’s Sons. (Trad. fr. <em>L’Erreur de Descartes : la raison des émotions</em>, Odile Jacob, 1995.)',
            note: 'Montre que le raisonnement lucide et la décision dépendent des signaux homéostatiques et des marqueurs somatiques.'
        },
        {
            key: 'Damasio (1999)',
            citationHtml: 'Damasio, A. R. (1999). <em>The feeling of what happens: Body and emotion in the making of consciousness</em>. Harcourt Brace.',
            note: ''
        },
        {
            key: 'Damasio (2003)',
            citationHtml: 'Damasio, A. R. (2003). <em>Looking for Spinoza: Joy, sorrow, and the feeling brain</em>. Harcourt. (Trad. fr. <em>Spinoza avait raison : joie et tristesse, le cerveau des émotions</em>, Odile Jacob, 2003.)',
            note: 'Relie le monisme spinoziste et le conatus aux bases neurobiologiques de l’homéostasie, des émotions corporelles et des sentiments.'
        },
        {
            key: 'Darwin (1872)',
            citationHtml: 'Darwin, C. (1872). <em>The Expression of the Emotions in Man and Animals</em>. John Murray.',
            note: 'Fonde l’étude évolutive de la continuité expressive et adaptative des émotions entre l’animal et l’humain.'
        },
        {
            key: 'Descartes (1649)',
            citationHtml: 'Descartes, R. (1649). <em>Les Passions de l’âme</em>. Henry Le Gras.',
            note: 'Analyse l’union substantielle de l’âme et du corps, le rôle protecteur des passions et le statut inaugural de l’admiration (art. 53, 70 et 71).'
        },
        {
            key: 'Duchenne de Boulogne (1862)',
            citationHtml: 'Duchenne de Boulogne, G.-B. (1862). <em>Mécanisme de la physionomie humaine</em>. Renouard.',
            note: 'Premières planches photographiques électro-physiologiques des muscles faciaux, source historique reprise par Darwin (1872).'
        },
        {
            key: 'Dukes et al. (2021)',
            citationHtml: 'Dukes, D., Abrams, K., Adolphs, R., Ahmed, M. E., Beatty, A., Berridge, K. C., Broomhall, S., Brosch, T., Campos, J. J., Clay, Z., Clément, F., Cunningham, W. A., Damasio, A., Damasio, H., D’Arms, J., Davidson, J. W., de Gelder, B., Deonna, J., de Sousa, R., … Sander, D. (2021). The rise of affectivism. <em>Nature Human Behaviour</em>, <em>5</em>(7), 816-820.',
            note: ''
        },
        {
            key: 'Dukes & Sander (2024)',
            citationHtml: 'Dukes, D., &amp; Sander, D. (2024). Affectivisme et éléphant émotionnel : comment une approche componentielle peut réconcilier des théories opposées pour servir l’avenir des sciences affectives.<!-- TODO: compléter revue/éditeur/DOI -->',
            note: ''
        },
        {
            key: 'Ekman (1972)',
            citationHtml: 'Ekman, P. (1972). Universals and cultural differences in facial expressions of emotion. In J. Cole (Ed.), <em>Nebraska Symposium on Motivation</em> (Vol. 19, pp. 207-283). University of Nebraska Press.',
            note: ''
        },
        {
            key: 'Ekman (1992)',
            citationHtml: 'Ekman, P. (1992). An argument for basic emotions. <em>Cognition and Emotion</em>, <em>6</em>(3-4), 169-200.',
            note: 'Définit l’approche évolutive et discrète des familles d’émotions de base universelles.'
        },
        {
            key: 'Ekman & Ekman (2016)',
            citationHtml: 'Ekman, P., &amp; Ekman, E. (2016). <em>The Atlas of Emotions</em>. https://atlasofemotions.org',
            note: 'Cartographie lexicale par continents thématiques et intensités illustrant la diversité des organisations spatiales descriptives.'
        },
        {
            key: 'Épictète (IIe s. apr. J.-C.)',
            citationHtml: 'Épictète. (II<sup>e</sup> siècle apr. J.-C.). <em>Manuel</em> (<em>Enchiridion</em>, § 1 &amp; § 5).',
            note: 'Fonde la distinction stoïcienne entre ce qui dépend de nous (jugements, attentes) et ce qui n’en dépend pas, matrice philosophique du contrôle secondaire.'
        },
        {
            key: 'Esquirol (1838)',
            citationHtml: 'Esquirol, J.-É. (1838). <em>Des maladies mentales considérées sous les rapports médical, hygiénique et médico-légal</em> (Vols. 1-2). J.-B. Baillière.',
            note: 'Affine la nosographie descriptive des passions et des troubles de l’humeur en isolant notamment la lypémanie (mélancolie triste).'
        },
        {
            key: 'Fonagy et al. (2002)',
            citationHtml: 'Fonagy, P., Gergely, G., Jurist, E. L., &amp; Target, M. (2002). <em>Affect regulation, mentalization, and the development of the self</em>. Other Press.',
            note: 'Démontre comment la mentalisation et le miroir affectif marqué permettent à l’enfant de passer de la détresse corporelle au sentiment représenté.'
        },
        {
            key: 'Fontaine et al. (2007)',
            citationHtml: 'Fontaine, J. R. J., Scherer, K. R., Roesch, E. B., &amp; Ellsworth, P. C. (2007). The world of emotions is not two-dimensional. <em>Psychological Science</em>, <em>18</em>(12), 1050-1057. https://doi.org/10.1111/j.1467-9280.2007.02024.x',
            note: 'Établit de manière interculturelle que l’espace affectif exige, au-delà de la valence et de l’activation, le contrôle/puissance et l’imprévisibilité.'
        },
        {
            key: 'Frances (2013)',
            citationHtml: 'Frances, A. (2013). <em>Saving normal: An insider’s revolt against out-of-control psychiatric diagnosis, DSM-5, Big Pharma, and the medicalization of ordinary life</em>. William Morrow.',
            note: 'Analyse critique de l’inflation diagnostique contemporaine et de la frontière fragilisée entre variations normothymiques et troubles psychiatriques.'
        },
        {
            key: 'Freud, A. (1936/1949)',
            citationHtml: 'Freud, A. (1949). <em>Le moi et les mécanismes de défense</em> (A. Berman, trad.). Presses Universitaires de France. (Œuvre originale publiée en 1936).',
            note: 'Systématise les mécanismes de défense (déni, projection, rationalisation, sublimation), précurseurs directs des modèles de régulation émotionnelle.'
        },
        {
            key: 'Freud, S. (1895/1950)',
            citationHtml: 'Freud, S. (1950). <em>Esquisse d’une psychologie scientifique</em> (A. Berman, trad.). Dans <em>La naissance de la psychanalyse</em> (pp. 307-396). Presses Universitaires de France. (Œuvre originale écrite en 1895).',
            note: 'Formule une première approche neuro-économique du psychisme régi par le principe de constance, en résonance avec les modèles homéostatiques modernes.'
        },
        {
            key: 'Freud, S. (1915/1968)',
            citationHtml: 'Freud, S. (1968). <em>L’inconscient</em> (J. Laplanche &amp; J.-B. Pontalis, trad.). Dans <em>Métapsychologie</em> (pp. 65-123). Gallimard. (Œuvre originale publiée en 1915).',
            note: 'Distingue la charge affective (quantum d’affect) de la représentation consciente qui lui est associée, éclairant la vie affective implicite.'
        },
        {
            key: 'Freud, S. (1926/2011)',
            citationHtml: 'Freud, S. (2011). <em>Inhibition, symptôme et angoisse</em> (J. Doron &amp; R. Doron, trad.). Presses Universitaires de France. (Œuvre originale publiée en 1926).',
            note: 'Redéfinit l’angoisse comme signal interne anticipateur face au danger, préfigurant les théories de l’évaluation cognitive et de l’allostasie.'
        },
        {
            key: 'Frijda (1986)',
            citationHtml: 'Frijda, N. H. (1986). <em>The emotions</em>. Cambridge University Press.',
            note: ''
        },
        {
            key: 'Friston (2010)',
            citationHtml: 'Friston, K. (2010). The free-energy principle: A unified brain theory? <em>Nature Reviews Neuroscience</em>, <em>11</em>(2), 127-138.',
            note: 'Formule la dynamique commune liant perception, action et maintien de l’intégrité biologique par minimisation des écarts de prédiction.'
        },
        {
            key: 'Gray & McNaughton (2000)',
            citationHtml: 'Gray, J. A., &amp; McNaughton, N. (2000). <em>The neuropsychology of anxiety: An enquiry into the functions of the septo-hippocampal system</em> (2<sup>e</sup> éd.). Oxford University Press. https://doi.org/10.1093/acprof:oso/9780198522713.001.0001',
            note: 'Formalise le système d’inhibition comportementale (BIS) face aux conflits d’approche-évitement et à la menace incertaine.'
        },
        {
            key: 'Gross (1998)',
            citationHtml: 'Gross, J. J. (1998). The emerging field of emotion regulation: An integrative review. <em>Review of General Psychology</em>, <em>2</em>(3), 271-299. https://doi.org/10.1037/1089-2680.2.3.271',
            note: 'Modèle processuel de la régulation émotionnelle articulant modification de la situation et réévaluation cognitive.'
        },
        {
            key: 'Hacking (1995)',
            citationHtml: 'Hacking, I. (1995). The looping effects of human kinds. Dans D. Sperber, D. Premack &amp; A. J. Premack (dir.), <em>Causal cognition: A multidisciplinary debate</em> (pp. 351-394). Clarendon Press.',
            note: 'Décrit l’effet de boucle par lequel les catégories classificatoires transforment la manière dont les individus perçoivent et vivent leurs propres états.'
        },
        {
            key: 'Haslam (2016)',
            citationHtml: 'Haslam, N. (2016). Concept creep: Psychology’s expanding concepts of harm and pathology. <em>Psychological Inquiry</em>, <em>27</em>(1), 1-17. https://doi.org/10.1080/1047840X.2016.1082418',
            note: 'Documente l’extension sémantique (concept creep) par laquelle le lexique clinique du trauma et de la pathologie absorbe les expériences ordinaires.'
        },
        {
            key: 'Hesp et al. (2021)',
            citationHtml: 'Hesp, C., Smith, R., Parr, T., Allen, M., Friston, K. J., &amp; Ramstead, M. J. D. (2021). Deeply felt affect: The emergence of valence in deep active inference. <em>Neural Computation</em>, <em>33</em>(2), 398-446.',
            note: ''
        },
        {
            key: 'Hippocrate (Ve-IVe s. av. J.-C.)',
            citationHtml: 'Hippocrate [Corpus hippocratique]. (V<sup>e</sup>-IV<sup>e</sup> siècle av. J.-C.). <em>De la nature de l’homme</em> (J. Jouanna, trad.). Les Belles Lettres.',
            note: 'Premier ancrage physiologique : attribue les dispositions affectives et le tempérament à l’équilibre interne du corps plutôt qu’aux dieux.'
        },
        {
            key: 'Horwitz & Wakefield (2007)',
            citationHtml: 'Horwitz, A. V., &amp; Wakefield, J. C. (2007). <em>The loss of sadness: How psychiatry transformed normal sorrow into depressive disorder</em>. Oxford University Press.',
            note: 'Montre comment l’application décontextualisée des critères symptomatiques tend à confondre la tristesse normothymique et le trouble dépressif.'
        },
        {
            key: 'Hume (1739-1740)',
            citationHtml: 'Hume, D. (1739-1740). <em>A treatise of human nature</em> (Vols. 1-3, Livre II : <em>Of the Passions</em>). John Noon &amp; Thomas Longman.',
            note: 'Établit le rôle moteur irréductible des passions dans la motivation et la décision face à une raison abstraite seule.'
        },
        {
            key: 'Insel et al. (2010)',
            citationHtml: 'Insel, T., Cuthbert, B., Garvey, M., Heinssen, R., Pine, D. S., Quinn, K., Sanislow, C., &amp; Wang, P. (2010). Research Domain Criteria (RDoC): Toward a new classification framework for research on mental disorders. <em>American Journal of Psychiatry</em>, <em>167</em>(7), 748-751. https://doi.org/10.1176/appi.ajp.2010.09091379',
            note: 'Propose un cadre dimensionnel et neurobiologique (systèmes de valence positive/négative et d’éveil) dépassant les catégories nosographiques étanches.'
        },
        {
            key: 'Izard (1971)',
            citationHtml: 'Izard, C. E. (1971). <em>The face of emotion</em>. Appleton-Century-Crofts.',
            note: ''
        },
        {
            key: 'James (1884)',
            citationHtml: 'James, W. (1884). What is an emotion? <em>Mind</em>, <em>9</em>(34), 188-205.',
            note: ''
        },
        {
            key: 'Joffily & Coricelli (2013)',
            citationHtml: 'Joffily, M., &amp; Coricelli, G. (2013). Emotional valence and the free-energy principle. <em>PLoS Computational Biology</em>, <em>9</em>(6), e1003094.',
            note: ''
        },
        {
            key: 'Kambouchner (2010)',
            citationHtml: 'Kambouchner, D. (2010). Émotions et raison chez Descartes : l’erreur de Damasio. In S. Roux (dir.), <em>Les Émotions</em>. Vrin.',
            note: 'Réhabilite la psychologie cartésienne de l’incarnation et nuance la critique adressée par Damasio.'
        },
        {
            key: 'Kambouchner (2018)',
            citationHtml: 'Kambouchner, D. (2018). Oublier Descartes ? <em>Les Passions de l’âme</em> et les théories modernes des émotions. <em>Acta Universitatis Carolinae, Philologica</em>, <em>2018</em>(3), 11-22.',
            note: 'Confronte l’héritage des Passions de l’âme aux théories contemporaines de l’émotion contre le stéréotype d’un dualisme désincarné.'
        },
        {
            key: 'Kotov et al. (2017)',
            citationHtml: 'Kotov, R., Krueger, R. F., Watson, D., Achenbach, T. M., Althoff, R. R., Bagby, R. M., Brown, T. A., Carpenter, W. T., Caspi, A., Clark, L. A., Eaton, N. R., Forbes, M. K., Forbush, K. T., Goldberg, D., Hasin, D., Hyman, S. E., Ivanova, M. Y., Lynam, D. R., Markon, K., … Zimmerman, M. (2017). The Hierarchical Taxonomy of Psychopathology (HiTOP): A dimensional alternative to traditional nosologies. <em>Journal of Abnormal Psychology</em>, <em>126</em>(4), 454-477. https://doi.org/10.1037/abn0000258',
            note: 'Élabore une taxonomie hiérarchique et dimensionnelle de la psychopathologie offrant une alternative continue aux classifications catégorielles.'
        },
        {
            key: 'Kraepelin (1899)',
            citationHtml: 'Kraepelin, E. (1899). <em>Psychiatrie: Ein Lehrbuch für Studirende und Aerzte</em> (6<sup>e</sup> éd., Vols. 1-2). Johann Ambrosius Barth.',
            note: 'Pose l’architecture nosographique moderne des grands troubles de l’humeur fondée sur leur évolution longitudinale.'
        },
        {
            key: 'Lange (1885)',
            citationHtml: 'Lange, C. G. (1885). <em>Om Sindsbevaegelser: Et Psyko-Fysiologisk Studie</em>. Jacob Lunds.',
            note: ''
        },
        {
            key: 'Laplanche & Pontalis (1967)',
            citationHtml: 'Laplanche, J., &amp; Pontalis, J.-B. (1967). <em>Vocabulaire de la psychanalyse</em>. Presses Universitaires de France.',
            note: 'Ouvrage de référence recensant l’appareil conceptuel psychodynamique dont de nombreux termes affectifs ont irrigué le langage courant.'
        },
        {
            key: 'Larsen & Diener (1992)',
            citationHtml: 'Larsen, R. J., &amp; Diener, E. (1992). Promises and problems with the circumplex model of emotion. Dans M. S. Clark (dir.), <em>Emotion: Review of personality and social psychology</em> (Vol. 13, pp. 25-59). Sage.',
            note: 'Intègre les axes cardinaux et diagonaux dans une structure en huit octants tout en examinant de manière critique l’uniformité de la répartition affective sur le cercle.'
        },
        {
            key: 'Lazarus (1966)',
            citationHtml: 'Lazarus, R. S. (1966). <em>Psychological stress and the coping process</em>. McGraw-Hill.',
            note: ''
        },
        {
            key: 'Lazarus (1982)',
            citationHtml: 'Lazarus, R. S. (1982). Thoughts on the relations between emotion and cognition. <em>American Psychologist</em>, <em>37</em>(9), 1019-1024.',
            note: ''
        },
        {
            key: 'LeDoux (2012)',
            citationHtml: 'LeDoux, J. (2012). Rethinking the emotional brain. <em>Neuron</em>, <em>73</em>(4), 653-676.',
            note: ''
        },
        {
            key: 'Lindquist (2013)',
            citationHtml: 'Lindquist, K. A. (2013). Emotions emerge from more basic psychological ingredients: A modern psychological constructionist model. <em>Emotion Review</em>, <em>5</em>(4), 356-368.',
            note: ''
        },
        {
            key: 'Maturana & Varela (1980)',
            citationHtml: 'Maturana, H. R., &amp; Varela, F. J. (1980). <em>Autopoiesis and cognition: The realization of the living</em>. D. Reidel Publishing Company. https://doi.org/10.1007/978-94-009-8947-4',
            note: 'Introduit le concept d’autopoïèse définissant le vivant comme système auto-producteur maintenant activement sa propre frontière.'
        },
        {
            key: 'Moscovici (1961/1976)',
            citationHtml: 'Moscovici, S. (1976). <em>La psychanalyse, son image et son public</em> (2<sup>e</sup> éd.). Presses Universitaires de France. (Œuvre originale publiée en 1961).',
            note: 'Étude fondatrice des représentations sociales montrant comment le vocabulaire clinique et psychanalytique se diffuse dans le sens commun.'
        },
        {
            key: 'Nummenmaa et al. (2014)',
            citationHtml: 'Nummenmaa, L., Glerean, E., Hari, R., &amp; Hietanen, J. K. (2014). Bodily maps of emotions. <em>PNAS</em>, <em>111</em>(2), 646-651.',
            note: 'Cartographie empirique des sensations corporelles topographiques associées aux émotions de base et complexes.'
        },
        {
            key: 'Nummenmaa et al. (2018)',
            citationHtml: 'Nummenmaa, L., Hari, R., Hietanen, J. K., &amp; Glerean, E. (2018). Maps of subjective feelings. <em>PNAS</em>, <em>115</em>(37), 9198-9203.',
            note: 'Espace empirique de 100 sentiments subjectifs regroupés en 5 clusters (émotions positives/négatives, cognition, homéostasie, maladie).'
        },
        {
            key: 'Panksepp (1998)',
            citationHtml: 'Panksepp, J. (1998). <em>Affective Neuroscience: The Foundations of Human and Animal Emotions</em>. Oxford University Press.',
            note: 'Identifie les circuits affectifs sous-corticaux primaires partagés chez les mammifères (exploration, peur, rage, panique, jeu, soin).'
        },
        {
            key: 'Parr, Pezzulo, & Friston (2022)',
            citationHtml: 'Parr, T., Pezzulo, G., &amp; Friston, K. J. (2022). <em>Active inference: The free energy principle in mind, brain, and behavior</em>. The MIT Press. https://doi.org/10.7551/mitpress/12441.001.0001',
            note: 'Ouvrage de synthèse formalisant l’inférence active, la pondération par la précision et les politiques d’action épistémiques et pragmatiques.'
        },
        {
            key: 'Pessoa (2008)',
            citationHtml: 'Pessoa, L. (2008). On the relationship between emotion and cognition. <em>Nature Reviews Neuroscience</em>, <em>9</em>(2), 148-158. https://doi.org/10.1038/nrn2317',
            note: 'Démontre l’intrication fonctionnelle des réseaux cérébraux émotionnels et cognitifs, dépassant le clivage affect vs cognition.'
        },
        {
            key: 'Pinel (1801)',
            citationHtml: 'Pinel, P. (1801). <em>Traité médico-philosophique sur l’aliénation mentale, ou la manie</em>. Richard, Caille et Ravier.',
            note: 'Inaugure l’observation clinique systématique et la classification médicale moderne des troubles de l’esprit et des passions.'
        },
        {
            key: 'Platon (IVe s. av. J.-C.)',
            citationHtml: 'Platon. (IV<sup>e</sup> siècle av. J.-C.). <em>La République</em> (Livre IV, 436a-444e) &amp; <em>Phèdre</em> (246a-254e).',
            note: 'Modélise le conflit intérieur et la régulation des passions via la tripartition de l’âme : raison (logos), ardeur (thymos) et appétits (épithymia).'
        },
        {
            key: 'Plutchik (1980)',
            citationHtml: 'Plutchik, R. (1980). A general psychoevolutionary theory of emotion. In R. Plutchik &amp; H. Kellerman (Eds.), <em>Emotion: Theory, research, and experience</em> (Vol. 1, pp. 3-33). Academic Press.',
            note: 'Roue psychoévolutionniste des 8 émotions opposées et gradients d’intensité, analysée de façon critique pour le statut de Surprise et Anticipation.'
        },
        {
            key: 'Rolls (2014)',
            citationHtml: 'Rolls, E. T. (2014). <em>Emotion and Decision-Making Explained</em>. Oxford University Press.',
            note: 'Définit rigoureusement les émotions comme des états déclenchés par la présentation, le maintien ou l’omission de récompenses et de punitions.'
        },
        {
            key: 'Rothbaum, Weisz, & Snyder (1982)',
            citationHtml: 'Rothbaum, F., Weisz, J. R., &amp; Snyder, S. S. (1982). Changing the world and changing the self: A two-process model of perceived control. <em>Journal of Personality and Social Psychology</em>, <em>42</em>(1), 5-37.',
            note: 'Distingue contrôle primaire (modifier le monde extérieur) et contrôle secondaire (ajuster ses attentes internes pour s’accorder au réel).'
        },
        {
            key: 'Russell (1980)',
            citationHtml: 'Russell, J. A. (1980). A circumplex model of affect. <em>Journal of Personality and Social Psychology</em>, <em>39</em>(6), 1161-1178.',
            note: 'Représente les états affectifs dans un espace continu bidimensionnel structuré par la valence et l’activation.'
        },
        {
            key: 'Russell (2003)',
            citationHtml: 'Russell, J. A. (2003). Core affect and the psychological construction of emotion. <em>Psychological Review</em>, <em>110</em>(1), 145-172.',
            note: ''
        },
        {
            key: 'Russell, Weiss, & Mendelsohn (1989)',
            citationHtml: 'Russell, J. A., Weiss, A., &amp; Mendelsohn, G. A. (1989). Affect Grid: A single-item scale of pleasure and arousal. <em>Journal of Personality and Social Psychology</em>, <em>57</em>(3), 493-502. https://doi.org/10.1037/0022-3514.57.3.493',
            note: 'Propose l’Affect Grid, instrument psychométrique à item unique permettant une évaluation rapide et simultanée de la valence et du niveau d’activation.'
        },
        {
            key: 'Schachter & Singer (1962)',
            citationHtml: 'Schachter, S., &amp; Singer, J. (1962). Cognitive, social, and physiological determinants of emotional state. <em>Psychological Review</em>, <em>69</em>(5), 379-399.',
            note: ''
        },
        {
            key: 'Scherer (1984)',
            citationHtml: 'Scherer, K. R. (1984). On the nature and function of emotion: A component process approach. In K. R. Scherer &amp; P. Ekman (Eds.), <em>Approaches to emotion</em> (pp. 293-317). Lawrence Erlbaum Associates.',
            note: ''
        },
        {
            key: 'Scherer (2005)',
            citationHtml: 'Scherer, K. R. (2005). What are emotions? And how can they be measured? <em>Social Science Information</em>, <em>44</em>(4), 695-729.',
            note: 'Introduit la Geneva Emotion Wheel (GEW), roue lexicale radiale croisant valence et contrôle/puissance sur 20 familles.'
        },
        {
            key: 'Scherer (2009)',
            citationHtml: 'Scherer, K. R. (2009). The dynamic architecture of emotion: Evidence for the component process model. <em>Cognition and Emotion</em>, <em>23</em>(7), 1307-1351.',
            note: 'Modélise l’émotion comme processus dynamique d’évaluation cognitive (appraisal) de la situation.'
        },
        {
            key: 'Scherer (2022)',
            citationHtml: 'Scherer, K. R. (2022). Theory convergence in emotion science is timely and realistic. <em>Cognition and Emotion</em>, <em>36</em>(2), 154-170.',
            note: ''
        },
        {
            key: 'Seth (2013)',
            citationHtml: 'Seth, A. K. (2013). Interoceptive inference, emotion, and the embodied self. <em>Trends in Cognitive Sciences</em>, <em>17</em>(11), 565-573.',
            note: ''
        },
        {
            key: 'Seth & Friston (2016)',
            citationHtml: 'Seth, A. K., &amp; Friston, K. J. (2016). Active interoceptive inference and the emotional brain. <em>Philosophical Transactions of the Royal Society B: Biological Sciences</em>, <em>371</em>(1708), 20160007.',
            note: ''
        },
        {
            key: 'Smith et al. (2019)',
            citationHtml: 'Smith, R., Parr, T., &amp; Friston, K. J. (2019). Simulating emotions: An active inference model of emotional state inference and emotion concept learning. <em>Frontiers in Psychology</em>, <em>10</em>, 2844.',
            note: ''
        },
        {
            key: 'Solms (2021)',
            citationHtml: 'Solms, M. (2021). <em>The hidden spring: A journey to the source of consciousness</em>. W. W. Norton &amp; Company.',
            note: 'Défend la primauté affective et intéroceptive de la conscience élémentaire au croisement des neurosciences affectives et de l’inférence active.'
        },
        {
            key: 'Solms & Friston (2018)',
            citationHtml: 'Solms, M., &amp; Friston, K. (2018). How and why consciousness arises: Some considerations from physics and physiology. <em>Journal of Consciousness Studies</em>, <em>25</em>(5-6), 202-238.',
            note: 'Formalise l’émergence de la conscience affective comme mesure ressentie des variations d’incertitude homéostatique.'
        },
        {
            key: 'Spinoza (1677)',
            citationHtml: 'Spinoza, B. (1677). <em>Éthique</em> (<em>Ethica, ordine geometrico demonstrata</em>), Partie III : De l’origine et de la nature des affects. Opera Posthuma.',
            note: 'Fonde le concept de conatus et l’identité d’expression entre modification du corps et idée de l’esprit.'
        },
        {
            key: 'Sterling (2012)',
            citationHtml: 'Sterling, P. (2012). Allostasis: A model of predictive regulation. <em>Physiology &amp; Behavior</em>, <em>106</em>(1), 5-15. https://doi.org/10.1016/j.physbeh.2011.06.004',
            note: 'Définit l’allostasie comme régulation physiologique prédictive anticipant les besoins vitaux avant la dérive homéostatique.'
        },
        {
            key: 'Thayer (1986)',
            citationHtml: 'Thayer, R. E. (1986). Activation-Deactivation Adjective Check List: Current overview and structural analysis. <em>Psychological Reports</em>, <em>58</em>(2), 607-614. https://doi.org/10.2466/pr0.1986.58.2.607',
            note: 'Présente et valide la structure factorielle de l’AD ACL, échelle d’auto-évaluation des états transitoires d’éveil énergétique et d’éveil de tension.'
        },
        {
            key: 'Thayer (1989)',
            citationHtml: 'Thayer, R. E. (1989). <em>The biopsychology of mood and arousal</em>. Oxford University Press.',
            note: 'Ancre la structure bidimensionnelle de l’humeur dans la physiologie, les rythmes circadiens et le métabolisme à travers les axes d’éveil énergétique (EA) et d’éveil de tension (TA).'
        },
        {
            key: 'Thompson (2007)',
            citationHtml: 'Thompson, E. (2007). <em>Mind in life: Biology, phenomenology, and the sciences of mind</em>. Belknap Press of Harvard University Press.',
            note: 'Développe la thèse de la continuité vie-esprit liant autopoïèse biologique, sensibilité incarnée et phénoménologie.'
        },
        {
            key: 'Tomkins (1962)',
            citationHtml: 'Tomkins, S. S. (1962). <em>Affect imagery consciousness: Vol. 1. The positive affects</em>. Springer.',
            note: ''
        },
        {
            key: 'Vaillant (2000)',
            citationHtml: 'Vaillant, G. E. (2000). Adaptive mental mechanisms: Their role in a positive psychology. <em>American Psychologist</em>, <em>55</em>(1), 89-98. https://doi.org/10.1037/0003-066X.55.1.89',
            note: 'Classe les mécanismes d’ajustement défensif sur un continuum longitudinal allant des stratégies rigides aux régulations matures et adaptatives.'
        },
        {
            key: 'Van de Cruys (2017)',
            citationHtml: 'Van de Cruys, S. (2017). Affective value in the predictive mind. In T. K. Metzinger &amp; W. Wiese (Eds.), <em>Philosophy and predictive processing</em> (ch. 24). MIND Group. https://doi.org/10.15502/9783958573253',
            note: 'Formule la valence affective comme dynamique temporelle du taux de réduction des erreurs de prédiction.'
        },
        {
            key: 'Watson, Clark, & Tellegen (1988)',
            citationHtml: 'Watson, D., Clark, L. A., &amp; Tellegen, A. (1988). Development and validation of brief measures of positive and negative affect: The PANAS scales. <em>Journal of Personality and Social Psychology</em>, <em>54</em>(6), 1063-1070. https://doi.org/10.1037/0022-3514.54.6.1063',
            note: 'Développe et valide les échelles brèves PANAS (Positive and Negative Affect Schedule) mesurant l’affect positif activé et l’affect négatif activé comme dimensions indépendantes.'
        },
        {
            key: 'Watson & Tellegen (1985)',
            citationHtml: 'Watson, D., &amp; Tellegen, A. (1985). Toward a consensual structure of mood. <em>Psychological Bulletin</em>, <em>98</em>(2), 219-235. https://doi.org/10.1037/0033-2909.98.2.219',
            note: 'Établit le modèle consensuel à deux facteurs orthogonaux (Affect Positif et Affect Négatif), pivotés de 45° par rapport aux axes valence/activation.'
        },
        {
            key: 'Wundt (1897)',
            citationHtml: 'Wundt, W. (1897). <em>Outlines of psychology</em>. Wilhelm Engelmann.',
            note: ''
        },
        {
            key: 'Yik, Russell, & Barrett (1999)',
            citationHtml: 'Yik, M. S. M., Russell, J. A., &amp; Barrett, L. F. (1999). Structure of self-reported current affect: Integration and beyond. <em>Journal of Personality and Social Psychology</em>, <em>77</em>(3), 600-619. https://doi.org/10.1037/0022-3514.77.3.600',
            note: 'Démontre empiriquement que les modèles de Russell, Watson et Tellegen, Thayer ainsi que Larsen et Diener s’unifient par rotation à 45° dans un même espace bidimensionnel d’affect de base.'
        },
        {
            key: 'Zajonc (1984)',
            citationHtml: 'Zajonc, R. B. (1984). On the primacy of affect. <em>American Psychologist</em>, <em>39</em>(2), 117-123.',
            note: ''
        }
    ];

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.DATA = {
        AUTHORS,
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
