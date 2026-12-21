// @ts-check
/**
 * CARTOGRAFFECT — Synchronisation du tiroir épistémologique (#histoire-affectivisme-drawer)
 */
(function (global) {
    'use strict';

    /**
     * Ouvre automatiquement le tiroir épistémologique (#histoire-affectivisme-drawer)
     * lors d'une navigation par ancre vers #histoire-affectivisme.
     */
    function initHistoryDrawerHashSync() {
        const drawer = document.getElementById('histoire-affectivisme-drawer');
        if (!(drawer instanceof HTMLDetailsElement)) return;

        function openIfHistoryHash() {
            if (global.location && global.location.hash === '#histoire-affectivisme') {
                drawer.open = true;
            }
        }

        openIfHistoryHash();
        global.addEventListener('hashchange', openIfHistoryHash);

        document.querySelectorAll('a[href="#histoire-affectivisme"]').forEach((link) => {
            link.addEventListener('click', () => {
                drawer.open = true;
            });
        });
    }

    function initParcours() {
        initHistoryDrawerHashSync();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initParcours);
    } else {
        initParcours();
    }

    global.CartograffectParcours = { init: initParcours };
})(window);
