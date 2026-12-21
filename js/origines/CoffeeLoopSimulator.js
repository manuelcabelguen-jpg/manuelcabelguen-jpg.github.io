// @ts-check
/**
 * CoffeeLoopSimulator — Simulateur interactif « L'épreuve du café matinal »
 * Boucle en 4 étapes + arbitrage attentionnel interactif entre
 * inférence active (agir sur le monde) et inférence perceptive (réviser le modèle),
 * illustrée par un schéma SVG animé reliant flux descendant et flux ascendant.
 */
(function (global) {
    'use strict';

    /**
     * Génère le SVG animé de la boucle prédictive selon l'étape et la stratégie choisie.
     * @param {number} stepIdx
     * @param {'active' | 'perceptive'} strategy
     * @param {number} resolutionProgress
     * @returns {string}
     */
    function renderCoffeeLoopSvg(stepIdx, strategy, resolutionProgress) {
        const isStep1 = stepIdx === 0;
        const isStep2 = stepIdx === 1;
        const isStep3 = stepIdx === 2;
        const isStep4 = stepIdx === 3;

        const tensionOpacity = isStep1
            ? 0.15
            : isStep2
                ? 0.85
                : isStep3
                    ? 1
                    : Math.max(0.12, 1 - resolutionProgress / 115);

        const balanceGlow = isStep4 && resolutionProgress >= 65 ? 1 : 0.25;
        const activeTopDownStroke = isStep1 || (isStep4 && strategy === 'active') ? 3.4 : 2.1;
        const activeBottomUpStroke = isStep2 || isStep3 ? 3.6 : 2.1;

        const activeBranchOpacity = isStep4
            ? (strategy === 'active' ? 1 : 0.28)
            : (isStep3 ? 0.45 : 0.18);

        const percBranchOpacity = isStep4
            ? (strategy === 'perceptive' ? 1 : 0.28)
            : (isStep3 ? 0.45 : 0.18);

        const statusLines = isStep1
            ? ['Attente initiale :', '« café sucré »']
            : isStep2
                ? ['Choc sensoriel :', 'amertume vive']
                : isStep3
                    ? ['Écart maximal :', 'modèle invalidé']
                    : strategy === 'active'
                        ? (resolutionProgress >= 70 ? ['Tasse modifiée ·', 'retour à l’équilibre'] : ['Action motrice', 'en cours'])
                        : (resolutionProgress >= 70 ? ['Modèle révisé ·', 'retour à l’équilibre'] : ['Mise à jour', 'interne en cours']);

        return `
            <svg viewBox="0 0 460 320" class="orig-coffee-svg" role="img" aria-label="Schéma dynamique des flux prédictifs lors de l’épreuve du café matinal">
                <defs>
                    <marker id="coffeeArrowIndigo" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0 1 L10 5 L0 9 z" fill="#4338ca"/>
                    </marker>
                    <marker id="coffeeArrowTerra" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0 1 L10 5 L0 9 z" fill="#c2410c"/>
                    </marker>
                    <marker id="coffeeArrowEmerald" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                        <path d="M0 1 L10 5 L0 9 z" fill="#047857"/>
                    </marker>
                </defs>

                <!-- Nœud supérieur : Modèle anticipateur (top-down) -->
                <rect x="98" y="16" width="264" height="52" rx="12" fill="#eef2ff" stroke="#4338ca" stroke-width="${isStep1 || (isStep4 && strategy === 'perceptive') ? 2.6 : 1.8}"/>
                <text x="230" y="38" text-anchor="middle" class="orig-svg-title-indigo">Modèle anticipateur (Top-Down)</text>
                <text x="230" y="55" text-anchor="middle" class="orig-svg-sub">${
                    isStep4 && strategy === 'perceptive' && resolutionProgress >= 65
                        ? 'Attente révisée : « ce café est amer »'
                        : 'Attente initiale : « le café sera sucré »'
                }</text>

                <!-- Flux descendant central-gauche -->
                <path
                    d="M202 70 L202 121"
                    fill="none"
                    stroke="#4338ca"
                    stroke-width="${activeTopDownStroke}"
                    stroke-dasharray="6 4"
                    class="${isStep1 || isStep4 ? 'orig-svg-flow' : ''}"
                    marker-end="url(#coffeeArrowIndigo)"
                />
                <text x="190" y="100" text-anchor="end" class="orig-svg-label-indigo">Prédiction</text>

                <!-- Comparateur central (badge arrondi anti-troncature) -->
                <rect
                    x="162"
                    y="124"
                    width="136"
                    height="68"
                    rx="16"
                    fill="${isStep2 || isStep3 ? '#fff7ed' : '#ffffff'}"
                    stroke="${isStep2 || isStep3 ? '#c2410c' : '#047857'}"
                    stroke-width="2.4"
                />
                <rect
                    x="156"
                    y="118"
                    width="148"
                    height="80"
                    rx="20"
                    fill="none"
                    stroke="#c2410c"
                    stroke-width="1.6"
                    stroke-dasharray="4 4"
                    opacity="${tensionOpacity.toFixed(2)}"
                />
                <text x="230" y="143" text-anchor="middle" class="orig-svg-comp-kicker">${isStep4 && resolutionProgress >= 70 ? 'APAISEMENT' : 'COMPARAISON'}</text>
                <text x="230" y="159" text-anchor="middle" class="orig-svg-comp-main">${escapeSvgText(statusLines[0])}</text>
                <text x="230" y="174" text-anchor="middle" class="orig-svg-comp-main">${escapeSvgText(statusLines[1])}</text>

                <!-- Flux ascendant central-droit -->
                <path
                    d="M258 246 L258 196"
                    fill="none"
                    stroke="#c2410c"
                    stroke-width="${activeBottomUpStroke}"
                    class="${isStep2 || isStep3 ? 'orig-svg-flow' : ''}"
                    marker-end="url(#coffeeArrowTerra)"
                />
                <text x="270" y="226" text-anchor="start" class="orig-svg-label-terra">Signal gustatif</text>

                <!-- Nœud inférieur : Monde & corps (bottom-up) -->
                <rect x="98" y="250" width="264" height="52" rx="12" fill="#fff7ed" stroke="#c2410c" stroke-width="${isStep2 || (isStep4 && strategy === 'active') ? 2.6 : 1.8}"/>
                <text x="230" y="272" text-anchor="middle" class="orig-svg-title-terra">Tasse de café &amp; Palais (Bottom-Up)</text>
                <text x="230" y="289" text-anchor="middle" class="orig-svg-sub">${
                    isStep4 && strategy === 'active' && resolutionProgress >= 65
                        ? 'Action accomplie : sucre ajouté ou tasse reposée'
                        : isStep1
                            ? 'En attente de la première gorgée'
                            : 'Donnée sensorielle brute : amertume forte'
                }</text>

                <!-- Voie gauche : Agir sur le monde (Inférence active) -->
                <path
                    d="M160 158 Q 52 162 96 276"
                    fill="none"
                    stroke="#4338ca"
                    stroke-width="${isStep4 && strategy === 'active' ? 3 : 2}"
                    stroke-dasharray="5 4"
                    opacity="${activeBranchOpacity.toFixed(2)}"
                    class="${isStep4 && strategy === 'active' ? 'orig-svg-flow' : ''}"
                    marker-end="url(#coffeeArrowIndigo)"
                />
                <g opacity="${Math.max(0.45, activeBranchOpacity).toFixed(2)}">
                    <rect x="10" y="136" width="128" height="42" rx="8" fill="#ffffff" stroke="#c7d2fe" stroke-width="1.4"/>
                    <text x="74" y="153" text-anchor="middle" class="orig-svg-branch-title-indigo">Agir sur le monde</text>
                    <text x="74" y="168" text-anchor="middle" class="orig-svg-branch-sub">Inférence active</text>
                </g>

                <!-- Voie droite : Réviser le modèle interne (Inférence perceptive) -->
                <path
                    d="M300 158 Q 408 162 364 44"
                    fill="none"
                    stroke="#047857"
                    stroke-width="${isStep4 && strategy === 'perceptive' ? 3 : 2}"
                    stroke-dasharray="5 4"
                    opacity="${percBranchOpacity.toFixed(2)}"
                    class="${isStep4 && strategy === 'perceptive' ? 'orig-svg-flow' : ''}"
                    marker-end="url(#coffeeArrowEmerald)"
                />
                <g opacity="${Math.max(0.45, percBranchOpacity).toFixed(2)}">
                    <rect x="322" y="136" width="128" height="42" rx="8" fill="#ffffff" stroke="#a7f3d0" stroke-width="1.4"/>
                    <text x="386" y="153" text-anchor="middle" class="orig-svg-branch-title-emerald">Réviser le modèle</text>
                    <text x="386" y="168" text-anchor="middle" class="orig-svg-branch-sub">Inférence perceptive</text>
                </g>

                <!-- Halo équilibre -->
                <rect x="158" y="120" width="144" height="76" rx="18" fill="none" stroke="#047857" stroke-width="2" opacity="${balanceGlow.toFixed(2)}"/>
            </svg>
        `;
    }

    /**
     * Échappe du texte pour inclusion sûre dans SVG.
     * @param {string} txt
     * @returns {string}
     */
    function escapeSvgText(txt) {
        return String(txt)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;');
    }

    /**
     * Monte le simulateur « L'épreuve du café matinal ».
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { COFFEE_STEPS, COFFEE_STRATEGIES } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        let currentStep = 0;
        /** @type {'active' | 'perceptive'} */
        let selectedStrategy = 'active';
        let resolutionProgress = 85;

        rootEl.innerHTML = `
            <div class="orig-coffee-shell" aria-labelledby="orig-coffee-heading">
                <div class="orig-coffee-header">
                    <div>
                        <span class="orig-kicker orig-kicker--terra">Simulateur interactif · Boucle prédictive</span>
                        <h4 id="orig-coffee-heading" class="orig-card-heading">L’épreuve du café matinal : suivre la boucle jusqu’au retour à l’équilibre</h4>
                    </div>
                    <button type="button" id="origCoffeeResetBtn" class="orig-btn-ghost">Recommencer</button>
                </div>

                <!-- Stepper 4 étapes -->
                <div class="orig-coffee-stepper" role="tablist" aria-label="Étapes de l’épreuve du café matinal">
                    ${COFFEE_STEPS.map((st, idx) => `
                        <button
                            type="button"
                            role="tab"
                            data-coffee-step="${idx}"
                            aria-selected="${idx === 0 ? 'true' : 'false'}"
                            class="orig-coffee-step-btn ${idx === 0 ? 'is-active' : ''}"
                        >
                            <span class="orig-coffee-step-btn__num">${idx + 1}</span>
                            <span class="orig-coffee-step-btn__label">${escapeHtml(st.title)}</span>
                        </button>
                    `).join('')}
                </div>

                <div class="orig-coffee-layout">
                    <!-- Colonne gauche : schéma SVG animé & état énergétique -->
                    <div class="orig-coffee-diagram-pane">
                        <div id="origCoffeeSvgMount" class="orig-coffee-svg-mount">
                            ${renderCoffeeLoopSvg(0, selectedStrategy, resolutionProgress)}
                        </div>
                        <div class="orig-coffee-meters" aria-live="polite">
                            <div class="orig-meter">
                                <div class="orig-meter__head">
                                    <span>Tension d’écart de prédiction</span>
                                    <strong id="origCoffeeTensionPct">${COFFEE_STEPS[0].tension} %</strong>
                                </div>
                                <div class="orig-meter__track">
                                    <div id="origCoffeeTensionBar" class="orig-meter__fill orig-meter__fill--terra" style="width:${COFFEE_STEPS[0].tension}%"></div>
                                </div>
                            </div>
                            <div class="orig-meter">
                                <div class="orig-meter__head">
                                    <span>Budget adaptatif mobilisé (ressources finies)</span>
                                    <strong id="origCoffeeBudgetPct">${COFFEE_STEPS[0].budgetSpent} %</strong>
                                </div>
                                <div class="orig-meter__track">
                                    <div id="origCoffeeBudgetBar" class="orig-meter__fill orig-meter__fill--indigo" style="width:${COFFEE_STEPS[0].budgetSpent}%"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Colonne droite : narration de l'étape et arbitrage interactif -->
                    <div class="orig-coffee-story-pane" aria-live="polite">
                        <div class="orig-coffee-meta">
                            <span id="origCoffeeStepBadge" class="orig-pill orig-pill--indigo">${escapeHtml(COFFEE_STEPS[0].stepLabel)}</span>
                            <span id="origCoffeeFlowTag" class="orig-pill orig-pill--neutral">${escapeHtml(COFFEE_STEPS[0].flowTag)}</span>
                        </div>
                        <h5 id="origCoffeeTitle" class="orig-coffee-title">${escapeHtml(COFFEE_STEPS[0].title)}</h5>
                        <p id="origCoffeeHeadline" class="orig-coffee-headline">${escapeHtml(COFFEE_STEPS[0].headline)}</p>
                        <p id="origCoffeeNarrative" class="orig-coffee-narrative">${escapeHtml(COFFEE_STEPS[0].narrative)}</p>

                        <!-- Contrôle interactif d'arbitrage attentionnel (mis en avant à l'étape 4, accessible à tout moment via bouton) -->
                        <div id="origCoffeeArbitrageBox" class="orig-arbitrage-box" hidden>
                            <div class="orig-arbitrage-box__head">
                                <span class="orig-kicker orig-kicker--emerald">Arbitrage attentionnel · Budget adaptatif fini</span>
                                <p class="orig-arbitrage-box__prompt">Testez les deux voies de résolution pour ramener l’écart vers l’équilibre :</p>
                            </div>
                            <div class="orig-strategy-grid" role="group" aria-label="Voies de résolution de l’écart">
                                <button type="button" data-coffee-strategy="active" aria-pressed="true" class="orig-strategy-btn is-selected">
                                    <span class="orig-strategy-btn__title">${escapeHtml(COFFEE_STRATEGIES.active.label)}</span>
                                    <span class="orig-strategy-btn__sub">${escapeHtml(COFFEE_STRATEGIES.active.sublabel)}</span>
                                    <span class="orig-strategy-btn__ex">${escapeHtml(COFFEE_STRATEGIES.active.actionExample)}</span>
                                </button>
                                <button type="button" data-coffee-strategy="perceptive" aria-pressed="false" class="orig-strategy-btn">
                                    <span class="orig-strategy-btn__title">${escapeHtml(COFFEE_STRATEGIES.perceptive.label)}</span>
                                    <span class="orig-strategy-btn__sub">${escapeHtml(COFFEE_STRATEGIES.perceptive.sublabel)}</span>
                                    <span class="orig-strategy-btn__ex">${escapeHtml(COFFEE_STRATEGIES.perceptive.actionExample)}</span>
                                </button>
                            </div>

                            <div class="orig-resolution-slider">
                                <div class="orig-resolution-slider__head">
                                    <label for="origCoffeeResolutionRange">Degré d’engagement dans cette voie</label>
                                    <strong id="origCoffeeResolutionPct">85 %</strong>
                                </div>
                                <input id="origCoffeeResolutionRange" type="range" min="0" max="100" step="5" value="85" class="orig-range">
                            </div>

                            <div id="origCoffeeStrategyOutcome" class="orig-strategy-outcome"></div>
                        </div>

                        <div class="orig-coffee-nav">
                            <button type="button" id="origCoffeePrevBtn" class="orig-btn-secondary" disabled>&larr; Étape précédente</button>
                            <button type="button" id="origCoffeeNextBtn" class="orig-btn-primary">Étape suivante &rarr;</button>
                        </div>
                    </div>
                </div>
            </div>
        `;

        const stepBtns = Array.from(rootEl.querySelectorAll('[data-coffee-step]'));
        const strategyBtns = Array.from(rootEl.querySelectorAll('[data-coffee-strategy]'));
        const svgMount = rootEl.querySelector('#origCoffeeSvgMount');
        const tensionPctEl = rootEl.querySelector('#origCoffeeTensionPct');
        const tensionBarEl = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origCoffeeTensionBar'));
        const budgetPctEl = rootEl.querySelector('#origCoffeeBudgetPct');
        const budgetBarEl = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origCoffeeBudgetBar'));
        const stepBadgeEl = rootEl.querySelector('#origCoffeeStepBadge');
        const flowTagEl = rootEl.querySelector('#origCoffeeFlowTag');
        const titleEl = rootEl.querySelector('#origCoffeeTitle');
        const headlineEl = rootEl.querySelector('#origCoffeeHeadline');
        const narrativeEl = rootEl.querySelector('#origCoffeeNarrative');
        const arbitrageBoxEl = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origCoffeeArbitrageBox'));
        const resolutionRangeEl = /** @type {HTMLInputElement | null} */ (rootEl.querySelector('#origCoffeeResolutionRange'));
        const resolutionPctEl = rootEl.querySelector('#origCoffeeResolutionPct');
        const strategyOutcomeEl = rootEl.querySelector('#origCoffeeStrategyOutcome');
        const prevBtn = /** @type {HTMLButtonElement | null} */ (rootEl.querySelector('#origCoffeePrevBtn'));
        const nextBtn = /** @type {HTMLButtonElement | null} */ (rootEl.querySelector('#origCoffeeNextBtn'));
        const resetBtn = rootEl.querySelector('#origCoffeeResetBtn');

        function computeTensionAndBudget() {
            const st = COFFEE_STEPS[currentStep];
            if (currentStep < 3) {
                return { tension: st.tension, budget: st.budgetSpent };
            }
            const strat = COFFEE_STRATEGIES[selectedStrategy];
            const ratio = resolutionProgress / 100;
            const tension = Math.round(92 - ratio * (92 - strat.residualTension));
            const budget = Math.min(100, Math.round(40 + ratio * strat.effortCost));
            return { tension, budget };
        }

        function updateView() {
            const st = COFFEE_STEPS[currentStep];
            const { tension, budget } = computeTensionAndBudget();

            stepBtns.forEach((b, i) => {
                const active = i === currentStep;
                const done = i < currentStep;
                b.classList.toggle('is-active', active);
                b.classList.toggle('is-done', done);
                b.setAttribute('aria-selected', active ? 'true' : 'false');
            });

            if (svgMount) {
                svgMount.innerHTML = renderCoffeeLoopSvg(currentStep, selectedStrategy, resolutionProgress);
            }
            if (tensionPctEl) tensionPctEl.textContent = `${tension} %`;
            if (tensionBarEl) tensionBarEl.style.width = `${tension}%`;
            if (budgetPctEl) budgetPctEl.textContent = `${budget} %`;
            if (budgetBarEl) budgetBarEl.style.width = `${budget}%`;

            if (stepBadgeEl) stepBadgeEl.textContent = st.stepLabel;
            if (flowTagEl) {
                flowTagEl.textContent = st.flowTag;
                const pillTone = st.flowAccent === 'bottom-up' ? 'terra' : st.flowAccent === 'top-down' ? 'indigo' : 'emerald';
                flowTagEl.className = `orig-pill orig-pill--${pillTone}`;
            }
            if (titleEl) titleEl.textContent = st.title;
            if (headlineEl) headlineEl.textContent = st.headline;
            if (narrativeEl) narrativeEl.textContent = st.narrative;

            if (arbitrageBoxEl) {
                arbitrageBoxEl.hidden = currentStep !== 3;
            }

            if (currentStep === 3) {
                const strat = COFFEE_STRATEGIES[selectedStrategy];
                strategyBtns.forEach((btn) => {
                    const isSel = btn.getAttribute('data-coffee-strategy') === selectedStrategy;
                    btn.classList.toggle('is-selected', isSel);
                    btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
                });
                if (resolutionPctEl) resolutionPctEl.textContent = `${resolutionProgress} %`;
                if (strategyOutcomeEl) {
                    const verdict = resolutionProgress >= 60
                        ? strat.verdict
                        : 'Augmentez l’engagement dans cette voie pour observer l’écart se résorber sur le schéma.';
                    strategyOutcomeEl.innerHTML = `
                        <p class="orig-strategy-outcome__exp">${escapeHtml(strat.explanation)}</p>
                        <p class="orig-strategy-outcome__verdict"><strong>Résultat :</strong> ${escapeHtml(verdict)}</p>
                    `;
                }
            }

            if (prevBtn) prevBtn.disabled = currentStep === 0;
            if (nextBtn) {
                if (currentStep === COFFEE_STEPS.length - 1) {
                    nextBtn.textContent = selectedStrategy === 'active'
                        ? 'Tester la révision du modèle →'
                        : 'Tester l’action sur le monde →';
                } else {
                    nextBtn.textContent = 'Étape suivante →';
                }
            }
        }

        stepBtns.forEach((btn, idx) => {
            btn.addEventListener('click', () => {
                currentStep = idx;
                updateView();
            });
        });

        strategyBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const strat = btn.getAttribute('data-coffee-strategy');
                if (strat === 'active' || strat === 'perceptive') {
                    selectedStrategy = strat;
                    resolutionProgress = 85;
                    if (resolutionRangeEl) resolutionRangeEl.value = '85';
                    updateView();
                }
            });
        });

        if (resolutionRangeEl) {
            resolutionRangeEl.addEventListener('input', () => {
                resolutionProgress = Number(resolutionRangeEl.value);
                updateView();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentStep > 0) {
                    currentStep -= 1;
                    updateView();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentStep < COFFEE_STEPS.length - 1) {
                    currentStep += 1;
                } else {
                    selectedStrategy = selectedStrategy === 'active' ? 'perceptive' : 'active';
                    resolutionProgress = 85;
                    if (resolutionRangeEl) resolutionRangeEl.value = '85';
                }
                updateView();
            });
        }

        if (resetBtn) {
            resetBtn.addEventListener('click', () => {
                currentStep = 0;
                selectedStrategy = 'active';
                resolutionProgress = 85;
                if (resolutionRangeEl) resolutionRangeEl.value = '85';
                updateView();
            });
        }

        updateView();
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.CoffeeLoopSimulator = { mount };
})(window);
