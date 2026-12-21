// @ts-check
/**
 * OriginsSection — Orchestrateur de la section
 * « Les Origines : Pourquoi nos émotions ne sont pas des anomalies ».
 *
 * Gère :
 * - le sommaire interactif (latéral sticky sur desktop, compact sur mobile)
 * - l'indicateur de progression de lecture propre à la section
 * - le comparateur visuel à 5 dimensions (avec bascule mobile)
 * - le montage des sous-composants (StoneThoughtExperiment, CoffeeLoopSimulator, CartesianBayesianCards)
 * - l'accordéon des références bibliographiques + galerie des 5 penseurs
 */
(function (global) {
    'use strict';

    /**
     * Génère le HTML d'une illustration éditoriale.
     * @param {import('./originesData.js').VisualAsset} visual
     * @param {{ priority?: boolean, tone?: 'terra' | 'indigo' | 'emerald' }} [opts]
     * @returns {string}
     */
    function renderEditorialFigure(visual, opts) {
        const comps = global.OriginesComponents;
        const { escapeHtml } = comps.AuthorPortraitCard;
        const options = opts || {};
        const loading = options.priority ? 'eager' : 'lazy';
        const tone = options.tone || 'indigo';

        return `
            <figure class="orig-figure orig-figure--${escapeHtml(tone)}">
                <div class="orig-figure__frame" style="aspect-ratio: ${escapeHtml(visual.ratio)};">
                    <img
                        src="${escapeHtml(visual.src)}"
                        alt="${escapeHtml(visual.alt)}"
                        width="${visual.width}"
                        height="${visual.height}"
                        loading="${loading}"
                        decoding="async"
                        class="orig-figure__img"
                    >
                </div>
                <figcaption class="orig-figure__caption">
                    <span class="orig-figure__tag">${escapeHtml(visual.eyebrow)}</span>
                    <span>${escapeHtml(visual.caption)}</span>
                </figcaption>
            </figure>
        `;
    }

    /**
     * Initialise le sommaire interactif et la jauge de progression de lecture de la section.
     * @param {HTMLElement} sectionEl
     */
    function initReadingProgressAndToc(sectionEl) {
        const progressBar = /** @type {HTMLElement | null} */ (sectionEl.querySelector('#origSectionProgressFill'));
        const progressPct = sectionEl.querySelector('#origSectionProgressPct');
        const mobileProgressFill = /** @type {HTMLElement | null} */ (sectionEl.querySelector('#origMobileProgressFill'));
        const mobileProgressPct = sectionEl.querySelector('#origMobileProgressPct');
        const tocLinks = Array.from(sectionEl.querySelectorAll('[data-orig-toc-link]'));
        const subSections = Array.from(sectionEl.querySelectorAll('[data-orig-subsection]'));

        let ticking = false;

        function updateProgress() {
            ticking = false;
            const rect = sectionEl.getBoundingClientRect();
            const viewportH = window.innerHeight || 800;
            const totalScrollable = Math.max(1, rect.height - viewportH * 0.55);
            const passed = Math.max(0, viewportH * 0.35 - rect.top);
            const ratio = Math.max(0, Math.min(1, passed / totalScrollable));
            const pct = Math.round(ratio * 100);

            if (progressBar) progressBar.style.width = `${pct}%`;
            if (progressPct) progressPct.textContent = `${pct} %`;
            if (mobileProgressFill) mobileProgressFill.style.width = `${pct}%`;
            if (mobileProgressPct) mobileProgressPct.textContent = `${pct} %`;

            // Fallback scrollspy par position si IntersectionObserver manque un seuil rapide
            let activeId = subSections[0] ? subSections[0].id : '';
            const thresholdY = viewportH * 0.36;
            subSections.forEach((sub) => {
                if (sub.getBoundingClientRect().top <= thresholdY) {
                    activeId = sub.id;
                }
            });
            setActiveToc(activeId);
        }

        const mobileTrack = /** @type {HTMLElement | null} */ (sectionEl.querySelector('.orig-mobile-toc__links'));

        /**
         * @param {string} activeId
         */
        function setActiveToc(activeId) {
            if (!activeId) return;
            tocLinks.forEach((link) => {
                const href = link.getAttribute('href') || '';
                const isActive = href === `#${activeId}`;
                link.classList.toggle('is-active', isActive);
                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                    if (mobileTrack && link.classList.contains('orig-mobile-toc__pill')) {
                        const targetLeft = /** @type {HTMLElement} */ (link).offsetLeft - (mobileTrack.clientWidth / 2) + (/** @type {HTMLElement} */ (link).offsetWidth / 2);
                        mobileTrack.scrollTo({ left: Math.max(0, targetLeft), behavior: 'auto' });
                    }
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        }

        window.addEventListener('scroll', () => {
            if (!ticking) {
                ticking = true;
                window.requestAnimationFrame(updateProgress);
            }
        }, { passive: true });
        window.addEventListener('resize', updateProgress, { passive: true });

        if (typeof IntersectionObserver !== 'undefined' && subSections.length) {
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveToc(entry.target.id);
                    }
                });
            }, { rootMargin: '-25% 0px -55% 0px', threshold: 0 });
            subSections.forEach((s) => io.observe(s));
        }

        updateProgress();
    }

    /**
     * Monte le comparateur visuel des deux flux sur 5 dimensions.
     * @param {HTMLElement | null} rootEl
     */
    function mountComparator(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { COMPARISON_DIMENSIONS } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <div class="orig-comparator-shell" aria-labelledby="orig-comp-heading">
                <div class="orig-comparator-header">
                    <div>
                        <span class="orig-kicker orig-kicker--indigo">Comparateur fonctionnel &amp; phénoménologique</span>
                        <h4 id="orig-comp-heading" class="orig-card-heading">Conscience du Mouvement vs Mouvement de la Conscience</h4>
                    </div>
                    <div class="orig-segmented orig-comparator-filter" role="group" aria-label="Filtrer les colonnes sur mobile">
                        <button type="button" data-comp-mode="both" aria-pressed="true" class="orig-segmented__btn is-active">Les deux flux</button>
                        <button type="button" data-comp-mode="bottom-up" aria-pressed="false" class="orig-segmented__btn">Ascendant</button>
                        <button type="button" data-comp-mode="top-down" aria-pressed="false" class="orig-segmented__btn">Descendant</button>
                    </div>
                </div>

                <!-- Vue tableau responsive (desktop & tablette large) -->
                <div class="orig-comp-table-wrap">
                    <table class="orig-comp-table">
                        <caption class="orig-sr-only">Comparaison entre Conscience du Mouvement (circuit ascendant) et Mouvement de la Conscience (circuit descendant) sur 5 dimensions</caption>
                        <thead>
                            <tr>
                                <th scope="col" class="orig-comp-table__dim">Dimension</th>
                                <th scope="col" class="orig-comp-table__col orig-comp-table__col--terra">
                                    <span class="orig-flow-badge orig-flow-badge--terra">&uarr; Circuit ascendant (bottom-up)</span>
                                    <strong>Conscience du Mouvement</strong>
                                </th>
                                <th scope="col" class="orig-comp-table__col orig-comp-table__col--indigo">
                                    <span class="orig-flow-badge orig-flow-badge--indigo">&darr; Circuit descendant (top-down)</span>
                                    <strong>Mouvement de la Conscience</strong>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            ${COMPARISON_DIMENSIONS.map((row) => `
                                <tr>
                                    <th scope="row" class="orig-comp-table__rowhead">${escapeHtml(row.dimension)}</th>
                                    <td class="orig-comp-table__cell orig-comp-table__cell--terra">${escapeHtml(row.bottomUp)}</td>
                                    <td class="orig-comp-table__cell orig-comp-table__cell--indigo">${escapeHtml(row.topDown)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                <!-- Vue cartes empilées sur mobile avec filtre par flux -->
                <div id="origCompMobileCards" class="orig-comp-mobile" data-mode="both">
                    ${COMPARISON_DIMENSIONS.map((row) => `
                        <article class="orig-comp-mobile-card">
                            <h5 class="orig-comp-mobile-card__dim">${escapeHtml(row.dimension)}</h5>
                            <div class="orig-comp-mobile-card__cols">
                                <div class="orig-comp-mobile-pane orig-comp-mobile-pane--terra">
                                    <span class="orig-flow-badge orig-flow-badge--terra">&uarr; Conscience du Mouvement (bottom-up)</span>
                                    <p>${escapeHtml(row.bottomUp)}</p>
                                </div>
                                <div class="orig-comp-mobile-pane orig-comp-mobile-pane--indigo">
                                    <span class="orig-flow-badge orig-flow-badge--indigo">&darr; Mouvement de la Conscience (top-down)</span>
                                    <p>${escapeHtml(row.topDown)}</p>
                                </div>
                            </div>
                        </article>
                    `).join('')}
                </div>
            </div>
        `;

        const filterBtns = Array.from(rootEl.querySelectorAll('[data-comp-mode]'));
        const mobileCards = rootEl.querySelector('#origCompMobileCards');
        const tableWrap = rootEl.querySelector('.orig-comp-table-wrap');

        filterBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const mode = btn.getAttribute('data-comp-mode') || 'both';
                filterBtns.forEach((b) => {
                    const active = b === btn;
                    b.classList.toggle('is-active', active);
                    b.setAttribute('aria-pressed', active ? 'true' : 'false');
                });
                if (mobileCards) mobileCards.setAttribute('data-mode', mode);
                if (tableWrap) tableWrap.setAttribute('data-mode', mode);
            });
        });
    }

    /**
     * Monte l'accordéon des références bibliographiques et la galerie des 5 penseurs.
     * @param {HTMLElement | null} rootEl
     */
    function mountReferencesAccordion(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { REFERENCES, AUTHORS } = comps.DATA;
        const { escapeHtml, renderThinkersGallery } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <details class="orig-accordion" id="origReferencesAccordion">
                <summary class="orig-accordion__summary">
                    <div>
                        <span class="orig-kicker orig-kicker--neutral">Appareil critique &amp; galerie</span>
                        <h3 class="orig-accordion__title">Références bibliographiques &amp; Galerie des penseurs (${REFERENCES.length} sources clés)</h3>
                    </div>
                    <span class="orig-accordion__chevron" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
                    </span>
                </summary>
                <div class="orig-accordion__content">
                    <div class="orig-gallery-wrap">
                        <h4 class="orig-gallery-title">Galerie des cinq penseurs et chercheurs convoqués</h4>
                        ${renderThinkersGallery(AUTHORS, ['descartes', 'spinoza', 'damasio', 'friston', 'kambouchner'])}
                    </div>
                    <ol class="orig-ref-list">
                        ${REFERENCES.map((ref) => `
                            <li class="orig-ref-item">
                                <div class="orig-ref-item__key">${escapeHtml(ref.key)}</div>
                                <div class="orig-ref-item__body">
                                    <p class="orig-ref-item__cite">${escapeHtml(ref.citation)}</p>
                                    <p class="orig-ref-item__note">${escapeHtml(ref.note)}</p>
                                </div>
                            </li>
                        `).join('')}
                    </ol>
                </div>
            </details>
        `;
    }

    /**
     * Monte l'ensemble de la section dans `#ancres-epistemologiques`.
     */
    function initOriginsSection() {
        const sectionEl = document.getElementById('ancres-epistemologiques');
        const comps = global.OriginesComponents;
        if (!sectionEl || !comps || !comps.DATA) return;

        const { VISUALS, TOC_ITEMS } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        sectionEl.innerHTML = `
            <div class="orig-shell">
                <!-- Sommaire compact mobile (avec jauge de progression de la section) -->
                <div class="orig-mobile-toc" aria-label="Navigation et progression dans Les Origines">
                    <div class="orig-mobile-toc__top">
                        <span class="orig-mobile-toc__label">Progression dans cette section</span>
                        <span id="origMobileProgressPct" class="orig-mobile-toc__pct">0 %</span>
                    </div>
                    <div class="orig-progress-track" aria-hidden="true">
                        <div id="origMobileProgressFill" class="orig-progress-fill" style="width:0%"></div>
                    </div>
                    <nav class="orig-mobile-toc__links" aria-label="Sous-parties de la section Les Origines">
                        ${TOC_ITEMS.map((item, idx) => `
                            <a href="#${escapeHtml(item.id)}" data-orig-toc-link class="orig-mobile-toc__pill ${idx === 0 ? 'is-active' : ''}">${escapeHtml(item.shortLabel)}</a>
                        `).join('')}
                    </nav>
                </div>

                <div class="orig-layout">
                    <!-- Sommaire latéral desktop sticky + indicateur de progression -->
                    <aside class="orig-sidebar" aria-label="Sommaire de la section Les Origines">
                        <div class="orig-sidebar__card">
                            <div class="orig-sidebar__head">
                                <span class="orig-kicker orig-kicker--neutral">Essai interactif</span>
                                <div class="orig-sidebar__title">Sommaire des Origines</div>
                            </div>
                            <div class="orig-sidebar__progress">
                                <div class="orig-sidebar__progress-row">
                                    <span>Lecture de la section</span>
                                    <strong id="origSectionProgressPct">0 %</strong>
                                </div>
                                <div class="orig-progress-track" aria-hidden="true">
                                    <div id="origSectionProgressFill" class="orig-progress-fill" style="width:0%"></div>
                                </div>
                            </div>
                            <nav aria-label="Navigation des sous-parties">
                                <ul class="orig-toc-list">
                                    ${TOC_ITEMS.map((item, idx) => `
                                        <li>
                                            <a href="#${escapeHtml(item.id)}" data-orig-toc-link class="orig-toc-link ${idx === 0 ? 'is-active' : ''}">
                                                ${escapeHtml(item.title)}
                                            </a>
                                        </li>
                                    `).join('')}
                                </ul>
                            </nav>
                            <div class="orig-sidebar__legend" aria-label="Code couleur des deux flux">
                                <div class="orig-legend-item">
                                    <span class="orig-legend-dot orig-legend-dot--terra" aria-hidden="true"></span>
                                    <span>Flux ascendant (<em>bottom-up</em>)</span>
                                </div>
                                <div class="orig-legend-item">
                                    <span class="orig-legend-dot orig-legend-dot--indigo" aria-hidden="true"></span>
                                    <span>Flux descendant (<em>top-down</em>)</span>
                                </div>
                            </div>
                        </div>
                    </aside>

                    <!-- Colonne éditoriale principale -->
                    <div class="orig-main">
                        <!-- BLOC 1 : HERO ÉDITORIAL -->
                        <article id="origines-ouverture" data-orig-subsection class="orig-block orig-hero-block">
                            <div class="orig-hero-eyebrow">
                                <span class="orig-pill orig-pill--terra">Philosophie des affects &amp; Traitement Prédictif</span>
                            </div>
                            <h2 class="orig-hero-title">
                                Les Origines : <span class="orig-hero-title__accent">Pourquoi nos émotions ne sont pas des anomalies</span>
                            </h2>
                            <p class="orig-hero-subtitle">
                                De la pierre au sujet prédictif : comment le mouvement devient conscience
                            </p>

                            <div class="orig-hero-lead">
                                <p>
                                    Qu’y a-t-il de commun entre une pierre qui roule au bas d’une pente, la surprise d’un café matinal plus amer que prévu et les traités du XVII<sup>e</sup> siècle signés par René Descartes et Baruch Spinoza ? À première vue, rien. À y regarder de plus près, tout le secret de notre vie affective tient dans ce passage continu de l’inertie physique à la sensibilité prédictive.
                                </p>
                                <p>
                                    Selon le cadre du <strong>Traitement Prédictif</strong> (Friston, 2010), notre cerveau n’enregistre pas passivement le monde : il fait dialoguer sans relâche deux courants inverses. D’un côté, une <strong class="orig-text-terra">Conscience du Mouvement</strong> (<em>flux ascendant / bottom-up</em>) qui fait remonter les signaux du corps et les surprises sensorielles ; de l’autre, un <strong class="orig-text-indigo">Mouvement de la Conscience</strong> (<em>flux descendant / top-down</em>) qui projette nos attentes, nos anticipations et notre pouvoir d’agir. Loin d’être des bugs irrationnels venant perturber une pensée pure, nos émotions sont le prolongement naturel de la régulation du vivant.
                                </p>
                            </div>

                            ${renderEditorialFigure(VISUALS.hero, { priority: true, tone: 'indigo' })}
                        </article>

                        <!-- BLOC 2 : SOUS-PARTIE 1 — DE L'INERTIE À LA VIE -->
                        <article id="origines-inertie-vie" data-orig-subsection class="orig-block">
                            <header class="orig-sub-header">
                                <span class="orig-kicker orig-kicker--terra">Sous-partie 1 · Seuil du vivant</span>
                                <h3 class="orig-sub-title">De l’inertie à la vie : ce qui sépare une pierre d’un être conscient</h3>
                                <p class="orig-sub-lead">
                                    Pour comprendre pourquoi nous ressentons, demandons-nous d’abord à quel moment précis le mouvement cesse d’être aveugle pour devenir expérience vécue.
                                </p>
                            </header>

                            ${renderEditorialFigure(VISUALS.inertie, { tone: 'terra' })}

                            <div id="origStoneMount"></div>
                        </article>

                        <!-- BLOC 3 : SOUS-PARTIE 2 — LA DOUBLE DYNAMIQUE DE LA CONSCIENCE -->
                        <article id="origines-double-dynamique" data-orig-subsection class="orig-block">
                            <header class="orig-sub-header">
                                <span class="orig-kicker orig-kicker--indigo">Sous-partie 2 · Polarité prédictive</span>
                                <h3 class="orig-sub-title">La double dynamique de la conscience</h3>
                                <p class="orig-sub-lead">
                                    Tout état affectif naît à la jonction entre ce qui remonte du corps en prise directe avec le réel et ce qui descend de nos modèles anticipateurs.
                                </p>
                            </header>

                            <div id="origComparatorMount"></div>

                            <div class="orig-coffee-intro-grid">
                                <div class="orig-coffee-intro-copy">
                                    <span class="orig-kicker orig-kicker--terra">Illustration du mécanisme</span>
                                    <h4 class="orig-card-heading">Quand le réel contredit l’attente : une gorgée suffit</h4>
                                    <p>
                                        Pour observer cette double dynamique à l’œuvre sans jargon technique, il suffit d’un geste banal du matin : porter une tasse de café à ses lèvres en s’attendant à une boisson douce, et découvrir soudain qu’elle est intensément amère.
                                    </p>
                                    <p>
                                        En quelques fractions de seconde se déploie toute l’économie d’un esprit prédictif disposant d’un <strong>budget adaptatif fini</strong> : faut-il agir sur la tasse pour conformer le monde à son attente, ou réviser son attente pour accueillir le monde tel qu’il est ?
                                    </p>
                                </div>
                                <div class="orig-coffee-intro-art">
                                    ${renderEditorialFigure(VISUALS.cafe, { tone: 'terra' })}
                                </div>
                            </div>

                            <div id="origCoffeeMount"></div>
                        </article>

                        <!-- BLOC 4 : SOUS-PARTIE 3 — SPINOZA ET DESCARTES -->
                        <article id="origines-spinoza-descartes" data-orig-subsection class="orig-block">
                            <header class="orig-sub-header">
                                <span class="orig-kicker orig-kicker--indigo">Sous-partie 3 · Généalogie philosophique</span>
                                <h3 class="orig-sub-title">Spinoza et Descartes : deux alliés inattendus</h3>
                                <p class="orig-sub-lead">
                                    Longtemps présentés comme des adversaires irréductibles, les deux penseurs éclairent chacun un versant complémentaire de notre intelligence incarnée.
                                </p>
                            </header>

                            ${renderEditorialFigure(VISUALS.dialogue, { tone: 'indigo' })}

                            <div id="origDialogueMount"></div>
                        </article>

                        <!-- BLOC 5 : RÉFÉRENCES BIBLIOGRAPHIQUES & GALERIE DES PENSEURS -->
                        <article id="origines-references" data-orig-subsection class="orig-block orig-block--refs">
                            <div id="origReferencesMount"></div>
                        </article>

                        <!-- Lien discret de navigation vers la section suivante du site -->
                        <div class="section-nav-footer">
                            <a href="#syntheses-visuelles" class="orig-footer-nav-link">
                                <span aria-hidden="true">&uarr;</span> Précédent : Synthèses
                            </a>
                            <a href="#partie-moteur-predictif" class="orig-footer-nav-cta">
                                <span>1. Découvrir le Fonctionnement</span>
                                <span aria-hidden="true">&darr;</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        `;

        comps.StoneThoughtExperiment.mount(sectionEl.querySelector('#origStoneMount'));
        mountComparator(sectionEl.querySelector('#origComparatorMount'));
        comps.CoffeeLoopSimulator.mount(sectionEl.querySelector('#origCoffeeMount'));
        comps.CartesianBayesianCards.mount(sectionEl.querySelector('#origDialogueMount'));
        mountReferencesAccordion(sectionEl.querySelector('#origReferencesMount'));

        initReadingProgressAndToc(sectionEl);

        // Navigation fluide et accessible pour le sommaire (prioritaire sur le listener générique)
        sectionEl.querySelectorAll('[data-orig-toc-link]').forEach((link) => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (!href || !href.startsWith('#')) return;
                const target = /** @type {HTMLElement | null} */ (document.querySelector(href));
                if (!target) return;
                e.preventDefault();
                e.stopImmediatePropagation();
                const stickyOffset = window.innerWidth < 1024 ? 216 : 148;
                const offsetTop = Math.max(0, target.getBoundingClientRect().top + window.scrollY - stickyOffset);
                const reduced = Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
                window.scrollTo({ top: offsetTop, behavior: reduced ? 'auto' : 'smooth' });
                if (window.history && typeof window.history.pushState === 'function') {
                    window.history.pushState(null, '', href);
                }
                if (!target.hasAttribute('tabindex')) {
                    target.setAttribute('tabindex', '-1');
                }
                target.focus({ preventScroll: true });
            });
        });
    }

    if (document.getElementById('ancres-epistemologiques')) {
        initOriginsSection();
    } else if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOriginsSection);
    } else {
        initOriginsSection();
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.OriginsSection = { init: initOriginsSection };
})(window);
