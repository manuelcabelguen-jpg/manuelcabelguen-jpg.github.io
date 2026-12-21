// @ts-check
/**
 * OriginsSection — Orchestrateur modulaire des composants pédagogiques
 * répartis sur le parcours éditorial de index.html :
 * - Palier 2 (#origDialogueFoundationsMount) : Spinoza & Descartes (vue en miroir, Kambouchner, Admiration)
 * - Palier 3 (#origStoneMount) : De la pierre au sujet + frise généalogique + conatus
 * - Palier 7 (#origComparatorMount, #origCoffeeMount, #origPredictiveBridgeMount) :
 *   Comparateur des 2 flux, épreuve du café matinal, pont à 3 niveaux et passions bayésiennes
 * - Pied de parcours (#origReferencesMount) : Accordéon des 16 références & galerie des penseurs
 */
(function (global) {
    'use strict';

    /**
     * Monte le comparateur visuel des deux flux sur 5 dimensions (sans barre de filtre).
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

                <!-- Vue cartes empilées sur mobile -->
                <div class="orig-comp-mobile">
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
                        <h3 class="orig-accordion__title">Références bibliographiques du parcours &amp; Galerie des penseurs (${REFERENCES.length} sources clés)</h3>
                    </div>
                    <span class="orig-accordion__chevron" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
                    </span>
                </summary>
                <div class="orig-accordion__content">
                    <div class="orig-gallery-wrap">
                        <h4 class="orig-gallery-title">Galerie des cinq penseurs et chercheurs illustrés</h4>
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
     * Monte chaque sous-composant dans son point d'ancrage dédié au sein des 8 paliers.
     */
    function initOriginsSection() {
        const comps = global.OriginesComponents;
        if (!comps || !comps.DATA) return;

        const dialogueFoundationsEl = document.getElementById('origDialogueFoundationsMount');
        if (dialogueFoundationsEl && comps.CartesianBayesianCards && comps.CartesianBayesianCards.mountPhilosophicalFoundations) {
            comps.CartesianBayesianCards.mountPhilosophicalFoundations(dialogueFoundationsEl);
        } else {
            const legacyDialogueEl = document.getElementById('origDialogueMount');
            if (legacyDialogueEl && comps.CartesianBayesianCards) {
                comps.CartesianBayesianCards.mount(legacyDialogueEl);
            }
        }

        const stoneEl = document.getElementById('origStoneMount');
        if (stoneEl && comps.StoneThoughtExperiment) {
            comps.StoneThoughtExperiment.mount(stoneEl);
        }

        const comparatorEl = document.getElementById('origComparatorMount');
        if (comparatorEl) {
            mountComparator(comparatorEl);
        }

        const coffeeEl = document.getElementById('origCoffeeMount');
        if (coffeeEl && comps.CoffeeLoopSimulator) {
            comps.CoffeeLoopSimulator.mount(coffeeEl);
        }

        const predictiveBridgeEl = document.getElementById('origPredictiveBridgeMount');
        if (predictiveBridgeEl && comps.CartesianBayesianCards && comps.CartesianBayesianCards.mountPredictiveBridge) {
            comps.CartesianBayesianCards.mountPredictiveBridge(predictiveBridgeEl);
        }

        const referencesEl = document.getElementById('origReferencesMount');
        if (referencesEl) {
            mountReferencesAccordion(referencesEl);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOriginsSection);
    } else {
        initOriginsSection();
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.OriginsSection = { init: initOriginsSection };
})(window);
