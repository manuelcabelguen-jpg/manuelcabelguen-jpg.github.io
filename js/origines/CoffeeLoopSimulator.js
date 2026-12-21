// @ts-check
/**
 * CoffeeLoopSimulator — Exposé illustré et calme « L'épreuve du café matinal »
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
        const { COFFEE_STEPS, COFFEE_STRATEGIES, VISUALS } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;
        const cafeVisual = VISUALS && VISUALS.cafe ? VISUALS.cafe : {
            src: 'assets/images/origines/epreuve-cafe-matinal.webp',
            width: 1200,
            height: 900,
            alt: 'Illustration éditoriale sur fond blanc d’une tasse de café et de deux arcs de résolution',
            caption: 'Le choc d’une amertume inattendue contre l’attente d’un café sucré ouvre deux voies de résolution.'
        };

        rootEl.innerHTML = `
            <div class="orig-coffee-editorial" aria-labelledby="orig-coffee-heading">
                <div>
                    <span class="orig-kicker orig-kicker--terra">Fil du quotidien · L’épreuve du café matinal</span>
                    <h4 id="orig-coffee-heading" class="orig-card-heading">Suivre la boucle prédictive jusqu’au retour à l’équilibre</h4>
                </div>

                <div class="orig-coffee-editorial__top">
                    <figure class="editorial-plate">
                        <div class="editorial-plate__frame">
                            <img
                                src="${escapeHtml(cafeVisual.src)}"
                                width="${Number(cafeVisual.width) || 1200}"
                                height="${Number(cafeVisual.height) || 900}"
                                alt="${escapeHtml(cafeVisual.alt)}"
                                class="editorial-plate__img"
                                loading="lazy"
                                decoding="async"
                            >
                        </div>
                        <figcaption class="editorial-plate__caption">
                            <span class="editorial-plate__tag">Expérience du matin</span>
                            <span>${escapeHtml(cafeVisual.caption)}</span>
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
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.CoffeeLoopSimulator = { mount };
})(window);
