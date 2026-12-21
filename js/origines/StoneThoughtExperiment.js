// @ts-check
/**
 * StoneThoughtExperiment — Module interactif « De la pierre au sujet »
 * Sélecteur synchronisé à 4 paliers (onglets + curseur), schéma SVG évolutif,
 * frise de la généalogie continue et encadré « Idée clé » sur le conatus (Spinoza, 1677).
 */
(function (global) {
    'use strict';

    /**
     * Génère le schéma SVG didactique propre à chaque palier (0..3).
     * @param {number} index
     * @returns {string}
     */
    function renderStageSvg(index) {
        if (index === 0) {
            return `
                <svg viewBox="0 0 360 220" class="orig-stage-svg" role="img" aria-label="Schéma du palier 1 : pierre inerte soumise à la gravité et au choc mécanique">
                    <defs>
                        <marker id="origArrowStone0" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M0 1 L10 5 L0 9 z" fill="#475569"/>
                        </marker>
                    </defs>
                    <line x1="24" y1="184" x2="336" y2="184" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="5 4"/>
                    <text x="180" y="204" text-anchor="middle" class="orig-svg-caption">Sol · Dissipation mécanique sans intériorité</text>
                    <path d="M180 22 L180 76" stroke="#475569" stroke-width="2.2" stroke-dasharray="4 3" marker-end="url(#origArrowStone0)"/>
                    <text x="194" y="52" class="orig-svg-label">Gravité</text>
                    <polygon points="180,86 218,108 212,152 162,162 142,126 154,96" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
                    <polyline points="154,96 180,122 218,108" fill="none" stroke="#94a3b8" stroke-width="1.4"/>
                    <line x1="180" y1="122" x2="162" y2="162" stroke="#94a3b8" stroke-width="1.4"/>
                    <path d="M132 174 L112 164 M228 174 L248 164 M180 176 L180 190" stroke="#64748b" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
            `;
        }
        if (index === 1) {
            return `
                <svg viewBox="0 0 360 220" class="orig-stage-svg" role="img" aria-label="Schéma du palier 2 : pierre équipée de capteurs réagissant mécaniquement sans souci de soi">
                    <defs>
                        <marker id="origArrowStone1" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M0 1 L10 5 L0 9 z" fill="#b45309"/>
                        </marker>
                    </defs>
                    <path d="M58 112 A42 42 0 0 1 92 78" fill="none" stroke="#d97706" stroke-width="1.8" stroke-dasharray="4 3"/>
                    <path d="M44 112 A56 56 0 0 1 92 64" fill="none" stroke="#d97706" stroke-width="1.3" stroke-dasharray="3 3"/>
                    <line x1="78" y1="112" x2="132" y2="112" stroke="#b45309" stroke-width="2" marker-end="url(#origArrowStone1)"/>
                    <text x="64" y="144" text-anchor="middle" class="orig-svg-label">Signal externe</text>
                    <polygon points="180,68 224,94 218,148 164,162 138,122 150,84" fill="#e2e8f0" stroke="#334155" stroke-width="2.2"/>
                    <circle cx="144" cy="112" r="9" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
                    <circle cx="216" cy="100" r="8" fill="#fef3c7" stroke="#b45309" stroke-width="2"/>
                    <path d="M153 112 L180 112 L208 100" fill="none" stroke="#b45309" stroke-width="1.8" stroke-dasharray="3 2"/>
                    <path d="M236 100 L292 100" stroke="#475569" stroke-width="2.2" marker-end="url(#origArrowStone1)"/>
                    <text x="272" y="84" text-anchor="middle" class="orig-svg-label">Réflexe câblé</text>
                    <text x="180" y="198" text-anchor="middle" class="orig-svg-caption">Capteur → Actionneur · Aucun enjeu vital</text>
                </svg>
            `;
        }
        if (index === 2) {
            return `
                <svg viewBox="0 0 360 220" class="orig-stage-svg" role="img" aria-label="Schéma du palier 3 : organisme vivant auto-organisé maintenant son intégrité">
                    <defs>
                        <marker id="origArrowLife" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                            <path d="M0 1 L10 5 L0 9 z" fill="#c2410c"/>
                        </marker>
                    </defs>
                    <ellipse cx="180" cy="108" rx="108" ry="66" fill="#fff7ed" stroke="#c2410c" stroke-width="2.4"/>
                    <ellipse cx="180" cy="108" rx="94" ry="54" fill="#ffffff" stroke="#fdba74" stroke-width="1.4" stroke-dasharray="5 3"/>
                    <path d="M126 108 C126 78, 234 78, 234 108 C234 138, 126 138, 126 108" fill="none" stroke="#c2410c" stroke-width="2.2" class="orig-svg-flow" marker-end="url(#origArrowLife)"/>
                    <circle cx="180" cy="108" r="20" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
                    <circle cx="180" cy="108" r="6" fill="#c2410c"/>
                    <path d="M44 108 L80 108" stroke="#64748b" stroke-width="2" stroke-dasharray="3 3" marker-end="url(#origArrowLife)"/>
                    <text x="58" y="92" text-anchor="middle" class="orig-svg-label">Perturbation</text>
                    <text x="180" y="198" text-anchor="middle" class="orig-svg-caption">Frontière active · Conatus &amp; homéostasie</text>
                </svg>
            `;
        }
        return `
            <svg viewBox="0 0 360 220" class="orig-stage-svg" role="img" aria-label="Schéma du palier 4 : sujet conscient articulant flux ascendant et anticipation descendante">
                <defs>
                    <marker id="origArrowIndigo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0 1 L10 5 L0 9 z" fill="#4338ca"/>
                    </marker>
                    <marker id="origArrowTerra" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0 1 L10 5 L0 9 z" fill="#c2410c"/>
                    </marker>
                </defs>
                <rect x="92" y="22" width="176" height="44" rx="12" fill="#eef2ff" stroke="#4338ca" stroke-width="2"/>
                <text x="180" y="42" text-anchor="middle" class="orig-svg-title-indigo">Anticipation &amp; Conscience de soi</text>
                <text x="180" y="57" text-anchor="middle" class="orig-svg-sub">Modèles réflexifs · Flux descendant</text>

                <rect x="92" y="142" width="176" height="42" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="2"/>
                <text x="180" y="161" text-anchor="middle" class="orig-svg-title-terra">Corps &amp; Sentience</text>
                <text x="180" y="176" text-anchor="middle" class="orig-svg-sub">Signaux vitaux · Flux ascendant</text>

                <path d="M132 68 C114 96, 114 114, 132 140" fill="none" stroke="#4338ca" stroke-width="2.4" class="orig-svg-flow" marker-end="url(#origArrowIndigo)"/>
                <path d="M228 140 C246 114, 246 96, 228 68" fill="none" stroke="#c2410c" stroke-width="2.4" class="orig-svg-flow" marker-end="url(#origArrowTerra)"/>

                <circle cx="180" cy="104" r="22" fill="#ecfdf5" stroke="#047857" stroke-width="2"/>
                <circle cx="180" cy="104" r="7" fill="#047857"/>
                <text x="180" y="206" text-anchor="middle" class="orig-svg-caption">Boucle vivante : de la conscience d’être à la conscience de soi</text>
            </svg>
        `;
    }

    /**
     * Monte le composant interactif « De la pierre au sujet » dans son conteneur.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { STONE_STAGES, GENEALOGY_STEPS, AUTHORS } = comps.DATA;
        const { escapeHtml, renderPortraitMedallion } = comps.AuthorPortraitCard;

        let activeStage = 0;
        let activeGenealogyId = GENEALOGY_STEPS[0].id;

        rootEl.innerHTML = `
            <div class="orig-stone-shell" aria-labelledby="orig-stone-heading">
                <div class="orig-stone-header">
                    <div>
                        <span class="orig-kicker orig-kicker--neutral">Expérience de pensée interactive</span>
                        <h4 id="orig-stone-heading" class="orig-card-heading">De la pierre au sujet : 4 paliers vers la conscience</h4>
                    </div>
                    <div class="orig-slider-wrap">
                        <label for="origStoneRange" class="orig-slider-label">Parcourir les paliers</label>
                        <input
                            id="origStoneRange"
                            type="range"
                            min="0"
                            max="3"
                            step="1"
                            value="0"
                            class="orig-range"
                            aria-valuetext="${escapeHtml(STONE_STAGES[0].title)}"
                        >
                    </div>
                </div>

                <div class="orig-stone-tabs" role="tablist" aria-label="Paliers de l’inertie au sujet conscient">
                    ${STONE_STAGES.map((st, idx) => `
                        <button
                            type="button"
                            role="tab"
                            id="orig-stone-tab-${idx}"
                            aria-selected="${idx === 0 ? 'true' : 'false'}"
                            aria-controls="orig-stone-panel"
                            data-stone-idx="${idx}"
                            class="orig-stone-tab ${idx === 0 ? 'is-active' : ''}"
                        >
                            <span class="orig-stone-tab__num">0${idx + 1}</span>
                            <span class="orig-stone-tab__title">${escapeHtml(st.title)}</span>
                        </button>
                    `).join('')}
                </div>

                <div id="orig-stone-panel" role="tabpanel" aria-labelledby="orig-stone-tab-0" class="orig-stone-panel" aria-live="polite">
                    <div class="orig-stone-grid">
                        <div class="orig-stone-visual" id="origStoneSvgWrap">
                            ${renderStageSvg(0)}
                        </div>
                        <div class="orig-stone-copy">
                            <span id="origStoneBadge" class="orig-pill orig-pill--neutral">${escapeHtml(STONE_STAGES[0].badge)}</span>
                            <h5 id="origStoneTitle" class="orig-stone-title">${escapeHtml(STONE_STAGES[0].title)}</h5>
                            <p id="origStoneSubtitle" class="orig-stone-subtitle">${escapeHtml(STONE_STAGES[0].subtitle)}</p>
                            <p id="origStoneSummary" class="orig-stone-summary">${escapeHtml(STONE_STAGES[0].summary)}</p>

                            <div class="orig-stone-facts">
                                <div class="orig-fact-box">
                                    <span class="orig-fact-box__label">Fonctionnement</span>
                                    <p id="origStoneMech" class="orig-fact-box__text">${escapeHtml(STONE_STAGES[0].mechanism)}</p>
                                </div>
                                <div class="orig-fact-box">
                                    <span class="orig-fact-box__label">Rapport à sa propre existence</span>
                                    <p id="origStoneExist" class="orig-fact-box__text">${escapeHtml(STONE_STAGES[0].relationToExistence)}</p>
                                </div>
                            </div>

                            <div class="orig-gauges" aria-label="Indicateurs conceptuels du palier">
                                <div class="orig-gauge">
                                    <div class="orig-gauge__head">
                                        <span>Automouvement</span>
                                        <span id="origGaugeAutoText" class="orig-gauge__val">${escapeHtml(STONE_STAGES[0].labels.autonomie)}</span>
                                    </div>
                                    <div class="orig-gauge__track"><div id="origGaugeAutoBar" class="orig-gauge__fill orig-gauge__fill--terra" style="width:${STONE_STAGES[0].metrics.autonomie}%"></div></div>
                                </div>
                                <div class="orig-gauge">
                                    <div class="orig-gauge__head">
                                        <span>Régulation active</span>
                                        <span id="origGaugeRegText" class="orig-gauge__val">${escapeHtml(STONE_STAGES[0].labels.regulation)}</span>
                                    </div>
                                    <div class="orig-gauge__track"><div id="origGaugeRegBar" class="orig-gauge__fill orig-gauge__fill--emerald" style="width:${STONE_STAGES[0].metrics.regulation}%"></div></div>
                                </div>
                                <div class="orig-gauge">
                                    <div class="orig-gauge__head">
                                        <span>Intériorité consciente</span>
                                        <span id="origGaugeSubjText" class="orig-gauge__val">${escapeHtml(STONE_STAGES[0].labels.subjectivite)}</span>
                                    </div>
                                    <div class="orig-gauge__track"><div id="origGaugeSubjBar" class="orig-gauge__fill orig-gauge__fill--indigo" style="width:${STONE_STAGES[0].metrics.subjectivite}%"></div></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Frise de la généalogie continue -->
                <div class="orig-genealogy" aria-label="Frise de la généalogie continue du mouvement à la conscience de soi">
                    <div class="orig-genealogy__head">
                        <span class="orig-kicker orig-kicker--indigo">Généalogie continue</span>
                        <span class="orig-genealogy__hint">Cliquez un jalon pour inspecter sa place dans le continuum</span>
                    </div>
                    <ol class="orig-genealogy__track">
                        ${GENEALOGY_STEPS.map((g, idx) => `
                            <li class="orig-genealogy__item">
                                <button
                                    type="button"
                                    data-genealogy-id="${escapeHtml(g.id)}"
                                    data-genealogy-stage="${g.stageIndex}"
                                    aria-pressed="${idx === 0 ? 'true' : 'false'}"
                                    class="orig-genealogy__node ${idx === 0 ? 'is-active' : ''}"
                                >
                                    <span class="orig-genealogy__step">${idx + 1}</span>
                                    <span>${escapeHtml(g.label)}</span>
                                </button>
                                ${idx < GENEALOGY_STEPS.length - 1 ? '<span class="orig-genealogy__arrow" aria-hidden="true">&rarr;</span>' : ''}
                            </li>
                        `).join('')}
                    </ol>
                    <p id="origGenealogyCaption" class="orig-genealogy__caption">${escapeHtml(GENEALOGY_STEPS[0].caption)}</p>
                </div>

                <!-- Encadré Idée clé avec médaillon Spinoza -->
                <aside class="orig-key-idea" aria-label="Idée clé sur le conatus selon Spinoza">
                    <div class="orig-key-idea__content">
                        <span class="orig-kicker orig-kicker--terra">Idée clé · Spinoza (1677)</span>
                        <h5 class="orig-key-idea__title">Le <em>conatus</em> : pourquoi l’erreur importe au vivant</h5>
                        <p class="orig-key-idea__text">
                            Pour Spinoza, chaque être vivant est habité par un effort fondamental pour <strong>persévérer dans son être</strong> (<em>conatus</em>). Tant qu’une pierre chute, rien ne s’oppose à sa propre destruction : aucune valeur n’existe pour elle. Dès qu’un organisme cherche à maintenir son organisation, chaque écart vis-à-vis de son équilibre vital devient immédiatement signifiant : l’affect naît de cette dynamique vitale même.
                        </p>
                    </div>
                    <div class="orig-key-idea__portrait">
                        ${renderPortraitMedallion(AUTHORS.spinoza, {
                            size: 'sm',
                            customNote: 'Le conatus fonde la valeur vitale de toute variation corporelle (Éthique, III).'
                        })}
                    </div>
                </aside>
            </div>
        `;

        const rangeEl = /** @type {HTMLInputElement | null} */ (rootEl.querySelector('#origStoneRange'));
        const tabEls = Array.from(rootEl.querySelectorAll('[data-stone-idx]'));
        const panelEl = rootEl.querySelector('#orig-stone-panel');
        const svgWrap = rootEl.querySelector('#origStoneSvgWrap');
        const badgeEl = rootEl.querySelector('#origStoneBadge');
        const titleEl = rootEl.querySelector('#origStoneTitle');
        const subtitleEl = rootEl.querySelector('#origStoneSubtitle');
        const summaryEl = rootEl.querySelector('#origStoneSummary');
        const mechEl = rootEl.querySelector('#origStoneMech');
        const existEl = rootEl.querySelector('#origStoneExist');
        const gaugeAutoText = rootEl.querySelector('#origGaugeAutoText');
        const gaugeAutoBar = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origGaugeAutoBar'));
        const gaugeRegText = rootEl.querySelector('#origGaugeRegText');
        const gaugeRegBar = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origGaugeRegBar'));
        const gaugeSubjText = rootEl.querySelector('#origGaugeSubjText');
        const gaugeSubjBar = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origGaugeSubjBar'));
        const genealogyNodes = Array.from(rootEl.querySelectorAll('[data-genealogy-id]'));
        const genealogyCaptionEl = rootEl.querySelector('#origGenealogyCaption');

        /**
         * Met à jour le palier actif et synchronise onglets, curseur et frise.
         * @param {number} idx
         * @param {string | null} [forcedGenealogyId]
         */
        function setStage(idx, forcedGenealogyId) {
            const clamped = Math.max(0, Math.min(STONE_STAGES.length - 1, idx));
            activeStage = clamped;
            const stage = STONE_STAGES[clamped];

            if (rangeEl) {
                rangeEl.value = String(clamped);
                rangeEl.setAttribute('aria-valuetext', stage.title);
            }

            tabEls.forEach((btn, i) => {
                const isActive = i === clamped;
                btn.classList.toggle('is-active', isActive);
                btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });

            if (panelEl) {
                panelEl.setAttribute('aria-labelledby', `orig-stone-tab-${clamped}`);
            }
            if (svgWrap) svgWrap.innerHTML = renderStageSvg(clamped);
            if (badgeEl) {
                badgeEl.textContent = stage.badge;
                badgeEl.className = `orig-pill orig-pill--${stage.accent === 'bottom-up' ? 'terra' : stage.accent === 'top-down' ? 'indigo' : 'neutral'}`;
            }
            if (titleEl) titleEl.textContent = stage.title;
            if (subtitleEl) subtitleEl.textContent = stage.subtitle;
            if (summaryEl) summaryEl.textContent = stage.summary;
            if (mechEl) mechEl.textContent = stage.mechanism;
            if (existEl) existEl.textContent = stage.relationToExistence;

            if (gaugeAutoText) gaugeAutoText.textContent = stage.labels.autonomie;
            if (gaugeAutoBar) gaugeAutoBar.style.width = `${stage.metrics.autonomie}%`;
            if (gaugeRegText) gaugeRegText.textContent = stage.labels.regulation;
            if (gaugeRegBar) gaugeRegBar.style.width = `${stage.metrics.regulation}%`;
            if (gaugeSubjText) gaugeSubjText.textContent = stage.labels.subjectivite;
            if (gaugeSubjBar) gaugeSubjBar.style.width = `${stage.metrics.subjectivite}%`;

            // Synchronise un jalon généalogique correspondant
            const targetGen = forcedGenealogyId
                ? GENEALOGY_STEPS.find((g) => g.id === forcedGenealogyId)
                : GENEALOGY_STEPS.find((g) => g.stageIndex === clamped) || GENEALOGY_STEPS[0];

            if (targetGen) {
                activeGenealogyId = targetGen.id;
                genealogyNodes.forEach((node) => {
                    const isMatch = node.getAttribute('data-genealogy-id') === activeGenealogyId;
                    node.classList.toggle('is-active', isMatch);
                    node.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
                });
                if (genealogyCaptionEl) {
                    genealogyCaptionEl.textContent = targetGen.caption;
                }
            }
        }

        tabEls.forEach((btn, idx) => {
            btn.addEventListener('click', () => setStage(idx, null));
            btn.addEventListener('keydown', (e) => {
                const ke = /** @type {KeyboardEvent} */ (e);
                let next = activeStage;
                if (ke.key === 'ArrowRight') next = (idx + 1) % STONE_STAGES.length;
                else if (ke.key === 'ArrowLeft') next = (idx - 1 + STONE_STAGES.length) % STONE_STAGES.length;
                else if (ke.key === 'Home') next = 0;
                else if (ke.key === 'End') next = STONE_STAGES.length - 1;
                else return;
                ke.preventDefault();
                setStage(next, null);
                const nextTab = /** @type {HTMLElement | undefined} */ (tabEls[next]);
                if (nextTab) nextTab.focus();
            });
        });

        if (rangeEl) {
            rangeEl.addEventListener('input', () => {
                setStage(Number(rangeEl.value), null);
            });
        }

        genealogyNodes.forEach((node) => {
            node.addEventListener('click', () => {
                const id = node.getAttribute('data-genealogy-id');
                const stageIdx = Number(node.getAttribute('data-genealogy-stage') || '0');
                setStage(stageIdx, id);
            });
        });
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.StoneThoughtExperiment = { mount };
})(window);
