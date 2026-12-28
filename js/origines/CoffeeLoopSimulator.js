// @ts-check
/**
 * CoffeeLoopSimulator : Exposé autonome et illustré « L'épreuve du café amer »
 * Présente la boucle en trois temps débouchant directement sur les deux voies
 * de résolution (inférence active vs inférence perceptive).
 */
(function (global) {
    'use strict';

    /**
     * Monte l'épreuve du café amer dans son conteneur éditorial.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { COFFEE_STEPS, COFFEE_STRATEGIES } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <div class="orig-coffee-editorial" aria-labelledby="orig-coffee-heading">
                <div class="space-y-1.5">
                    <span class="orig-kicker orig-kicker--terra">Exemple concret &middot; L’épreuve du café amer</span>
                    <h4 id="orig-coffee-heading" class="orig-card-heading">De l’attente à la résolution : suivre une boucle prédictive</h4>
                    <p class="palier-card__text">
                        Vous portez une tasse fumante à vos lèvres en attendant la douceur sucrée du matin, mais le café n’a pas été sucré et se révèle amer. Cet écart banal suffit à observer la mécanique prédictive en trois temps, suivis de deux voies de résolution.
                    </p>
                </div>

                <div class="orig-coffee-editorial__top">
                    <figure class="editorial-figure editorial-figure--schema">
                        <div class="editorial-figure__body">
                            <div class="editorial-svg-stage">
                                <svg class="editorial-svg" viewBox="0 0 680 245" role="img" aria-label="Boucle prédictive du café amer : attente sucrée, amertume reçue, invalidation du modèle puis choix entre Voie 1 (inférence active) et Voie 2 (inférence perceptive)" data-i18n-svg="true" xmlns="http://www.w3.org/2000/svg">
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

                                    <!-- 01 · Attente -->
                                    <rect x="18" y="24" width="160" height="84" rx="10" fill="#eef1f7" stroke="#2b3a67" stroke-width="1.5"/>
                                    <circle cx="52" cy="66" r="16" fill="#ffffff" stroke="#2b3a67" stroke-width="1.3"/>
                                    <path d="M44 66 L60 66 M54 60 L60 66 L54 72" fill="none" stroke="#2b3a67" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                                    <text x="80" y="56" font-size="9.5" font-weight="700" fill="#2b3a67" class="svg-mono">01 · ATTENTE</text>
                                    <text x="80" y="76" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Café sucré</text>

                                    <path d="M178,66 L236,88" stroke="#475569" stroke-width="1.6" fill="none" marker-end="url(#coffeeArr)"/>

                                    <!-- 02 · Amertume -->
                                    <rect x="18" y="132" width="160" height="84" rx="10" fill="#faf3ec" stroke="#8c4a27" stroke-width="1.5"/>
                                    <circle cx="52" cy="174" r="16" fill="#ffffff" stroke="#8c4a27" stroke-width="1.3"/>
                                    <path d="M44 178 C46 168 58 168 60 178" fill="none" stroke="#8c4a27" stroke-width="1.6" stroke-linecap="round"/>
                                    <circle cx="52" cy="166" r="2.2" fill="#8c4a27"/>
                                    <text x="80" y="164" font-size="9.5" font-weight="700" fill="#8c4a27" class="svg-mono">02 · SIGNAL</text>
                                    <text x="80" y="184" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Amertume</text>

                                    <path d="M178,174 L236,152" stroke="#475569" stroke-width="1.6" fill="none" marker-end="url(#coffeeArr)"/>

                                    <!-- 03 · Écart Δ -->
                                    <rect x="242" y="54" width="156" height="132" rx="12" fill="#faf3ec" stroke="#8c4a27" stroke-width="1.8"/>
                                    <circle cx="320" cy="96" r="21" fill="#ffffff" stroke="#8c4a27" stroke-width="1.6"/>
                                    <text x="320" y="103" font-size="18" font-weight="800" fill="#8c4a27" text-anchor="middle" class="svg-mono">Δ</text>
                                    <text x="320" y="139" font-size="9.5" font-weight="700" fill="#8c4a27" text-anchor="middle" class="svg-mono">03 · COLLISION</text>
                                    <text x="320" y="160" font-size="14" font-weight="700" fill="#151b26" text-anchor="middle" class="svg-serif">Écart ressenti</text>

                                    <!-- Bifurcation -->
                                    <path d="M398,96 L460,68" stroke="#2b3a67" stroke-width="1.9" fill="none" marker-end="url(#coffeeArrAct)"/>
                                    <path d="M398,144 L460,172" stroke="#1f6f54" stroke-width="1.9" fill="none" marker-end="url(#coffeeArrPer)"/>

                                    <!-- Voie 1 · Agir (indigo) -->
                                    <rect x="466" y="24" width="196" height="84" rx="10" fill="#eef1f7" stroke="#2b3a67" stroke-width="1.7"/>
                                    <rect x="484" y="54" width="22" height="22" rx="4" fill="#ffffff" stroke="#2b3a67" stroke-width="1.5"/>
                                    <rect x="492" y="48" width="16" height="16" rx="3" fill="#2b3a67" fill-opacity="0.16" stroke="#2b3a67" stroke-width="1.3"/>
                                    <text x="522" y="54" font-size="9.2" font-weight="700" fill="#2b3a67" class="svg-mono">VOIE 1 · ACTION</text>
                                    <text x="522" y="74" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Ajouter du sucre</text>
                                    <text x="522" y="92" font-size="9.5" fill="#2b3a67" font-weight="600">Inférence active</text>

                                    <!-- Voie 2 · Réviser (émeraude) -->
                                    <rect x="466" y="132" width="196" height="84" rx="10" fill="#eef6f2" stroke="#1f6f54" stroke-width="1.7"/>
                                    <circle cx="497" cy="174" r="14" fill="#ffffff" stroke="#1f6f54" stroke-width="1.4"/>
                                    <path d="M491 171 A7 7 0 0 1 504 173 M503 177 A7 7 0 0 1 490 175" fill="none" stroke="#1f6f54" stroke-width="1.5" stroke-linecap="round"/>
                                    <text x="522" y="162" font-size="9.2" font-weight="700" fill="#1f6f54" class="svg-mono">VOIE 2 · RÉVISION</text>
                                    <text x="522" y="182" font-size="13.5" font-weight="700" fill="#151b26" class="svg-serif">Ajuster l’attente</text>
                                    <text x="522" y="200" font-size="9.5" fill="#1f6f54" font-weight="600">Inférence perceptive</text>

                                    <text x="340" y="234" font-size="9.5" fill="#64748b" text-anchor="middle" class="svg-mono">Δ → 0 · Retour à l’équilibre</text>
                                </svg>
                            </div>
                        </div>
                        <figcaption class="editorial-figure__caption">
                            <span class="editorial-figure__title">Boucle prédictive élémentaire : l’écart gustatif du café amer</span>
                            <span class="editorial-figure__epistemic">Visualise en trois temps suivis de deux voies comment un écart ordinaire se résout en agissant sur le monde (indigo) ou en révisant ses attentes (émeraude).</span>
                            <span class="editorial-figure__credit"><a href="#palier-8-cartograffect">Poursuivre vers l’ouverture intégrative (Chapitre 9) &rarr;</a></span>
                        </figcaption>
                    </figure>

                    <ol class="orig-coffee-steps-list" aria-label="Les trois temps de l’épreuve du café amer">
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
