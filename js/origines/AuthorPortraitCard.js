// @ts-check
/**
 * AuthorPortraitCard — Composant réutilisable pour afficher les portraits
 * générés par Nano Banana 3 en médaillon contextuel, carte éditoriale ou frise.
 */
(function (global) {
    'use strict';

    /**
     * Échappe les caractères spéciaux HTML.
     * @param {string} value
     * @returns {string}
     */
    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /**
     * Rend un médaillon compact (idéal pour encadrés Idée clé ou pont à 3 niveaux).
     * @param {import('./originesData.js').AuthorProfile} author
     * @param {{ size?: 'sm' | 'md' | 'lg', showRole?: boolean, customNote?: string }} [opts]
     * @returns {string}
     */
    function renderPortraitMedallion(author, opts) {
        const options = opts || {};
        const size = options.size || 'md';
        const showRole = options.showRole !== false;
        const note = options.customNote || author.role;

        return `
            <div class="orig-medallion orig-medallion--${escapeHtml(size)} orig-accent--${escapeHtml(author.accent)}">
                <div class="orig-medallion__frame">
                    <img
                        src="${escapeHtml(author.portrait)}"
                        alt="${escapeHtml(author.alt)}"
                        width="600"
                        height="800"
                        loading="lazy"
                        decoding="async"
                        class="orig-medallion__img"
                    >
                </div>
                <div class="orig-medallion__body">
                    <div class="orig-medallion__name">${escapeHtml(author.name)}</div>
                    <div class="orig-medallion__meta">${escapeHtml(author.meta)}</div>
                    ${showRole ? `<p class="orig-medallion__role">${escapeHtml(note)}</p>` : ''}
                </div>
            </div>
        `;
    }

    /**
     * Rend une carte portrait verticale 3:4 avec rôle détaillé (galerie / dialogue).
     * @param {import('./originesData.js').AuthorProfile} author
     * @param {{ compact?: boolean }} [opts]
     * @returns {string}
     */
    function renderPortraitCard(author, opts) {
        const compact = Boolean(opts && opts.compact);
        return `
            <article class="orig-author-card orig-accent--${escapeHtml(author.accent)} ${compact ? 'orig-author-card--compact' : ''}">
                <div class="orig-author-card__media">
                    <img
                        src="${escapeHtml(author.portrait)}"
                        alt="${escapeHtml(author.alt)}"
                        width="600"
                        height="800"
                        loading="lazy"
                        decoding="async"
                        class="orig-author-card__img"
                    >
                </div>
                <div class="orig-author-card__content">
                    <span class="orig-author-card__meta">${escapeHtml(author.meta)}</span>
                    <h5 class="orig-author-card__name">${escapeHtml(author.name)}</h5>
                    <p class="orig-author-card__role">${escapeHtml(author.role)}</p>
                </div>
            </article>
        `;
    }

    /**
     * Rend la mini-frise galerie de l'ensemble des penseurs convoqués.
     * @param {Record<string, import('./originesData.js').AuthorProfile>} authorsMap
     * @param {string[]} order
     * @returns {string}
     */
    function renderThinkersGallery(authorsMap, order) {
        const cards = order
            .map((key) => authorsMap[key])
            .filter(Boolean)
            .map((author) => renderPortraitCard(author, { compact: true }))
            .join('');

        return `
            <div class="orig-thinkers-gallery" aria-label="Galerie des penseurs et chercheurs cités">
                ${cards}
            </div>
        `;
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.AuthorPortraitCard = {
        escapeHtml,
        renderPortraitMedallion,
        renderPortraitCard,
        renderThinkersGallery
    };
})(window);
