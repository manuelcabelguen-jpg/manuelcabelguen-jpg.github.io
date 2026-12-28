// @ts-check
/**
 * AuthorPortraitCard : Composant réutilisable pour afficher les médaillons
 * monogrammes typographiques sobres (initiales d’auteurs).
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
        const hideBadge = Boolean(options.hideBadge);
        const note = options.customNote || author.role;
        const initials = author.initials || String(author.name || '')
            .split(/\s+/)
            .filter(Boolean)
            .slice(0, 2)
            .map((part) => part.charAt(0).toUpperCase())
            .join('');

        let badgeHtml = '';
        if (!hideBadge) {
            if (author.portrait) {
                badgeHtml = `
                    <div class="orig-medallion__frame orig-medallion__photo">
                        <img src="${escapeHtml(author.portrait)}" width="240" height="240" alt="${escapeHtml(author.portraitAlt || author.name)}" class="orig-medallion__img" loading="lazy" decoding="async">
                    </div>
                `;
            } else {
                badgeHtml = `
                    <div class="orig-medallion__frame orig-medallion__monogram" aria-hidden="true">
                        <span class="orig-medallion__initials">${escapeHtml(initials)}</span>
                    </div>
                `;
            }
        }

        return `
            <div class="orig-medallion orig-medallion--${escapeHtml(size)} orig-accent--${escapeHtml(author.accent)}">
                ${badgeHtml}
                <div class="orig-medallion__body">
                    <div class="orig-medallion__name">${escapeHtml(author.name)}</div>
                    <div class="orig-medallion__meta">${escapeHtml(author.meta)}</div>
                    ${showRole ? `<p class="orig-medallion__role">${escapeHtml(note)}</p>` : ''}
                </div>
            </div>
        `;
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.AuthorPortraitCard = {
        escapeHtml,
        renderPortraitMedallion
    };
})(window);
