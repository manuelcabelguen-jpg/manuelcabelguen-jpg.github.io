// @ts-check
/**
 * StoneThoughtExperiment : Progression éditoriale sobre « De la pierre au sujet »
 * Quatre degrés vers la conscience, frise typographique de la généalogie continue
 * et encadré « Idée clé » sur le conatus (Spinoza, 1677).
 */
(function (global) {
    'use strict';

    /**
     * Monte le volet éditorial « De la pierre au sujet » dans son conteneur.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { STONE_STAGES, GENEALOGY_STEPS, AUTHORS } = comps.DATA;
        const { escapeHtml, renderPortraitMedallion } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <div class="orig-stone-editorial" aria-labelledby="orig-stone-heading">
                <div>
                    <span class="orig-kicker orig-kicker--neutral">Expérience de pensée</span>
                    <h4 id="orig-stone-heading" class="orig-card-heading">De la pierre au sujet : quatre degrés vers la conscience</h4>
                </div>

                <div class="orig-stone-grid-static">
                    ${STONE_STAGES.map((st, idx) => `
                        <article class="orig-stone-card">
                            <span class="orig-stone-card__num">0${idx + 1} · ${escapeHtml(st.badge.replace(/^Étape \d+ · /, ''))}</span>
                            <h5 class="orig-stone-card__title">${escapeHtml(st.title)}</h5>
                            <p class="orig-stone-card__sub">${escapeHtml(st.subtitle)}</p>
                            <p class="orig-stone-card__summary">${escapeHtml(st.summary)}</p>
                            <div class="orig-stone-card__notes">
                                <p><strong>Fonctionnement :</strong> ${escapeHtml(st.mechanism)}</p>
                                <p><strong>Rapport à sa propre existence :</strong> ${escapeHtml(st.relationToExistence)}</p>
                            </div>
                        </article>
                    `).join('')}
                </div>

                <!-- Frise typographique de la généalogie continue -->
                <div class="orig-genealogy-static" aria-label="Généalogie continue du mouvement à la conscience de soi">
                    <div>
                        <span class="orig-kicker orig-kicker--indigo">Généalogie continue</span>
                    </div>
                    <ol class="orig-genealogy-static__list">
                        ${GENEALOGY_STEPS.map((g, idx) => `
                            <li class="orig-genealogy-static__item">
                                <span class="orig-genealogy-static__label">${idx + 1}. ${escapeHtml(g.label)}</span>
                                <p class="orig-genealogy-static__caption">${escapeHtml(g.caption)}</p>
                            </li>
                        `).join('')}
                    </ol>
                </div>

                <!-- Encadré Idée clé avec médaillon Spinoza -->
                <aside class="orig-key-idea" aria-label="Idée clé sur le conatus selon Spinoza">
                    <div class="orig-key-idea__content">
                        <span class="orig-kicker orig-kicker--terra">Idée clé · Spinoza (1677)</span>
                        <h5 class="orig-key-idea__title">Le <button type="button" class="glossary-term" data-glossary="conatus"><em>conatus</em></button> : pourquoi l’erreur importe au vivant</h5>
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
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.StoneThoughtExperiment = { mount };
})(window);
