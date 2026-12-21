// @ts-check
/**
 * CartesianBayesianCards — Sous-partie 3 « Spinoza et Descartes : deux alliés inattendus »
 * Comprend :
 * - Mise en regard interactive Spinoza / Descartes (vue miroir ou focus) avec portraits
 * - Pont visuel à 3 niveaux (Métaphysique Spinoza / Biologique Damasio / Computationnel Friston)
 * - Encadré nuance historique sur « l'erreur de Descartes » (Kambouchner, 2010, 2018)
 * - Encadré phare sur l'Admiration (art. 53, 70, 71)
 * - Grille interactive des 4 passions primitives en mode bayésien
 * - Synthèse finale
 */
(function (global) {
    'use strict';

    /**
     * Monte les modules philosophiques et bayésiens de la sous-partie 3.
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        const {
            AUTHORS,
            THREE_LEVEL_BRIDGE,
            BAYESIAN_PASSIONS
        } = comps.DATA;
        const {
            escapeHtml,
            renderPortraitMedallion
        } = comps.AuthorPortraitCard;

        let activeFilter = 'all'; // 'all' | 'spinoza' | 'descartes'
        let activePassionId = BAYESIAN_PASSIONS[0].id;

        rootEl.innerHTML = `
            <div class="orig-dialogue-stack">
                <!-- Contrôle de mise en regard -->
                <div class="orig-mirror-toolbar">
                    <div>
                        <span class="orig-kicker orig-kicker--indigo">Mise en regard interactive</span>
                        <h4 class="orig-card-heading">Dépasser l’opposition caricaturale entre monisme et dualisme</h4>
                    </div>
                    <div class="orig-segmented" role="group" aria-label="Filtrer l’affichage Spinoza et Descartes">
                        <button type="button" data-mirror-view="all" aria-pressed="true" class="orig-segmented__btn is-active">Vue en miroir</button>
                        <button type="button" data-mirror-view="spinoza" aria-pressed="false" class="orig-segmented__btn">Spinoza</button>
                        <button type="button" data-mirror-view="descartes" aria-pressed="false" class="orig-segmented__btn">Descartes</button>
                    </div>
                </div>

                <!-- Cartes en miroir Spinoza / Descartes -->
                <div id="origMirrorGrid" class="orig-mirror-grid">
                    <!-- SPINOZA -->
                    <article id="origCardSpinoza" class="orig-philosopher-card orig-philosopher-card--terra">
                        <div class="orig-philosopher-card__head">
                            ${renderPortraitMedallion(AUTHORS.spinoza, {
                                size: 'md',
                                customNote: 'Socle vital · Conscience du Mouvement'
                            })}
                            <span class="orig-pill orig-pill--terra">L’Éthique (1677)</span>
                        </div>
                        <div class="orig-philosopher-card__body">
                            <h5 class="orig-philosopher-card__title">L’affect comme co-occurrence corps-esprit</h5>
                            <p>
                                Contre toute séparation en deux substances étrangères, Spinoza conçoit l’<strong>Étendue</strong> (le corps matériel) et la <strong>Pensée</strong> (l’esprit) comme <strong>deux attributs d’une seule et même substance</strong>. Il n’y a ni corps muet ni esprit désincarné : chaque modification corporelle et l’idée de cette modification ne font qu’un seul événement exprimé sous deux registres.
                            </p>
                            <p>
                                Dès lors, un affect n’est ni une simple décharge mécanique ni un jugement abstrait : c’est la variation même de notre puissance d’agir (<em>conatus</em>) ressentie de l’intérieur, un véritable <strong>langage incarné</strong> par lequel l’organisme éprouve ce qui soutient ou entrave sa persévérance.
                            </p>
                            <blockquote class="orig-quote orig-quote--terra">
                                « Par affect, j’entends les affections du corps par lesquelles la puissance d’agir de ce corps même est augmentée ou diminuée, secondée ou réduite, et en même temps les idées de ces affections. »
                                <cite>— Baruch Spinoza, <em>Éthique</em> (1677), Partie III, Définition 3</cite>
                            </blockquote>
                        </div>
                    </article>

                    <!-- DESCARTES -->
                    <article id="origCardDescartes" class="orig-philosopher-card orig-philosopher-card--indigo">
                        <div class="orig-philosopher-card__head">
                            ${renderPortraitMedallion(AUTHORS.descartes, {
                                size: 'md',
                                customNote: 'Mécanique fine · Mouvement de la Conscience'
                            })}
                            <span class="orig-pill orig-pill--indigo">Les Passions de l’âme (1649)</span>
                        </div>
                        <div class="orig-philosopher-card__body">
                            <h5 class="orig-philosopher-card__title">Une théorie de l’union substantielle corps-esprit</h5>
                            <p>
                                Loin de réduire l’humain à un pur intellect flottant hors du corps, le dernier grand traité de Descartes, <em>Les Passions de l’âme</em> (1649), explore minutieusement <strong>l’union substantielle</strong> entre les mouvements physiologiques et les pensées de l’âme. Les passions y jouent un rôle vital d’orientation : elles disposent le corps et l’esprit à vouloir ce que la nature juge utile à notre conservation.
                            </p>
                            <p>
                                Descartes décrit ainsi avec précision la mécanique fine par laquelle l’attention, la suspension du consentement et l’habitude permettent à la conscience réflexive de dialoguer avec l’alarme corporelle sans jamais la nier ni la condamner comme une faute.
                            </p>
                            <blockquote class="orig-quote orig-quote--indigo">
                                « Car nous voyons qu’elles sont toutes bonnes de leur nature, et que nous n’avons rien à éviter que leurs mauvais usages ou leurs excès. »
                                <cite>— René Descartes, <em>Les Passions de l’âme</em> (1649), Art. 211</cite>
                            </blockquote>
                        </div>
                    </article>
                </div>

                <!-- Pont visuel à 3 niveaux (Spinoza -> Damasio -> Friston) -->
                <div class="orig-bridge-panel" aria-label="Pont conceptuel à trois niveaux de Spinoza à Damasio et Friston">
                    <div class="orig-bridge-panel__head">
                        <span class="orig-kicker orig-kicker--terra">Continuité sur trois siècles</span>
                        <h4 class="orig-card-heading">Le pont à 3 niveaux : de l’ontologie vitale au traitement prédictif</h4>
                        <p class="orig-bridge-panel__lead">
                            L’intuition spinoziste d’un effort vital unifiant le corps et l’esprit traverse la biologie contemporaine et la physique statistique du cerveau.
                        </p>
                    </div>
                    <div class="orig-bridge-grid">
                        ${THREE_LEVEL_BRIDGE.map((item, idx) => {
                            const author = AUTHORS[item.authorId];
                            return `
                                <div class="orig-bridge-step orig-accent--${escapeHtml(item.accent)}">
                                    <div class="orig-bridge-step__top">
                                        <span class="orig-bridge-step__num">${escapeHtml(item.level)}</span>
                                        <span class="orig-bridge-step__cite">${escapeHtml(item.citation)}</span>
                                    </div>
                                    <h5 class="orig-bridge-step__concept">${escapeHtml(item.concept)}</h5>
                                    <p class="orig-bridge-step__desc">${escapeHtml(item.description)}</p>
                                    <div class="orig-bridge-step__author">
                                        ${renderPortraitMedallion(author, { size: 'sm', showRole: false })}
                                    </div>
                                    ${idx < THREE_LEVEL_BRIDGE.length - 1 ? '<span class="orig-bridge-arrow" aria-hidden="true">&rarr;</span>' : ''}
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Nuance critique de Kambouchner sur « l'erreur de Descartes » -->
                <aside class="orig-nuance-box" aria-label="Nuance historique de Denis Kambouchner sur l’erreur de Descartes">
                    <div class="orig-nuance-box__portrait">
                        ${renderPortraitMedallion(AUTHORS.kambouchner, {
                            size: 'md',
                            customNote: 'Kambouchner (2010, 2018) · Relecture contemporaine de Descartes'
                        })}
                    </div>
                    <div class="orig-nuance-box__body">
                        <span class="orig-kicker orig-kicker--indigo">Nuance historique indispensable · Kambouchner (2010, 2018)</span>
                        <h5 class="orig-nuance-box__title">Corriger le contresens sur « l’erreur de Descartes »</h5>
                        <p>
                            En opposant à juste titre la raison incarnée à une cognition désincarnée, Damasio (1994) a popularisé l’expression « l’erreur de Descartes ». Comme l’ont solidement montré les travaux de <strong>Denis Kambouchner (2010, 2018)</strong>, ce reproche vise davantage un cliché scolaire ultérieur que le Descartes des <em>Passions de l’âme</em> (1649). Loin d’opposer une raison froide à des émotions nuisibles, Descartes fait précisément des passions les gardiennes corporelles de notre survie et le terreau même de l’attention lucide.
                        </p>
                    </div>
                </aside>

                <!-- Encadré phare sur l'Admiration -->
                <section class="orig-admiration-spotlight" aria-label="Encadré phare sur l’admiration chez Descartes">
                    <div class="orig-admiration-spotlight__badge-row">
                        <span class="orig-pill orig-pill--indigo">Encadré phare · Descartes (1649), Art. 53, 70 &amp; 71</span>
                        <span class="orig-pill orig-pill--emerald">Préfiguration bayésienne</span>
                    </div>
                    <h4 class="orig-admiration-spotlight__title">L’Admiration : la passion primitive absolue avant toute polarité</h4>
                    <div class="orig-admiration-spotlight__cols">
                        <div class="orig-admiration-spotlight__col">
                            <p>
                                Dans l’article 53 des <em>Passions de l’âme</em>, Descartes place au tout premier rang une passion singulière : <strong>l’admiration</strong> (au sens classique d’étonnement saisissant devant la nouveauté). Elle survient <em>« avant que nous connaissions aucunement si cet objet nous est convenable ou s’il ne l’est pas »</em>.
                            </p>
                            <p>
                                Contrairement au désir, à la joie ou à la tristesse, l’admiration ne possède <strong>aucune polarité bonne ou mauvaise</strong> et n’entraîne <strong>aucune modification cardiaque ou sanguine initiale</strong> (art. 71) : toute l’énergie disponible se concentre dans l’impression cérébrale et la fixation du regard (art. 70).
                            </p>
                        </div>
                        <div class="orig-admiration-spotlight__col orig-admiration-spotlight__callout">
                            <h6>Écho direct dans le Traitement Prédictif</h6>
                            <p>
                                L’admiration cartésienne anticipe avec une netteté saisissante deux mécanismes computationnels majeurs :
                            </p>
                            <ul>
                                <li><strong>L’écart de prédiction pur</strong> : un signal d’inattendu antérieur à toute évaluation hédonique.</li>
                                <li><strong>Le modulateur de gain attentionnel</strong> : l’amplification ciblée de la précision sensorielle qui permet d’explorer l’inconnu et de mettre à jour le modèle interne avant d’agir.</li>
                            </ul>
                        </div>
                    </div>
                </section>

                <!-- Grille interactive des passions primitives en mode bayésien -->
                <div class="orig-bayesian-section" aria-labelledby="orig-bayesian-heading">
                    <div class="orig-bayesian-header">
                        <div>
                            <span class="orig-kicker orig-kicker--indigo">Traduction conceptuelle interactive</span>
                            <h4 id="orig-bayesian-heading" class="orig-card-heading">Les passions primitives en mode bayésien</h4>
                            <p class="orig-bayesian-sub">Cliquez ou survolez chaque passion cartésienne pour explorer son équivalent fonctionnel dans le Traitement Prédictif.</p>
                        </div>
                    </div>

                    <div class="orig-bayesian-grid" role="list">
                        ${BAYESIAN_PASSIONS.map((card, idx) => `
                            <button
                                type="button"
                                role="listitem"
                                data-passion-id="${escapeHtml(card.id)}"
                                aria-expanded="${idx === 0 ? 'true' : 'false'}"
                                class="orig-bayesian-card orig-accent--${escapeHtml(card.accent)} ${idx === 0 ? 'is-active' : ''}"
                            >
                                <div class="orig-bayesian-card__top">
                                    <span class="orig-bayesian-card__ref">${escapeHtml(card.articles)}</span>
                                    <span class="orig-bayesian-card__indicator" aria-hidden="true">&#9679;</span>
                                </div>
                                <h5 class="orig-bayesian-card__title">${escapeHtml(card.title)}</h5>
                                <div class="orig-bayesian-card__arrow" aria-hidden="true">&darr;</div>
                                <div class="orig-bayesian-card__tag">${escapeHtml(card.bayesianTag)}</div>
                                <p class="orig-bayesian-card__hint">${escapeHtml(card.shortHint)}</p>
                            </button>
                        `).join('')}
                    </div>

                    <div id="origBayesianDetail" class="orig-bayesian-detail" aria-live="polite"></div>
                </div>

                <!-- Paragraphe de synthèse -->
                <div class="orig-synthesis-banner">
                    <span class="orig-kicker orig-kicker--emerald">Synthèse · Pourquoi nos émotions ne sont pas des anomalies</span>
                    <h4 class="orig-synthesis-banner__title">Spinoza et Descartes réconciliés : le cœur de l’intelligence incarnée</h4>
                    <p>
                        Réunis sans caricature, Spinoza et Descartes livrent les deux versants d’une même évidence biologique et cognitive. Avec <strong>Spinoza</strong> (et sa descendance chez Damasio et Friston), nous comprenons pourquoi un corps vivant ne peut maintenir son existence sans éprouver de l’intérieur les variations de sa puissance d’agir : les émotions sont le pouls même du vivant en dialogue avec le monde. Avec <strong>Descartes</strong> (relu par Kambouchner), nous découvrons comment cette réactivité vitale s’articule à une architecture attentionnelle fine, capable de suspendre l’impulsion dans l’étonnement, d’ajuster la précision des attentes et de réorienter la volonté. Nos émotions ne sont donc ni des scories archaïques ni des bugs de la raison : elles sont la condition dynamique qui relie la matière en mouvement à la conscience lucide.
                    </p>
                </div>
            </div>
        `;

        const mirrorBtns = Array.from(rootEl.querySelectorAll('[data-mirror-view]'));
        const mirrorGrid = rootEl.querySelector('#origMirrorGrid');
        const cardSpinoza = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origCardSpinoza'));
        const cardDescartes = /** @type {HTMLElement | null} */ (rootEl.querySelector('#origCardDescartes'));
        const passionBtns = Array.from(rootEl.querySelectorAll('[data-passion-id]'));
        const detailEl = rootEl.querySelector('#origBayesianDetail');

        function setMirrorFilter(view) {
            activeFilter = view;
            mirrorBtns.forEach((btn) => {
                const isSel = btn.getAttribute('data-mirror-view') === activeFilter;
                btn.classList.toggle('is-active', isSel);
                btn.setAttribute('aria-pressed', isSel ? 'true' : 'false');
            });
            if (mirrorGrid) {
                mirrorGrid.classList.toggle('is-single', activeFilter !== 'all');
            }
            if (cardSpinoza) cardSpinoza.hidden = activeFilter === 'descartes';
            if (cardDescartes) cardDescartes.hidden = activeFilter === 'spinoza';
        }

        function renderPassionDetail(id) {
            const card = BAYESIAN_PASSIONS.find((p) => p.id === id) || BAYESIAN_PASSIONS[0];
            activePassionId = card.id;
            passionBtns.forEach((btn) => {
                const isAct = btn.getAttribute('data-passion-id') === activePassionId;
                btn.classList.toggle('is-active', isAct);
                btn.setAttribute('aria-expanded', isAct ? 'true' : 'false');
            });
            if (!detailEl) return;
            detailEl.className = `orig-bayesian-detail orig-accent--${card.accent}`;
            detailEl.innerHTML = `
                <div class="orig-bayesian-detail__header">
                    <div>
                        <span class="orig-bayesian-detail__ref">${escapeHtml(card.articles)}</span>
                        <h5 class="orig-bayesian-detail__title">${escapeHtml(card.title)} &rarr; ${escapeHtml(card.bayesianTag)}</h5>
                    </div>
                </div>
                <div class="orig-bayesian-detail__cols">
                    <div class="orig-bayesian-detail__pane">
                        <span class="orig-fact-box__label">Lecture philosophique (1649)</span>
                        <p>${escapeHtml(card.cartesianText)}</p>
                    </div>
                    <div class="orig-bayesian-detail__pane">
                        <span class="orig-fact-box__label">Lecture en Traitement Prédictif</span>
                        <p>${escapeHtml(card.predictiveReading)}</p>
                    </div>
                </div>
            `;
        }

        mirrorBtns.forEach((btn) => {
            btn.addEventListener('click', () => {
                const view = btn.getAttribute('data-mirror-view') || 'all';
                setMirrorFilter(view);
            });
        });

        passionBtns.forEach((btn) => {
            const pid = btn.getAttribute('data-passion-id') || BAYESIAN_PASSIONS[0].id;
            btn.addEventListener('click', () => renderPassionDetail(pid));
            btn.addEventListener('mouseenter', () => renderPassionDetail(pid));
            btn.addEventListener('focus', () => renderPassionDetail(pid));
        });

        renderPassionDetail(activePassionId);
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.CartesianBayesianCards = { mount };
})(window);
