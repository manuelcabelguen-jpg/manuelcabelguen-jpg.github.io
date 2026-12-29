// @ts-check
/**
 * OriginsSection : Orchestrateur modulaire des composants pédagogiques
 * répartis sur le parcours éditorial de index.html :
 * - Palier 2 (#origDialogueFoundationsMount) : Spinoza & Descartes (vue en miroir, Kambouchner, Admiration)
 * - Palier 3 (#origStoneMount) : De la pierre au sujet (4 étapes) + renvoi conatus
 * - Palier 7 (#origComparatorMount, #origCoffeeMount, #origPredictiveBridgeMount) :
 *   Comparateur des 2 flux, épreuve du café amer, passions bayésiennes et synthèse fusionnée
 * - Pied de parcours (#origReferencesMount) : Accordéon bibliographique unifié (198 références, APA 7)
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
            <details class="enc-drawer enc-drawer--method" data-reading-layer="deep" aria-labelledby="orig-comp-heading">
                <summary class="enc-drawer__summary">
                    <span class="enc-drawer__meta">
                        <span class="enc-drawer__tag">Tableau synth&eacute;tique &middot; Traitement pr&eacute;dictif</span>
                        <span id="orig-comp-heading" class="enc-drawer__title">Flux ascendant (bottom-up) vs Flux descendant (top-down)</span>
                    </span>
                    <svg class="enc-drawer__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                </summary>
                <div class="enc-drawer__body">
                    <div class="orig-comparator-shell orig-comparator-shell--flush">
                        <!-- Vue tableau responsive (desktop & tablette large) -->
                        <div class="orig-comp-table-wrap">
                            <table class="orig-comp-table">
                                <caption class="orig-sr-only">Comparaison synthétique entre le flux ascendant (bottom-up) et le flux descendant (top-down) dans la littérature du Traitement Prédictif (Friston, 2010 ; Clark, 2013 ; Parr, Pezzulo, &amp; Friston, 2022)</caption>
                                <thead>
                                    <tr>
                                        <th scope="col" class="orig-comp-table__dim">Dimension</th>
                                        <th scope="col" class="orig-comp-table__col orig-comp-table__col--terra">
                                            <span class="orig-flow-badge orig-flow-badge--terra">&uarr; Flux ascendant (bottom-up)</span>
                                            <strong>Signaux &amp; erreurs de pr&eacute;diction</strong>
                                        </th>
                                        <th scope="col" class="orig-comp-table__col orig-comp-table__col--indigo">
                                            <span class="orig-flow-badge orig-flow-badge--indigo">&darr; Flux descendant (top-down)</span>
                                            <strong>Pr&eacute;dictions &amp; inf&eacute;rence active</strong>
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
                                            <span class="orig-flow-badge orig-flow-badge--terra">&uarr; Flux ascendant (bottom-up)</span>
                                            <p>${escapeHtml(row.bottomUp)}</p>
                                        </div>
                                        <div class="orig-comp-mobile-pane orig-comp-mobile-pane--indigo">
                                            <span class="orig-flow-badge orig-flow-badge--indigo">&darr; Flux descendant (top-down)</span>
                                            <p>${escapeHtml(row.topDown)}</p>
                                        </div>
                                    </div>
                                </article>
                            `).join('')}
                        </div>

                        <p class="p8-normo-note">
                            Synth&egrave;se issue de la litt&eacute;rature du Traitement Pr&eacute;dictif (Friston, 2010&nbsp;; Clark, 2013&nbsp;; Parr, Pezzulo, &amp; Friston, 2022). Pour la formulation propre au mod&egrave;le (articulation entre flux ascendant visc&eacute;ral et r&eacute;gulation descendante r&eacute;flexive), consulter le chapitre&nbsp;2 de la <a href="voyage.html#ch2-concept" class="ed-link">Cartographie des affects &rarr;</a>
                        </p>
                    </div>
                </div>
            </details>
        `;
    }

    /**
     * Monte l'accordéon de la bibliographie unifiée au format APA 7 (sans galerie de portraits redondante).
     * @param {HTMLElement | null} rootEl
     */
    function mountReferencesAccordion(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { REFERENCES } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <details class="orig-accordion" id="origReferencesAccordion">
                <summary class="orig-accordion__summary">
                    <div>
                        <span class="orig-kicker orig-kicker--neutral">Appareil critique &middot; Format APA 7</span>
                        <h3 class="orig-accordion__title">Références bibliographiques du parcours (${REFERENCES.length} références, APA 7)</h3>
                    </div>
                    <span class="orig-accordion__chevron" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clip-rule="evenodd"/></svg>
                    </span>
                </summary>
                <div class="orig-accordion__content">
                    <ol class="orig-ref-list">
                        ${REFERENCES.map((ref) => `
                            <li class="orig-ref-item">
                                <div class="orig-ref-item__key">${escapeHtml(ref.key)}</div>
                                <div class="orig-ref-item__body">
                                    <p class="orig-ref-item__cite">${ref.citationHtml}</p>
                                    ${ref.note ? `<p class="orig-ref-item__note">${escapeHtml(ref.note)}</p>` : ''}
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

        try {
            window.dispatchEvent(new CustomEvent('origines:mounted'));
        } catch (_) { /* ignore */ }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initOriginsSection);
    } else {
        initOriginsSection();
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.OriginsSection = { init: initOriginsSection };
})(window);
