// @ts-check
/**
 * StoneThoughtExperiment : Progression unique « De la pierre au sujet »
 * Quatre degrés illustrés (Inerte -> Mécanique -> Vivant -> Sujet prédictif)
 * et renvoi sobre vers l'exposé du conatus (Spinoza, 1677) au Chapitre 2.
 */
(function (global) {
    'use strict';

    const STAGE_SVGS = [
        `<svg viewBox="0 0 180 100" class="orig-stone-svg" role="img" aria-label="Pierre en chute libre soumise à la gravité" xmlns="http://www.w3.org/2000/svg">
            <g stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3">
                <line x1="74" y1="10" x2="74" y2="38"/>
                <line x1="98" y1="6" x2="98" y2="34"/>
                <line x1="118" y1="14" x2="118" y2="42"/>
            </g>
            <line x1="24" y1="84" x2="156" y2="84" stroke="#94a3b8" stroke-width="1.5"/>
            <polygon points="90,34 118,43 124,68 102,81 68,78 58,56 70,40" fill="#d9dee4" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>
            <polyline points="70,40 90,56 118,43" fill="none" stroke="#64748b" stroke-width="1"/>
            <line x1="90" y1="56" x2="92" y2="80" stroke="#64748b" stroke-width="1"/>
        </svg>`,
        `<svg viewBox="0 0 180 100" class="orig-stone-svg" role="img" aria-label="Capteur mécanique relié à une sortie programmée" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="stArrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#475569"/></marker></defs>
            <rect x="46" y="24" width="88" height="48" rx="8" fill="#e6ecf2" stroke="#475569" stroke-width="1.5"/>
            <circle cx="72" cy="48" r="12" fill="#ffffff" stroke="#475569" stroke-width="1.4"/>
            <circle cx="72" cy="48" r="4.5" fill="#64748b"/>
            <polyline points="94,48 100,39 106,57 112,39 118,57 124,48" fill="none" stroke="#475569" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M16,48 L43,48" stroke="#475569" stroke-width="1.5" marker-end="url(#stArrG)"/>
            <path d="M134,48 L162,48" stroke="#475569" stroke-width="1.5" marker-end="url(#stArrG)"/>
            <path d="M90,74 C90,90 30,90 30,52" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="3 2"/>
        </svg>`,
        `<svg viewBox="0 0 180 100" class="orig-stone-svg" role="img" aria-label="Cellule vivante à membrane active et échanges sélectifs" xmlns="http://www.w3.org/2000/svg">
            <defs><marker id="stArrT" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#8c4a27"/></marker></defs>
            <circle cx="90" cy="50" r="36" fill="#ffffff" stroke="#8c4a27" stroke-width="2" stroke-dasharray="6 3"/>
            <circle cx="90" cy="50" r="28" fill="#f7e8dc" stroke="#8c4a27" stroke-width="1.3"/>
            <circle cx="90" cy="50" r="11" fill="#8c4a27" fill-opacity="0.22" stroke="#8c4a27" stroke-width="1.3"/>
            <path d="M30,42 C42,42 48,45 57,46" fill="none" stroke="#8c4a27" stroke-width="1.3" marker-end="url(#stArrT)"/>
            <path d="M123,54 C132,55 140,58 152,58" fill="none" stroke="#8c4a27" stroke-width="1.3" marker-end="url(#stArrT)"/>
        </svg>`,
        `<svg viewBox="0 0 180 100" class="orig-stone-svg" role="img" aria-label="Sujet prédictif en interaction avec son milieu par l'action et la révision" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <marker id="stArrI" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#2b3a67"/></marker>
                <marker id="stArrE" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,1.5 L8.5,5 L0,8.5 z" fill="#1f6f54"/></marker>
            </defs>
            <circle cx="90" cy="50" r="38" fill="#ffffff" fill-opacity="0.8" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3 3"/>
            <path d="M70,24 A29,29 0 0 1 118,41" fill="none" stroke="#2b3a67" stroke-width="1.8" marker-end="url(#stArrI)"/>
            <path d="M110,76 A29,29 0 0 1 62,59" fill="none" stroke="#1f6f54" stroke-width="1.8" marker-end="url(#stArrE)"/>
            <ellipse cx="90" cy="50" rx="18" ry="15" fill="#ffffff" stroke="#151b26" stroke-width="1.5"/>
            <circle cx="90" cy="50" r="5.5" fill="#2b3a67"/>
            <text x="90" y="13" font-size="8" font-weight="700" fill="#2b3a67" text-anchor="middle">Agir</text>
            <text x="90" y="95" font-size="8" font-weight="700" fill="#1f6f54" text-anchor="middle">Réviser</text>
        </svg>`
    ];

    /**
     * Monte la progression unique « De la pierre au sujet » dans son conteneur.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const { STONE_STAGES } = comps.DATA;
        const { escapeHtml } = comps.AuthorPortraitCard;

        rootEl.innerHTML = `
            <div class="orig-stone-editorial" aria-labelledby="orig-stone-heading">
                <div>
                    <span class="orig-kicker orig-kicker--neutral">De la pierre au sujet</span>
                    <h4 id="orig-stone-heading" class="orig-card-heading">Quatre étapes : de l’inerte au sujet prédictif</h4>
                </div>

                <div class="orig-stone-grid-static orig-stone-grid-static--4">
                    ${STONE_STAGES.map((st, idx) => `
                        <article class="orig-stone-card orig-stone-card--${escapeHtml(st.accent)}">
                            <div class="orig-stone-card__svg">${STAGE_SVGS[idx] || ''}</div>
                            <span class="orig-stone-card__num">${escapeHtml(st.badge)}</span>
                            <h5 class="orig-stone-card__title">${escapeHtml(st.title)}</h5>
                            <p class="orig-stone-card__sub">${escapeHtml(st.subtitle)}</p>
                            <p class="orig-stone-card__summary">${escapeHtml(st.summary)}</p>
                            <div class="orig-stone-card__notes">
                                <p><strong>Fonctionnement :</strong> ${escapeHtml(st.mechanism)}</p>
                                <p><strong>Rapport à l’existence :</strong> ${escapeHtml(st.relationToExistence)}</p>
                            </div>
                        </article>
                    `).join('')}
                </div>

                <p class="orig-stone-ref-note">
                    Cet effort par lequel un organisme vivant tend à préserver son organisation rejoint la notion spinoziste de <button type="button" class="glossary-term" data-glossary="conatus"><em>conatus</em></button>, exposée au <a href="#origDialogueFoundationsMount" class="ed-link">Chapitre&nbsp;2</a>.
                </p>
            </div>
        `;
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.StoneThoughtExperiment = { mount };
})(window);
