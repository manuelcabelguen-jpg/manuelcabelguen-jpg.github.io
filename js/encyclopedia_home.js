/**
 * CARTOGRAFFECT : Encyclopedic Homepage Interactive Controls
 * Zero-dependency companion for index.html:
 *   1. Reading-level toggle (Essentiel & Vulgarisation vs Encyclopédie intégrale)
 *   2. Chronological left TOC rail scrollspy + vertical progress bar
 *   3. Accessible floating glossary popover (15 specialist terms, FR/EN)
 *   4. Chapter 1 gallery symmetry highlighting (data-pair-id)
 *   5. Chapter 9 interactive 6-lineage world timeline (Antiquity–2026)
 *   6. Chapter 9 interactive 4-architecture comparator (2017–2025)
 */
(function () {
    'use strict';

    const MODE_STORAGE_KEY = 'cartograffect_reading_mode';
    const DEFAULT_MODE = 'essentiel';

    function getLang() {
        try {
            if (window.CartograffectI18n && typeof window.CartograffectI18n.getLang === 'function') {
                return window.CartograffectI18n.getLang() === 'en' ? 'en' : 'fr';
            }
        } catch (_) {}
        return document.documentElement.lang === 'en' ? 'en' : 'fr';
    }

    /* ======================================================================
       1. DOUBLE NIVEAU DE LECTURE (ESSENTIEL / INTÉGRAL)
       ====================================================================== */
    function readInitialMode() {
        try {
            const params = new URLSearchParams(window.location.search);
            const q = params.get('mode');
            if (q === 'integral' || q === 'essentiel') return q;
        } catch (_) {}
        try {
            const stored = window.localStorage.getItem(MODE_STORAGE_KEY);
            if (stored === 'integral' || stored === 'essentiel') return stored;
        } catch (_) {}
        return DEFAULT_MODE;
    }

    let currentMode = readInitialMode();

    function applyReadingMode(mode, persist) {
        currentMode = mode === 'integral' ? 'integral' : 'essentiel';
        document.body.dataset.readingMode = currentMode;

        const isIntegral = currentMode === 'integral';
        document.querySelectorAll('[data-reading-mode]').forEach((btn) => {
            const active = btn.getAttribute('data-reading-mode') === currentMode;
            btn.classList.toggle('is-active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        document.querySelectorAll('details[data-reading-layer="deep"]').forEach((drawer) => {
            drawer.open = isIntegral;
        });

        const note = document.getElementById('readingModeHint');
        if (note) {
            const en = getLang() === 'en';
            note.textContent = isIntegral
                ? (en ? 'Full mode: clinical, historical, and methodological notes expanded.' : 'Mode intégral : tous les éclairages cliniques, historiques et méthodologiques sont déployés.')
                : (en ? 'Essential mode: core narrative shown; deeper notes stay collapsible.' : 'Mode essentiel : le récit principal s’affiche en continu ; les éclairages complémentaires restent dépliables à la demande.');
        }

        if (persist) {
            try {
                window.localStorage.setItem(MODE_STORAGE_KEY, currentMode);
            } catch (_) {}
        }
    }

    function initReadingMode() {
        applyReadingMode(currentMode, false);

        document.querySelectorAll('[data-reading-mode]').forEach((btn) => {
            btn.addEventListener('click', () => {
                applyReadingMode(btn.getAttribute('data-reading-mode'), true);
            });
        });

        window.addEventListener('origines:mounted', () => {
            applyReadingMode(currentMode, false);
        });
    }

    /* ======================================================================
       2. TABLE DES MATIÈRES CHRONOLOGIQUE (SCROLLSPY + PROGRESSION)
       ====================================================================== */
    function initChronoToc() {
        const rail = document.querySelector('.chrono-toc-rail');
        const links = Array.from(document.querySelectorAll('.chrono-toc-link'));
        const progressBar = document.getElementById('chronoTocProgressBar');
        const flow = document.querySelector('.encyclopedia-flow');

        if (!rail && !links.length) return;

        const targetIds = links
            .map((a) => (a.getAttribute('href') || '').replace(/^#/, ''))
            .filter(Boolean);
        const sections = targetIds
            .map((id) => document.getElementById(id))
            .filter(Boolean);

        function setActive(id) {
            links.forEach((link) => {
                const match = (link.getAttribute('href') || '') === '#' + id;
                link.classList.toggle('is-active', match);
                if (match) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        if (sections.length && typeof IntersectionObserver !== 'undefined') {
            const visible = new Map();
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        visible.set(entry.target.id, entry.boundingClientRect.top);
                    } else {
                        visible.delete(entry.target.id);
                    }
                });
                if (visible.size) {
                    let chosen = null;
                    let bestDist = Infinity;
                    visible.forEach((top, id) => {
                        const dist = Math.abs(top - 120);
                        if (dist < bestDist) {
                            bestDist = dist;
                            chosen = id;
                        }
                    });
                    if (chosen) setActive(chosen);
                }
            }, {
                rootMargin: '-18% 0px -58% 0px',
                threshold: [0, 0.1, 0.4]
            });

            sections.forEach((sec) => io.observe(sec));
            setActive(sections[0].id);
        }

        function updateProgress() {
            if (!progressBar || !flow) return;
            const rect = flow.getBoundingClientRect();
            const scrollable = Math.max(1, rect.height - window.innerHeight * 0.7);
            const passed = Math.min(scrollable, Math.max(0, -rect.top + window.innerHeight * 0.25));
            const pct = Math.round((passed / scrollable) * 100);
            progressBar.style.width = pct + '%';
        }

        let ticking = false;
        function onScroll() {
            if (ticking) return;
            ticking = true;
            window.requestAnimationFrame(() => {
                updateProgress();
                ticking = false;
            });
        }

        window.addEventListener('scroll', onScroll, { passive: true });
        window.addEventListener('resize', onScroll, { passive: true });
        updateProgress();
    }

    /* ======================================================================
       3. GLOSSAIRE CONTEXTUEL (8 NOTIONS SPÉCIALISÉES, FR/EN)
       ====================================================================== */
    const GLOSSARY = {
        autopoiese: {
            fr: {
                term: 'Autopoïèse',
                def: 'Propriété d’un système vivant de produire et de maintenir en permanence ses propres composants et sa frontière (Maturana & Varela). Une membrane active préserve ainsi l’identité de l’organisme.'
            },
            en: {
                term: 'Autopoiesis',
                def: 'The capacity of a living system to continuously produce and maintain its own components and boundary (Maturana & Varela). An active membrane preserves the organism’s identity.'
            }
        },
        homeostasie: {
            fr: {
                term: 'Homéostasie',
                def: 'Maintien dynamique d’un équilibre interne vital (température, hydratation, glycémie) autour de zones viables, par corrections physiologiques automatiques.'
            },
            en: {
                term: 'Homeostasis',
                def: 'Dynamic maintenance of vital internal stability (temperature, hydration, blood sugar) within viable ranges through automatic physiological regulation.'
            }
        },
        allostasie: {
            fr: {
                term: 'Allostasie',
                def: 'Régulation anticipative : au lieu d’attendre un déséquilibre pour réagir, l’organisme ajuste ses ressources à l’avance selon ce qu’il prévoit d’affronter (Sterling, 2012).'
            },
            en: {
                term: 'Allostasis',
                def: 'Anticipatory regulation: rather than waiting for an error to react, the organism reallocates resources ahead of time based on predicted demands (Sterling, 2012).'
            }
        },
        conatus: {
            fr: {
                term: 'Conatus',
                def: 'Chez Spinoza, effort fondamental par lequel chaque être persévère dans son existence. Les affects augmentent ou diminuent cette puissance d’agir.'
            },
            en: {
                term: 'Conatus',
                def: 'In Spinoza’s philosophy, the fundamental striving by which each being persists in its own existence. Affects either increase or diminish this power to act.'
            }
        },
        normothymie: {
            fr: {
                term: 'Normothymie',
                def: 'Fonctionnement affectif ordinaire et adaptatif : traverser de la tristesse, de la peur ou de la colère face à une situation réelle ne relève pas d’une pathologie tant que la souplesse demeure.'
            },
            en: {
                term: 'Normothymia',
                def: 'Ordinary, adaptive affective functioning: experiencing sadness, fear, or anger in response to a real situation is not pathological as long as flexibility remains.'
            }
        },
        'inference-active': {
            fr: {
                term: 'Inférence active',
                def: 'Cadre théorique (Friston) selon lequel un organisme réduit la surprise de deux façons complémentaires : en révisant ses prédictions (perception) ou en agissant sur le monde (action).'
            },
            en: {
                term: 'Active inference',
                def: 'Theoretical framework (Friston) in which an organism minimizes surprise in two complementary ways: updating its predictions (perception) or acting on the world (action).'
            }
        },
        'core-affect': {
            fr: {
                term: 'Core affect',
                def: 'Tonalité affective de base, continue et pré-verbale, décrite chez Russell selon deux axes : agréable/désagréable (valence) et calme/activé (activation).'
            },
            en: {
                term: 'Core affect',
                def: 'Continuous, pre-verbal baseline affective tone described by Russell along two axes: pleasant/unpleasant (valence) and calm/aroused (arousal).'
            }
        },
        'ergotrope-trophotrope': {
            fr: {
                term: 'Ergotrope / Trophotrope',
                def: 'Ergotrope désigne une mobilisation d’énergie orientée vers l’action extérieure ; trophotrope désigne une phase de retrait, d’apaisement et de restauration des ressources internes.'
            },
            en: {
                term: 'Ergotropic / Trophotropic',
                def: 'Ergotropic denotes energy mobilization oriented toward outward action; trophotropic denotes withdrawal, calming, and restoration of internal resources.'
            }
        },
        'rasa-bhava': {
            fr: {
                term: 'Rasa / Bhāva',
                def: 'Dans le Nāṭyaśāstra de Bharata Muni (Inde classique), bhāva désigne l’état affectif vécu ou représenté, tandis que rasa est la « saveur » esthétique contemplative universalisée qu’il fait naître chez le spectateur réceptif.'
            },
            en: {
                term: 'Rasa / Bhāva',
                def: 'In Bharata Muni’s Nāṭyaśāstra (classical India), bhāva denotes a lived or staged affective state, while rasa is the universalized contemplative aesthetic “flavor” evoked in the receptive spectator.'
            }
        },
        'qi-qing': {
            fr: {
                term: 'Qi qing (Sept Émotions)',
                def: 'En médecine chinoise classique (Huangdi Neijing, Song), sept réponses affectives normales (joie, colère, tristesse, souci, rumination, peur, choc) dotées chacune d’une cinétique précise du souffle vital (qi) liée aux viscères.'
            },
            en: {
                term: 'Qi qing (Seven Emotions)',
                def: 'In classical Chinese medicine (Huangdi Neijing, Song dynasty), seven ordinary affective responses (joy, anger, grief, worry, rumination, fear, shock), each tied to a specific movement of vital breath (qi) and organs.'
            }
        },
        alexithymie: {
            fr: {
                term: 'Alexithymie',
                def: 'Concept forgé par Sifneos et Nemiah (1973–1976) décrivant la difficulté à identifier et verbaliser ses émotions, aujourd’hui réinterprété comme déficit séquentiel d’attention et d’évaluation émotionnelle.'
            },
            en: {
                term: 'Alexithymia',
                def: 'Term coined by Sifneos and Nemiah (1973–1976) describing difficulty identifying and verbalizing emotions, now reinterpreted as a sequential deficit in affective attention and appraisal.'
            }
        },
        stimmung: {
            fr: {
                term: 'Befindlichkeit / Stimmung',
                def: 'Chez Martin Heidegger (1927), Befindlichkeit désigne la situation affective originaire (l’état dans lequel on se trouve) et Stimmung l’humeur ou tonalité par laquelle le monde compte pour nous.'
            },
            en: {
                term: 'Befindlichkeit / Stimmung',
                def: 'In Martin Heidegger (1927), Befindlichkeit denotes our foundational affective situatedness and Stimmung the mood or attunement through which things matter to us.'
            }
        },
        emotifs: {
            fr: {
                term: 'Émotifs & régimes émotionnels',
                def: 'Concepts de l’historien William M. Reddy (2001) : les émotifs sont des énoncés performatifs qui modifient ce qu’ils expriment ; un régime émotionnel rassemble les normes qui encadrent ces expressions dans une société.'
            },
            en: {
                term: 'Emotives & emotional regimes',
                def: 'Concepts from historian William M. Reddy (2001): emotives are performative utterances that shape the feeling they express; an emotional regime gathers the norms governing those expressions.'
            }
        },
        'labeur-emotionnel': {
            fr: {
                term: 'Labeur émotionnel',
                def: 'Notion sociologique d’Arlie Hochschild (1983) : gestion des émotions vendue contre un salaire dans les services, oscillant entre jeu en surface (expression) et jeu en profondeur (ressenti interne).'
            },
            en: {
                term: 'Emotional labor',
                def: 'Sociological concept by Arlie Hochschild (1983): management of feelings sold for a wage in service work, spanning surface acting (outer expression) and deep acting (inner feeling).'
            }
        },
        hotec: {
            fr: {
                term: 'HOTEC',
                def: 'Higher-Order Theory of Emotional Consciousness (LeDoux & Brown, 2017) : dissocie les circuits défensifs sous-corticaux non conscients de l’émotion subjective consciente élaborée dans des réseaux corticaux généraux intégrant le soi.'
            },
            en: {
                term: 'HOTEC',
                def: 'Higher-Order Theory of Emotional Consciousness (LeDoux & Brown, 2017): separates non-conscious subcortical survival circuits from conscious subjective emotion formed by higher-order cortical representations of self.'
            }
        }
    };

    function initGlossary() {
        const popover = document.createElement('div');
        popover.className = 'glossary-popover';
        popover.setAttribute('role', 'tooltip');
        popover.id = 'glossaryPopover';
        popover.hidden = true;
        popover.innerHTML =
            '<div class="glossary-popover__term" id="glossaryPopoverTerm"></div>' +
            '<p class="glossary-popover__def" id="glossaryPopoverDef"></p>';
        document.body.appendChild(popover);

        const termEl = document.getElementById('glossaryPopoverTerm');
        const defEl = document.getElementById('glossaryPopoverDef');
        let activeBtn = null;
        let pinned = false;
        let suppressNextFocus = false;

        function positionPopover(btn) {
            const rect = btn.getBoundingClientRect();
            const vw = window.innerWidth;
            const vh = window.innerHeight;
            const popW = Math.min(310, vw - 24);
            popover.style.maxWidth = popW + 'px';
            popover.hidden = false;
            popover.style.visibility = 'hidden';
            const popH = popover.offsetHeight || 110;

            let left = rect.left + rect.width / 2 - popW / 2;
            left = Math.max(12, Math.min(left, vw - popW - 12));

            let top = rect.bottom + 8;
            if (top + popH > vh - 12) {
                top = Math.max(12, rect.top - popH - 8);
            }

            popover.style.left = Math.round(left) + 'px';
            popover.style.top = Math.round(top) + 'px';
            popover.style.visibility = 'visible';
        }

        function showFor(btn, shouldPin) {
            const key = btn.getAttribute('data-glossary');
            const entry = GLOSSARY[key];
            if (!entry) return;
            const lang = getLang();
            const data = entry[lang] || entry.fr;

            if (activeBtn && activeBtn !== btn) {
                activeBtn.removeAttribute('aria-describedby');
                activeBtn.setAttribute('aria-expanded', 'false');
            }
            activeBtn = btn;
            pinned = Boolean(shouldPin);
            termEl.textContent = data.term;
            defEl.textContent = data.def;
            btn.setAttribute('aria-describedby', popover.id);
            btn.setAttribute('aria-expanded', 'true');
            positionPopover(btn);
        }

        function hidePopover() {
            if (activeBtn) {
                activeBtn.removeAttribute('aria-describedby');
                activeBtn.setAttribute('aria-expanded', 'false');
            }
            activeBtn = null;
            pinned = false;
            popover.hidden = true;
        }

        document.addEventListener('mouseover', (e) => {
            const btn = e.target.closest('.glossary-term[data-glossary]');
            if (btn && !pinned) {
                showFor(btn, false);
            }
        });

        document.addEventListener('mouseout', (e) => {
            const btn = e.target.closest('.glossary-term[data-glossary]');
            if (btn && btn === activeBtn && !pinned) {
                hidePopover();
            }
        });

        document.addEventListener('focusin', (e) => {
            if (suppressNextFocus) {
                suppressNextFocus = false;
                return;
            }
            const btn = e.target.closest('.glossary-term[data-glossary]');
            if (btn) {
                showFor(btn, false);
            }
        });

        document.addEventListener('focusout', (e) => {
            const btn = e.target.closest('.glossary-term[data-glossary]');
            if (btn && btn === activeBtn && !pinned) {
                hidePopover();
            }
        });

        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.glossary-term[data-glossary]');
            if (btn) {
                e.preventDefault();
                e.stopPropagation();
                if (activeBtn === btn && pinned) {
                    hidePopover();
                } else {
                    showFor(btn, true);
                }
                return;
            }
            if (!popover.hidden && !popover.contains(e.target)) {
                hidePopover();
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !popover.hidden) {
                const prev = activeBtn;
                hidePopover();
                if (prev) {
                    suppressNextFocus = true;
                    prev.focus();
                }
            }
        });

        window.addEventListener('scroll', () => {
            if (!popover.hidden && activeBtn) positionPopover(activeBtn);
        }, { passive: true });
        window.addEventListener('resize', () => {
            if (!popover.hidden && activeBtn) positionPopover(activeBtn);
        }, { passive: true });
        window.addEventListener('cartograffect:lang-change', () => {
            if (!popover.hidden && activeBtn) showFor(activeBtn, pinned);
        });
    }

    /* ======================================================================
       4. GALERIE DU CHAPITRE 1 : MISE EN VALEUR DE LA SYMÉTRIE
       ====================================================================== */
    const PAIR_MESSAGES = {
        fr: {
            default: 'Survolez une œuvre pour révéler sa symétrique autour de la veille centrale.',
            'center-wake': 'Centre de la galerie : La Veille (Odilon Redon), repos vigilant avant toute polarité.',
            'pair-joy-sadness': 'Paire verticale : Joie ↔ Tristesse (issue accessible face à la perte irrémédiable).',
            'pair-fear-courage': 'Paire horizontale : Courage ↔ Peur (ouverture au risque face au repli prudent).',
            'pair-anger-calm': 'Diagonale : Colère ↔ Calme (tenir et agir contre ajuster et laisser être).',
            'pair-desire-disgust': 'Diagonale : Désir ↔ Dégoût (élan vers ce qui appelle contre rejet de l’inacceptable).'
        },
        en: {
            default: 'Hover over any painting to reveal its symmetric counterpart around the central vigil.',
            'center-wake': 'Gallery center: The Vigil (Odilon Redon), watchful stillness prior to polarity.',
            'pair-joy-sadness': 'Vertical pair: Joy ↔ Sadness (accessible reward versus irrevocable loss).',
            'pair-fear-courage': 'Horizontal pair: Courage ↔ Fear (openness to risk versus cautious withdrawal).',
            'pair-anger-calm': 'Diagonal pair: Anger ↔ Calm (holding and acting versus adjusting and letting be).',
            'pair-desire-disgust': 'Diagonal pair: Desire ↔ Disgust (moving toward appeal versus rejecting the unacceptable).'
        }
    };

    function initGallerySymmetry() {
        const gallery = document.querySelector('.editorial-gallery-9');
        const readout = document.getElementById('gallerySymmetryReadout');
        if (!gallery) return;

        const cards = Array.from(gallery.querySelectorAll('.editorial-art-card[data-pair-id]'));
        if (!cards.length) return;

        let activePair = null;

        function setReadout(pairKey) {
            if (!readout) return;
            const dict = PAIR_MESSAGES[getLang()];
            readout.textContent = dict[pairKey] || dict.default;
        }

        function highlight(pairId) {
            activePair = pairId;
            gallery.classList.add('is-gallery-focus');
            cards.forEach((c) => {
                const same = c.getAttribute('data-pair-id') === pairId;
                c.classList.toggle('is-pair-highlight', same && pairId !== 'center-wake');
                c.classList.toggle('is-pair-center', same && pairId === 'center-wake');
            });
            setReadout(pairId);
        }

        function clearHighlight() {
            activePair = null;
            gallery.classList.remove('is-gallery-focus');
            cards.forEach((c) => {
                c.classList.remove('is-pair-highlight', 'is-pair-center');
            });
            setReadout('default');
        }

        cards.forEach((card) => {
            const pairId = card.getAttribute('data-pair-id');
            if (!card.hasAttribute('tabindex')) card.setAttribute('tabindex', '0');
            card.addEventListener('mouseenter', () => highlight(pairId));
            card.addEventListener('mouseleave', clearHighlight);
            card.addEventListener('focus', () => highlight(pairId));
            card.addEventListener('blur', clearHighlight);
        });

        window.addEventListener('cartograffect:lang-change', () => {
            setReadout(activePair || 'default');
        });
    }

    /* ======================================================================
       5. CHAPITRE 9 : FRISE MONDIALE INTERACTIVE (6 LIGNÉES, ANTIQUITÉ–2026)
       ====================================================================== */
    const LINEAGE_META = {
        all: { fr: 'Tout afficher', en: 'Show all', color: '#151b26' },
        'non-occidental': { fr: 'Non occidental & médiéval', en: 'Non-Western & medieval', color: '#b45309' },
        philosophie: { fr: 'Philosophie & concepts', en: 'Philosophy & concepts', color: '#2b3a67' },
        neurosciences: { fr: 'Neurosciences', en: 'Neuroscience', color: '#1f6f54' },
        psychologie: { fr: 'Psychologie & clinique', en: 'Psychology & clinic', color: '#6d28d9' },
        'sciences-humaines': { fr: 'Sciences humaines', en: 'Humanities & social sci.', color: '#8c4a27' },
        computationnel: { fr: 'Computationnel & intégratif', en: 'Computational & integrative', color: '#0e7490' }
    };

    const WORLD_TIMELINE = [
        { date: 'Antiquité', lineage: 'non-occidental', title: 'Bharata Muni : Nāṭyaśāstra', desc: 'Codifie 49 bhāva et huit saveurs esthétiques (rasas) dans le théâtre indien.', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: 'Antiquité', lineage: 'non-occidental', title: 'Huangdi Neijing (médecine chinoise)', desc: 'Relie les Sept Émotions (qi qing) au souffle vital (qi) et aux viscères.', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: 'Xe–XIe s.', lineage: 'non-occidental', title: 'Abhinavagupta : Abhinavabhāratī', desc: 'Distingue l’émotion ordinaire du rasa contemplatif et ajoute śānta-rasa (la paix).', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: 'IVe–XIIIe s.', lineage: 'non-occidental', title: 'Augustin, Avicenne & Thomas d’Aquin', desc: 'Articulent nafs tripartite et séparation passions corporelles / affections de l’âme.', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: '1798', lineage: 'philosophie', title: 'Emmanuel Kant : Anthropologie', desc: 'Oppose l’affect bref et présent à la passion (Leidenschaft) durable et cachée.', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: '1820', lineage: 'philosophie', bottleneck: true, title: 'Thomas Brown : Lectures (Édimbourg)', desc: 'Crée la catégorie séculière unique d’« émotion », unifiant passions et affections.', href: '#ancres-epistemologiques', ch: 'Ch. 2' },
        { date: '1913–1916', lineage: 'philosophie', title: 'Max Scheler : Éthique matérielle des valeurs', desc: 'Fait de la vie affective une saisie intentionnelle d’une hiérarchie de valeurs.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1927', lineage: 'philosophie', title: 'Martin Heidegger : Être et Temps', desc: 'Befindlichkeit et Stimmung : les tonalités révèlent comment le monde importe.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1928–1939', lineage: 'neurosciences', title: 'Bard (1928), Papez (1937) & Klüver–Bucy (1939)', desc: 'Hypothalamus, boucle hippocampo-cingulaire et complexe amygdalien.', href: '#palier-3-affect', ch: 'Ch. 3' },
        { date: '1939–1941', lineage: 'sciences-humaines', title: 'Norbert Elias (1939) & Lucien Febvre (1941)', desc: 'Historicisent la vie affective : civilisation et histoire des sensibilités.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1949–1952', lineage: 'neurosciences', title: 'Paul D. MacLean : Cerveau viscéral & limbique', desc: 'Synthétise Papez, Klüver–Bucy et amygdale ; modèle triunique influent en clinique.', href: '#palier-3-affect', ch: 'Ch. 3' },
        { date: '1954', lineage: 'neurosciences', title: 'James Olds & Peter Milner', desc: 'Découvrent le renforcement positif par stimulation électrique septale.', href: '#palier-3-affect', ch: 'Ch. 3' },
        { date: '1973', lineage: 'psychologie', title: 'Peter Sifneos & John Nemiah', desc: 'Forgent l’alexithymie et distinguent émotions et sentiments avant Damasio.', href: '#palier-5-sentiments', ch: 'Ch. 5' },
        { date: '1979–1983', lineage: 'sciences-humaines', title: 'Arlie Russell Hochschild : The Managed Heart', desc: 'Analyse les règles de sentiment, le travail et le labeur émotionnels.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1984–1986', lineage: 'psychologie', title: 'Roseman (1984), Smith & Ellsworth (1985), Weiner (1985)', desc: 'Précisent les dimensions d’évaluation cognitive et d’attribution causale.', href: '#palier-4-modeles', ch: 'Ch. 4' },
        { date: '1987', lineage: 'philosophie', title: 'Ronald de Sousa : The Rationality of Emotion', desc: 'Scénarios paradigmatiques et patrons de saillance au cœur de la rationalité.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1988–1997', lineage: 'computationnel', title: 'OCC (1988) & Rosalind Picard (1997)', desc: 'Taxonomie logique à trois branches et naissance de l’informatique affective.', href: '#partie-moteur-predictif', ch: 'Ch. 8' },
        { date: '1994', lineage: 'psychologie', title: 'Allan N. Schore : Régulation dyadique', desc: 'Relie l’accordage précoce soignant–nourrisson à la maturation du stress.', href: '#palier-5-sentiments', ch: 'Ch. 5' },
        { date: '1995–2011', lineage: 'sciences-humaines', title: 'Massumi, Sedgwick, Ahmed & Berlant', desc: 'Tournant affectif : intensités, économies affectives et optimisme cruel.', href: '#palier-5b-humanites', ch: 'Ch. 6' },
        { date: '1998–2007', lineage: 'psychologie', title: 'Fredrickson (1998) & Niedenthal (2007)', desc: 'Théorie Broaden-and-Build et simulation sensorimotrice incarnée.', href: '#palier-4-modeles', ch: 'Ch. 4' },
        { date: '2004–2009', lineage: 'computationnel', title: 'Gratch & Marsella : Modèle EMA', desc: 'Architecture BDI dynamique couplant évaluation et stratégies de coping.', href: '#partie-moteur-predictif', ch: 'Ch. 8' },
        { date: '2017', lineage: 'neurosciences', title: 'Joseph LeDoux & Richard Brown : HOTEC', desc: 'Séparent circuits défensifs de survie et conscience émotionnelle corticale.', href: '#p9-architectures-2025', ch: 'Ch. 9' },
        { date: '2018–2021', lineage: 'neurosciences', title: 'Antonio Damasio : Feeling and Knowing', desc: 'Sentiments homéostatiques hybrides corps–cerveau fondant conscience et culture.', href: '#p9-architectures-2025', ch: 'Ch. 9' },
        { date: '2024', lineage: 'computationnel', title: 'Schiller et al. : The Human Affectome', desc: 'Cadre téléologique unifiant préoccupations et caractéristiques affectives.', href: '#p9-architectures-2025', ch: 'Ch. 9' },
        { date: '2025–2026', lineage: 'computationnel', title: 'Rolls (2025) & Brain Sciences (2026)', desc: 'Renforceurs orbitofrontaux, critique du terme-parapluie « émotion » et appel à un langage transversal.', href: '#p9-architectures-2025', ch: 'Ch. 9' }
    ];

    function initWorldTimeline() {
        const mount = document.getElementById('p9WorldTimelineMount');
        if (!mount) return;

        let activeFilter = 'all';

        function escapeText(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }

        function render() {
            const lang = getLang();
            const isEn = lang === 'en';
            const keys = Object.keys(LINEAGE_META);
            const visibleItems = activeFilter === 'all'
                ? WORLD_TIMELINE
                : WORLD_TIMELINE.filter((item) => item.lineage === activeFilter);

            const buttonsHtml = keys.map((k) => {
                const meta = LINEAGE_META[k];
                const isActive = activeFilter === k;
                const dot = k === 'all'
                    ? ''
                    : `<span class="p9-lineage-dot" style="background:${meta.color}" aria-hidden="true"></span>`;
                return `<button type="button" class="p9-filter-btn${isActive ? ' is-active' : ''}" data-lineage-filter="${k}" aria-pressed="${isActive ? 'true' : 'false'}">${dot}<span>${escapeText(meta[lang])}</span></button>`;
            }).join('');

            const countLabel = isEn
                ? `${visibleItems.length} / ${WORLD_TIMELINE.length} milestones shown`
                : `${visibleItems.length} / ${WORLD_TIMELINE.length} repères affichés`;

            const itemsHtml = visibleItems.map((item) => {
                const meta = LINEAGE_META[item.lineage];
                const bottleneckBadge = item.bottleneck
                    ? `<span class="p9-bottleneck-badge">${isEn ? '1820 · Conceptual bottleneck' : '1820 · Goulot conceptuel'}</span>`
                    : '';
                return `
                    <li class="p9-timeline-item${item.bottleneck ? ' is-bottleneck' : ''}" style="--lineage-color:${meta.color}">
                        <div class="p9-timeline-item__date">${escapeText(item.date)}${bottleneckBadge}</div>
                        <div class="p9-timeline-item__marker" aria-hidden="true"></div>
                        <div class="p9-timeline-item__content">
                            <div class="p9-timeline-item__top">
                                <strong class="p9-timeline-item__title">${escapeText(item.title)}</strong>
                                <span class="p9-timeline-item__tag" style="color:${meta.color}">${escapeText(meta[lang])}</span>
                            </div>
                            <p class="p9-timeline-item__desc">${escapeText(item.desc)}</p>
                            <a href="${item.href}" class="p9-timeline-item__link">${escapeText(item.ch)} &rarr;</a>
                        </div>
                    </li>`;
            }).join('');

            mount.innerHTML = `
                <div class="p9-filter-bar" role="group" aria-label="${isEn ? 'Filter timeline by disciplinary lineage' : 'Filtrer la frise par lignée disciplinaire'}">
                    ${buttonsHtml}
                </div>
                <div class="p9-timeline-meta">${escapeText(countLabel)}</div>
                <ol class="p9-timeline-list">${itemsHtml}</ol>
            `;

            mount.querySelectorAll('[data-lineage-filter]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    activeFilter = btn.getAttribute('data-lineage-filter') || 'all';
                    render();
                });
            });
        }

        render();
        window.addEventListener('cartograffect:lang-change', render);
    }

    /* ======================================================================
       6. CHAPITRE 9 : COMPARATEUR DES 4 ARCHITECTURES (2017–2025)
       ====================================================================== */
    const ARCH_ROWS = [
        {
            name: 'HOTEC (LeDoux & Brown, 2017)',
            badge: 'Ordre supérieur & soi',
            accent: '#2b3a67',
            unit: 'Représentations d’ordre supérieur (HOR) centrées sur le soi, qui assemblent des états phénoménaux comme la peur consciente.',
            substrate: 'Réseaux corticaux généraux de cognition (GNC) ; les circuits sous-corticaux de survie défensive ne fournissent que des entrées non conscientes.',
            consciousness: 'Conscience autonoétique constitutive : sans intégration du soi (« colle associative ») dans une re-représentation (HOROR), il n’y a pas d’émotion vécue.',
            principle: 'Dissociation survie / sentiment : sépare les réponses automatiques aux menaces de l’expérience subjective construite cognitivement.'
        },
        {
            name: 'Théorie des renforceurs (E. T. Rolls, 2025)',
            badge: 'Calcul des récompenses',
            accent: '#8c4a27',
            unit: 'États déclenchés par des renforceurs instrumentaux : présentation, terminaison ou omission de récompenses et de punitions (primaires ou secondaires).',
            substrate: 'Cortex orbitofrontal (OFC), région clé chez l’humain et les primates pour l’apprentissage stimulus–récompense, l’inversion rapide et l’émotion subjective.',
            consciousness: 'Non nécessairement consciente au niveau de base du traitement des renforceurs, bien que l’OFC sous-tende le ressenti subjectif humain.',
            principle: 'Continuum émotion–motivation–raisonnement : définit et classe opérationnellement les émotions selon les contingences de renforcement.'
        },
        {
            name: 'Sentiments homéostatiques (A. Damasio, 2018–2021)',
            badge: 'Hybride corps–cerveau',
            accent: '#1f6f54',
            unit: 'Sentiments homéostatiques hybrides, mêlés aux états internes du corps (faim, douleur, fatigue) sans séparation entre ressenti et état ressenti.',
            substrate: 'Dialogue intime corps–système nerveux : interconnexion directe et bidirectionnelle entre structures corporelles internes et réseau neural.',
            consciousness: 'Gradation en trois étapes (avoir un sentiment, le connaître, y réfléchir) unissant le ressenti à la perspective singulière et à l’appartenance du corps.',
            principle: 'Homéostasie, épanouissement et culture : assure la continuité de la vie, la plénitude et sert de moteur à la création des cultures humaines.'
        },
        {
            name: 'The Human Affectome (D. Schiller et al., 2024)',
            badge: 'Synthèse téléologique',
            accent: '#0e7490',
            unit: 'Deux niveaux d’algorithmes : les préoccupations affectives (pertinence d’objets) et les caractéristiques affectives (valence, éveil).',
            substrate: 'Cadre intégratif transdisciplinaire articulant neurosciences, allostasie et énactivisme sans se réduire à un unique module cérébral.',
            consciousness: 'Expérience globale et métriques qualitatives : plusieurs préoccupations coexistent pour former l’instant vécu, marqué par la valence et l’activation.',
            principle: 'Principe téléologique imbriqué : ajuste l’organisme selon sa zone de confort (viabilité) tout en surveillant sa performance adaptative.'
        }
    ];

    const ARCH_CRITERIA = [
        { key: 'all', fr: 'Tous', en: 'All' },
        { key: 'unit', fr: 'Unité fondamentale', en: 'Core unit' },
        { key: 'substrate', fr: 'Substrat privilégié', en: 'Primary substrate' },
        { key: 'consciousness', fr: 'Statut de la conscience', en: 'Consciousness' },
        { key: 'principle', fr: 'Principe directeur', en: 'Guiding principle' }
    ];

    function initArchComparator() {
        const mount = document.getElementById('p9ArchComparatorMount');
        if (!mount) return;

        let activeCriterion = 'all';

        function escapeText(str) {
            return String(str)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;');
        }

        function render() {
            const lang = getLang();
            const isEn = lang === 'en';
            const btns = ARCH_CRITERIA.map((c) => {
                const active = activeCriterion === c.key;
                return `<button type="button" class="p9-filter-btn${active ? ' is-active' : ''}" data-arch-criterion="${c.key}" aria-pressed="${active ? 'true' : 'false'}">${escapeText(c[lang])}</button>`;
            }).join('');

            const clsFor = (colKey) => {
                if (activeCriterion === 'all') return '';
                return activeCriterion === colKey ? ' is-highlighted' : ' is-dimmed';
            };

            const cardsHtml = ARCH_ROWS.map((row) => `
                <article class="p9-arch-card" style="border-top-color:${row.accent}">
                    <div class="p9-arch-card__head">
                        <h4 class="p9-arch-card__title">${escapeText(row.name)}</h4>
                        <span class="p9-arch-card__badge" style="color:${row.accent}">${escapeText(row.badge)}</span>
                    </div>
                    <div class="p9-arch-grid">
                        <div class="p9-arch-cell${clsFor('unit')}">
                            <span class="p9-arch-cell__label">${escapeText(ARCH_CRITERIA[1][lang])}</span>
                            <p>${escapeText(row.unit)}</p>
                        </div>
                        <div class="p9-arch-cell${clsFor('substrate')}">
                            <span class="p9-arch-cell__label">${escapeText(ARCH_CRITERIA[2][lang])}</span>
                            <p>${escapeText(row.substrate)}</p>
                        </div>
                        <div class="p9-arch-cell${clsFor('consciousness')}">
                            <span class="p9-arch-cell__label">${escapeText(ARCH_CRITERIA[3][lang])}</span>
                            <p>${escapeText(row.consciousness)}</p>
                        </div>
                        <div class="p9-arch-cell${clsFor('principle')}">
                            <span class="p9-arch-cell__label">${escapeText(ARCH_CRITERIA[4][lang])}</span>
                            <p>${escapeText(row.principle)}</p>
                        </div>
                    </div>
                </article>
            `).join('');

            mount.innerHTML = `
                <div class="p9-arch-filters" role="group" aria-label="${isEn ? 'Highlight a comparison criterion' : 'Surligner un critère de comparaison'}">
                    <span class="p9-arch-filters__label">${isEn ? 'Highlight criterion:' : 'Surligner un critère :'}</span>
                    ${btns}
                </div>
                <div class="p9-arch-list">${cardsHtml}</div>
            `;

            mount.querySelectorAll('[data-arch-criterion]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    activeCriterion = btn.getAttribute('data-arch-criterion') || 'all';
                    render();
                });
            });
        }

        render();
        window.addEventListener('cartograffect:lang-change', render);
    }

    /* ======================================================================
       INIT
       ====================================================================== */
    function initAll() {
        initReadingMode();
        initChronoToc();
        initGlossary();
        initGallerySymmetry();
        initWorldTimeline();
        initArchComparator();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {
        initAll();
    }
})();
