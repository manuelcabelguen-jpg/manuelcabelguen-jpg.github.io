// @ts-check
/**
 * CoffeeLoopSimulator : Exposé illustré et calme « L'épreuve du café matinal »
 * Relie l'illustration sur fond blanc aux quatre temps de la boucle prédictive
 * et aux deux voies complémentaires de résolution (inférence active vs perceptive).
 */
(function (global) {
    'use strict';

    /**
     * Monte l'épreuve du café matinal dans son conteneur éditorial.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { COFFEE_STEPS, COFFEE_STRATEGIES } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <div class="orig-coffee-editorial" aria-labelledby="orig-coffee-heading">
                <div>
                    <span class="orig-kicker orig-kicker--terra">Fil du quotidien · L’épreuve du café matinal</span>
                    <h4 id="orig-coffee-heading" class="orig-card-heading">Suivre la boucle prédictive jusqu’au retour à l’équilibre</h4>
                </div>

                <div class="orig-coffee-editorial__top">
                    <figure class="editorial-figure editorial-figure--schema">
                        <div class="editorial-figure__body">
                            <div class="editorial-svg-stage">
                                <svg class="editorial-svg" viewBox="0 0 640 270" role="img" aria-label="Diagramme séquentiel en quatre blocs de l'épreuve du café matinal : attente sucrée, signal amer, collision et bifurcation entre inférence active et inférence perceptive" data-i18n-svg="true" xmlns="http://www.w3.org/2000/svg">
                                    <defs>
                                        <marker id="coffeeArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#475569"/>
                                        </marker>
                                        <marker id="coffeeArrAct" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#2b3a67"/>
                                        </marker>
                                        <marker id="coffeeArrPer" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#1f6f54"/>
                                        </marker>
                                    </defs>

                                    <!-- Bloc 1 : Attente sucrée -->
                                    <rect x="16" y="24" width="166" height="86" rx="10" fill="#eef1f7" stroke="#2b3a67" stroke-width="1.5"/>
                                    <text x="28" y="45" font-size="10" font-weight="700" fill="#2b3a67">01 · PRÉDICTION</text>
                                    <text x="28" y="67" font-size="14" font-weight="700" fill="#151b26" class="svg-serif">Attente sucrée</text>
                                    <text x="28" y="86" font-size="10.5" fill="#475569">Modèle interne projeté</text>
                                    <text x="28" y="100" font-size="10.5" fill="#475569">avant la première gorgée</text>

                                    <!-- Flèche 1 -> 3 -->
                                    <path d="M182,67 L226,67" stroke="#475569" stroke-width="1.6" fill="none" marker-end="url(#coffeeArr)"/>

                                    <!-- Bloc 2 : Signal amer -->
                                    <rect x="16" y="146" width="166" height="86" rx="10" fill="#faf3ec" stroke="#8c4a27" stroke-width="1.5"/>
                                    <text x="28" y="167" font-size="10" font-weight="700" fill="#8c4a27">02 · SENSATION</text>
                                    <text x="28" y="189" font-size="14" font-weight="700" fill="#151b26" class="svg-serif">Signal amer</text>
                                    <text x="28" y="208" font-size="10.5" fill="#475569">Afférence gustative brute</text>
                                    <text x="28" y="222" font-size="10.5" fill="#475569">reçue par les papilles</text>

                                    <!-- Flèche 2 -> 3 -->
                                    <path d="M182,189 L226,189" stroke="#475569" stroke-width="1.6" fill="none" marker-end="url(#coffeeArr)"/>

                                    <!-- Bloc 3 : Collision / Écart -->
                                    <rect x="230" y="54" width="152" height="148" rx="12" fill="#fffbeb" stroke="#b45309" stroke-width="1.8"/>
                                    <circle cx="306" cy="96" r="18" fill="#fef3c7" stroke="#b45309" stroke-width="1.4"/>
                                    <text x="306" y="102" font-size="16" font-weight="800" fill="#92400e" text-anchor="middle" class="svg-mono">Δ</text>
                                    <text x="306" y="132" font-size="10" font-weight="700" fill="#b45309" text-anchor="middle">03 · COLLISION</text>
                                    <text x="306" y="152" font-size="14" font-weight="700" fill="#151b26" text-anchor="middle" class="svg-serif">Écart de prédiction</text>
                                    <text x="306" y="172" font-size="10.2" fill="#475569" text-anchor="middle">Signal de surprise</text>
                                    <text x="306" y="187" font-size="10.2" fill="#475569" text-anchor="middle">Seuil de saillance franchi</text>

                                    <!-- Flèches bifurcation 3 -> 4a / 4b -->
                                    <path d="M382,102 L428,68" stroke="#2b3a67" stroke-width="1.8" fill="none" marker-end="url(#coffeeArrAct)"/>
                                    <path d="M382,156 L428,190" stroke="#1f6f54" stroke-width="1.8" fill="none" marker-end="url(#coffeeArrPer)"/>

                                    <!-- Bloc 4a : Inférence active -->
                                    <rect x="432" y="24" width="192" height="90" rx="10" fill="#eef1f7" stroke="#2b3a67" stroke-width="1.6"/>
                                    <text x="444" y="44" font-size="9.8" font-weight="700" fill="#2b3a67">04A · INFÉRENCE ACTIVE</text>
                                    <text x="444" y="65" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Ajouter du sucre</text>
                                    <text x="444" y="83" font-size="10.2" fill="#475569">Modifier le monde extérieur</text>
                                    <text x="444" y="98" font-size="10.2" fill="#2b3a67" font-weight="600">Voie du contrôle primaire</text>

                                    <!-- Bloc 4b : Inférence perceptive -->
                                    <rect x="432" y="144" width="192" height="90" rx="10" fill="#eef6f2" stroke="#1f6f54" stroke-width="1.6"/>
                                    <text x="444" y="164" font-size="9.8" font-weight="700" fill="#1f6f54">04B · INFÉRENCE PERCEPTIVE</text>
                                    <text x="444" y="185" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Réviser son attente</text>
                                    <text x="444" y="203" font-size="10.2" fill="#475569">Apprécier ou intégrer l’amertume</text>
                                    <text x="444" y="218" font-size="10.2" fill="#1f6f54" font-weight="600">Voie du contrôle secondaire</text>

                                    <!-- Retour à l'équilibre -->
                                    <text x="320" y="254" font-size="10" fill="#64748b" text-anchor="middle" class="svg-mono">Résorption de l’écart → retour vers l’équilibre homéostatique</text>
                                </svg>
                            </div>
                        </div>
                        <figcaption class="editorial-figure__caption">
                            <span class="editorial-figure__title">Boucle prédictive élémentaire : l’écart gustatif du café amer</span>
                            <span class="editorial-figure__epistemic">Visualise en 4 opérations discrètes comment un même écart ordinaire se résout par l’action sur le monde ou par la révision de l’attente interne.</span>
                            <span class="editorial-figure__credit"><a href="#palier-8-cartograffect">Poursuivre vers la synthèse géométrique (Palier 8) &rarr;</a></span>
                        </figcaption>
                    </figure>

                    <ol class="orig-coffee-steps-list" aria-label="Les quatre temps de l’épreuve du café matinal">
                        ${COFFEE_STEPS.map((st, idx) => `
                            <li class="orig-coffee-step-item">
                                <div class="orig-coffee-step-item__head">
                                    <h5 class="orig-coffee-step-item__title">${idx + 1}. ${escapeHtml(st.title)}</h5>
                                    <span class="orig-coffee-step-item__flow">${escapeHtml(st.flowTag)}</span>
                                </div>
                                <p class="orig-coffee-step-item__quote">${escapeHtml(st.headline)}</p>
                                <p class="orig-coffee-step-item__text">${escapeHtml(st.narrative)}</p>
                            </li>
                        `).join('')}
                    </ol>
                </div>

                <div class="orig-coffee-ways-grid" aria-label="Les deux voies de résolution de l’écart">
                    <article class="orig-coffee-way-card orig-coffee-way-card--active">
                        <span class="orig-coffee-way-card__kicker">${escapeHtml(COFFEE_STRATEGIES.active.sublabel)}</span>
                        <h5 class="orig-coffee-way-card__title">Voie 1 · ${escapeHtml(COFFEE_STRATEGIES.active.label)}</h5>
                        <p><strong>Exemple concret :</strong> ${escapeHtml(COFFEE_STRATEGIES.active.actionExample)}.</p>
                        <p>${escapeHtml(COFFEE_STRATEGIES.active.explanation)}</p>
                        <p><strong>Résultat :</strong> ${escapeHtml(COFFEE_STRATEGIES.active.verdict)}</p>
                    </article>

                    <article class="orig-coffee-way-card orig-coffee-way-card--perceptive">
                        <span class="orig-coffee-way-card__kicker">${escapeHtml(COFFEE_STRATEGIES.perceptive.sublabel)}</span>
                        <h5 class="orig-coffee-way-card__title">Voie 2 · ${escapeHtml(COFFEE_STRATEGIES.perceptive.label)}</h5>
                        <p><strong>Exemple concret :</strong> ${escapeHtml(COFFEE_STRATEGIES.perceptive.actionExample)}.</p>
                        <p>${escapeHtml(COFFEE_STRATEGIES.perceptive.explanation)}</p>
                        <p><strong>Résultat :</strong> ${escapeHtml(COFFEE_STRATEGIES.perceptive.verdict)}</p>
                    </article>
                </div>
            </div>
        `;

        if (document.documentElement.getAttribute('data-lang') === 'en' && global.CartograffectI18n && typeof global.CartograffectI18n.applyLanguage === 'function') {
            global.CartograffectI18n.applyLanguage('en');
        }
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.CoffeeLoopSimulator = { mount };
})(window);
