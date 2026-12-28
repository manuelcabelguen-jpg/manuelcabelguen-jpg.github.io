// @ts-check
/**
 * CartesianBayesianCards : Composants philosophiques (Palier 2) et passerelle prédictive (Palier 7)
 * Présentation éditoriale calme et directement lisible.
 */
(function (global) {
    'use strict';

    /**
     * Génère le HTML du volet philosophique Spinoza / Descartes (Palier 2).
     * @param {typeof global.OriginesComponents.DATA} data
     * @param {typeof global.OriginesComponents.AuthorPortraitCard} helpers
     * @returns {string}
     */
    function buildFoundationsHtml(data, helpers) {
        const { AUTHORS } = data;
        const { renderPortraitMedallion } = helpers;

        return `
            <div class="orig-dialogue-stack">
                <div>
                    <span class="orig-kicker orig-kicker--indigo">Mise en regard · XVII<sup>e</sup> siècle</span>
                    <h4 class="orig-card-heading">Dépasser l’opposition caricaturale entre monisme et dualisme</h4>
                </div>

                <!-- Cartes en miroir Spinoza / Descartes -->
                <div id="origMirrorGrid" class="orig-mirror-grid">
                    <!-- SPINOZA -->
                    <article id="origCardSpinoza" class="orig-philosopher-card orig-philosopher-card--terra">
                        <div class="orig-philosopher-card__head">
                            ${renderPortraitMedallion(AUTHORS.spinoza, {
                                size: 'md',
                                customNote: 'Socle vital · Puissance d’agir (conatus)'
                            })}
                            <span class="orig-pill orig-pill--terra">L’Éthique (1677)</span>
                        </div>
                        <div class="orig-philosopher-card__body">
                            <h5 class="orig-philosopher-card__title">L’affect comme variation de la puissance d’agir</h5>
                            <p>
                                Contre toute séparation en deux substances étrangères, Spinoza conçoit l’<strong>Étendue</strong> (le corps matériel) et la <strong>Pensée</strong> (l’esprit) comme <strong>deux attributs d’une seule et même substance</strong>. Il n’y a ni corps muet ni esprit désincarné : chaque modification corporelle et l’idée de cette modification ne font qu’un seul événement exprimé sous deux registres.
                            </p>
                            <p>
                                Dès lors, un affect n’est ni une simple décharge mécanique ni un jugement abstrait : c’est la variation même de notre effort pour persévérer dans notre être (<em>conatus</em>) ressentie de l’intérieur, un véritable <strong>langage incarné</strong> par lequel l’organisme éprouve ce qui soutient ou entrave sa vitalité.
                            </p>
                            <blockquote class="orig-quote orig-quote--terra">
                                « Par affect, j’entends les affections du corps par lesquelles la puissance d’agir de ce corps même est augmentée ou diminuée, secondée ou réduite, et en même temps les idées de ces affections. »
                                <cite>Baruch Spinoza, <em>Éthique</em> (1677), Partie III, Définition 3</cite>
                            </blockquote>
                        </div>
                    </article>

                    <!-- DESCARTES -->
                    <article id="origCardDescartes" class="orig-philosopher-card orig-philosopher-card--indigo">
                        <div class="orig-philosopher-card__head">
                            ${renderPortraitMedallion(AUTHORS.descartes, {
                                size: 'md',
                                customNote: 'Union substantielle · Admiration primitive'
                            })}
                            <span class="orig-pill orig-pill--indigo">Les Passions de l’âme (1649)</span>
                        </div>
                        <div class="orig-philosopher-card__body">
                            <h5 class="orig-philosopher-card__title">Une théorie de l’union substantielle corps-esprit</h5>
                            <p>
                                Loin de réduire l’humain à un pur intellect flottant hors du corps, le dernier grand traité de Descartes, <em>Les Passions de l’âme</em> (1649), explore minutieusement <strong>l’union substantielle</strong> entre les mouvements physiologiques et les pensées de l’âme. Les passions y jouent un rôle vital d’orientation : elles disposent le corps et l’esprit à vouloir ce que la nature juge utile à notre conservation.
                            </p>
                            <p>
                                Il distingue rigoureusement les passions reçues par l’intermédiaire du corps des «&nbsp;émotions intellectuelles&nbsp;» propres à l’âme, et décrit la mécanique fine par laquelle l’attention, la suspension du jugement et l’habitude permettent à la conscience réflexive de dialoguer avec l’alarme corporelle sans jamais la condamner comme une faute.
                            </p>
                            <blockquote class="orig-quote orig-quote--indigo">
                                « Car nous voyons qu’elles sont toutes bonnes de leur nature, et que nous n’avons rien à éviter que leurs mauvais usages ou leurs excès. »
                                <cite>René Descartes, <em>Les Passions de l’âme</em> (1649), Art. 211</cite>
                            </blockquote>
                        </div>
                    </article>
                </div>

                <!-- Nuance critique de Kambouchner sur « l'erreur de Descartes » (encadré dépliable) -->
                <details class="enc-drawer enc-drawer--method" data-reading-layer="deep">
                    <summary class="enc-drawer__summary">
                        <span class="enc-drawer__meta">
                            <span class="enc-drawer__tag">Nuance historique &middot; Kambouchner (2010, 2018)</span>
                            <span class="enc-drawer__title">Corriger le contresens sur « l’erreur de Descartes »</span>
                        </span>
                        <svg class="enc-drawer__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                    </summary>
                    <div class="enc-drawer__body">
                        <aside class="orig-nuance-box orig-nuance-box--flush" aria-label="Nuance historique de Denis Kambouchner sur l’erreur de Descartes">
                            <div class="orig-nuance-box__portrait">
                                ${renderPortraitMedallion(AUTHORS.kambouchner, {
                                    size: 'md',
                                    customNote: 'Kambouchner (2010, 2018) · Relecture contemporaine de Descartes'
                                })}
                            </div>
                            <div class="orig-nuance-box__body">
                                <p>
                                    En opposant à juste titre la raison incarnée à une cognition désincarnée, Damasio (1994) a popularisé l’expression « l’erreur de Descartes », avant de reconnaître explicitement dans le monisme spinoziste et le <em>conatus</em> l’intuition neurobiologique moderne de l’homéostasie et de la distinction entre émotions corporelles et sentiments conscients (Damasio, 2003). Comme l’ont solidement montré les travaux de <strong>Denis Kambouchner (2010, 2018)</strong>, la critique adressée à Descartes vise toutefois davantage un cliché scolaire ultérieur que le texte des <em>Passions de l’âme</em> (1649), où les passions demeurent les gardiennes corporelles de notre survie et le terreau même de l’attention lucide.
                                </p>
                            </div>
                        </aside>
                    </div>
                </details>

                <!-- Encadré phare sur l'Admiration -->
                <section class="orig-admiration-spotlight" aria-label="Encadré phare sur l’admiration chez Descartes">
                    <div class="orig-admiration-spotlight__badge-row">
                        <span class="orig-kicker orig-kicker--indigo">Descartes (1649), Art. 53, 70 &amp; 71 · Seuil d’étonnement avant toute valence</span>
                    </div>
                    <h4 class="orig-admiration-spotlight__title">L’Admiration primitive : s’arrêter devant la nouveauté avant de juger</h4>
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
                            <h6>Pourquoi cette intuition compte pour la suite</h6>
                            <p>
                                Trois siècles avant les sciences cognitives actuelles, Descartes identifie deux ressorts décisifs de notre vie affective :
                            </p>
                            <ul>
                                <li><strong>La surprise pure</strong> : un signal d’inattendu qui précède l’évaluation agréable ou désagréable.</li>
                                <li><strong>La focalisation de l’attention</strong> : la capacité à suspendre l’impulsion pour observer ce qui diffère de nos attentes avant d’agir.</li>
                            </ul>
                        </div>
                    </div>
                </section>
            </div>
        `;
    }

    /**
     * Génère le HTML du pont prédictif et des passions en mode bayésien (Palier 7).
     * @param {typeof global.OriginesComponents.DATA} data
     * @param {typeof global.OriginesComponents.AuthorPortraitCard} helpers
     * @returns {string}
     */
    function buildPredictiveBridgeHtml(data, helpers) {
        const { AUTHORS, THREE_LEVEL_BRIDGE, BAYESIAN_PASSIONS } = data;
        const { escapeHtml, renderPortraitMedallion } = helpers;

        return `
            <div class="orig-dialogue-stack">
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

                <!-- Encadré 7 : Convergence Freud-Friston (tiroir homogène) -->
                <details class="enc-drawer enc-drawer--clinical" data-reading-layer="deep">
                    <summary class="enc-drawer__summary">
                        <span class="enc-drawer__meta">
                            <span class="enc-drawer__tag">Éclairage clinique &amp; histoire des mots</span>
                            <span class="enc-drawer__title">Du principe de constance à l&rsquo;&eacute;nergie libre : une convergence contemporaine</span>
                        </span>
                        <svg class="enc-drawer__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>
                    </summary>
                    <div class="enc-drawer__body">
                        <article class="p-genealogy-card p-genealogy-card--flush p-genealogy-card--warm" aria-label="Du principe de constance à l'énergie libre">
                            <div class="p-genealogy-card__meta">
                                <span class="p-genealogy-card__kicker">S. FREUD (1895) &middot; CARHART-HARRIS &amp; FRISTON (2010) &middot; SOLMS &amp; FRISTON (2018)</span>
                            </div>
                            <p class="p-genealogy-card__subtitle">Comment le traitement pr&eacute;dictif prolonge l&rsquo;intuition hom&eacute;ostatique de la psychologie dynamique</p>
                            <div class="p-genealogy-card__body">
                                <p>L&rsquo;architecture pr&eacute;dictive du Chapitre&nbsp;8 s&rsquo;inscrit dans une convergence remarquable entre neurosciences computationnelles et histoire de la psychologie dynamique. D&egrave;s son <em>Esquisse d&rsquo;une psychologie scientifique</em>, S.&nbsp;Freud (1895/1950) proposait de lire le psychisme comme un syst&egrave;me soumis &agrave; un <em>principe de constance</em> cherchant &agrave; r&eacute;sorber l&rsquo;exc&egrave;s de tension interne. Plus d&rsquo;un si&egrave;cle plus tard, Carhart-Harris et Friston (2010) ont mis en correspondance la distinction classique entre processus primaires (r&eacute;activit&eacute; spontan&eacute;e) et processus secondaires (r&eacute;gulation par l&rsquo;&eacute;preuve de r&eacute;alit&eacute;) avec l&rsquo;organisation hi&eacute;rarchique du cerveau pr&eacute;dictif qui minimise l&rsquo;&eacute;nergie libre (Friston, 2010). Prolongeant cette synth&egrave;se, Solms et Friston (2018) puis Solms (2021) soulignent que la conscience &eacute;l&eacute;mentaire &eacute;merge sous la forme d&rsquo;un <strong>ressenti affectif int&eacute;roceptif</strong> mesurant la variation d&rsquo;incertitude hom&eacute;ostatique.</p>
                                <p><strong>Apport pour le parcours&nbsp;:</strong> cette passerelle enrichit la g&eacute;n&eacute;alogie &laquo;&nbsp;Spinoza &rarr; Damasio &rarr; Friston&nbsp;&raquo; en montrant comment l&rsquo;intuition clinique d&rsquo;une dynamique &eacute;nerg&eacute;tique et la notion de <em>sch&eacute;mas r&eacute;p&eacute;titifs</em> rejoignent naturellement la mod&eacute;lisation contemporaine des attracteurs affectifs durables (<a href="#palier-8-cartograffect" class="underline">mis en perspective au Chapitre&nbsp;9</a>).</p>
                            </div>
                        </article>
                    </div>
                </details>

                <!-- Grille éditoriale 2×2 statique des passions primitives en mode bayésien -->
                <div class="orig-bayesian-section" aria-labelledby="orig-bayesian-heading">
                    <div class="orig-bayesian-header">
                        <div>
                            <span class="orig-kicker orig-kicker--indigo">Traduction conceptuelle</span>
                            <h4 id="orig-bayesian-heading" class="orig-card-heading">Les passions primitives en mode bayésien</h4>
                            <p class="orig-bayesian-sub">Chaque passion cartésienne (vue au Chapitre 2) trouve un équivalent fonctionnel précis dans le Traitement Prédictif.</p>
                        </div>
                    </div>

                    <div class="orig-bayesian-static-grid">
                        ${BAYESIAN_PASSIONS.map((card) => `
                            <article class="orig-bayesian-static-card">
                                <div class="orig-bayesian-static-card__head">
                                    <h5 class="orig-bayesian-static-card__title">${escapeHtml(card.title)}</h5>
                                    <span class="orig-bayesian-static-card__ref">${escapeHtml(card.articles)}</span>
                                </div>
                                <div class="orig-bayesian-static-card__tag">${escapeHtml(card.bayesianTag)}</div>
                                <p><strong>Lecture philosophique (1649) :</strong> ${escapeHtml(card.cartesianText)}</p>
                                <p><strong>Lecture en Traitement Prédictif :</strong> ${escapeHtml(card.predictiveReading)}</p>
                            </article>
                        `).join('')}
                    </div>
                </div>

                <!-- Paragraphe de synthèse -->
                <div class="orig-synthesis-banner">
                    <span class="orig-kicker orig-kicker--emerald">Synthèse · Pourquoi nos émotions ne sont pas des anomalies</span>
                    <h4 class="orig-synthesis-banner__title">De l’intuition philosophique à l’inférence active</h4>
                    <p>
                        Réunis sans caricature, Spinoza et Descartes livrent les deux versants d’une même évidence biologique et cognitive. Avec <strong>Spinoza</strong> (et sa descendance chez Damasio et Friston), nous comprenons pourquoi un corps vivant ne peut maintenir son existence sans éprouver de l’intérieur les variations de sa puissance d’agir : l’affect est le pouls même du vivant en dialogue avec le monde. Avec <strong>Descartes</strong> (relu par Kambouchner), nous découvrons comment cette réactivité vitale s’articule à une architecture attentionnelle fine, capable de suspendre l’impulsion dans l’étonnement, d’ajuster la précision des attentes et de réorienter la volonté.
                    </p>
                </div>
            </div>
        `;
    }

    /**
     * Monte uniquement les fondations philosophiques Spinoza / Descartes (Palier 2).
     * @param {HTMLElement | null} rootEl
     */
    function mountPhilosophicalFoundations(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        rootEl.innerHTML = buildFoundationsHtml(comps.DATA, comps.AuthorPortraitCard);
    }

    /**
     * Monte uniquement le pont à 3 niveaux et les passions bayésiennes (Palier 7).
     * @param {HTMLElement | null} rootEl
     */
    function mountPredictiveBridge(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        rootEl.innerHTML = buildPredictiveBridgeHtml(comps.DATA, comps.AuthorPortraitCard);
    }

    /**
     * Monte les deux volets combinés (compatibilité ascendante).
     * @param {HTMLElement | null} rootEl
     */
    function mount(rootEl) {
        if (!rootEl) return;
        const comps = global.OriginesComponents;
        rootEl.innerHTML = `
            <div class="orig-dialogue-stack">
                ${buildFoundationsHtml(comps.DATA, comps.AuthorPortraitCard)}
                ${buildPredictiveBridgeHtml(comps.DATA, comps.AuthorPortraitCard)}
            </div>
        `;
    }

    global.OriginesComponents = global.OriginesComponents || {};
    global.OriginesComponents.CartesianBayesianCards = {
        mount,
        mountPhilosophicalFoundations,
        mountPredictiveBridge
    };
})(window);
