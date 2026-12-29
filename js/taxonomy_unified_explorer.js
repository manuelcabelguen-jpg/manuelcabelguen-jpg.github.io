/**
 * CARTOGRAFFECT : Explorateur Unifié 2D & 3D à 5 Couches (Z=0..5)
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Fonctionnalités :
 *   - Carte 2D haute résolution pleine largeur (width: 100%, min-height: 75vh, fond #ffffff)
 *   - Vue 3D interactive (pyramide inversée Z=0..5 sur Canvas HiDPI, zéro dépendance CDN)
 *   - Bascule instantanée 2D / 3D / 2D + 3D synchronisée sur le même état sélectionné
 *   - Barre unique supérieure : couches (Total, Z=1..5), mode de vue + recherche d'état
 *   - Ligne unique inférieure : État sélectionné ↔ Opposé exact
 */
(function () {
    'use strict';

    const isEn = () => Boolean(window.CartograffectI18n && window.CartograffectI18n.getLang() === 'en');
    const prefersReducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const BG_HEX = '#ffffff';

    function normText(s) {
        return String(s || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    function escapeHtml(text) {
        return String(text || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    function bootTaxonomy() {
        const TB = window.CartograffectTableau1b;
        if (!TB) return;

        const dataset = TB.buildDataset('B'); // 246 états (5 couches Z=0..5, Voie B active)
        let selectedNode = dataset.byLabel.get('colère') || dataset.nodes[0];

        const STATE = {
            layer: 'all', // 'all' (Total) | '1' | '2' | '3' | '4' | '5'
            density: 'canon86', // 'canon86' | 'extended246'
            viewMode: '2d', // '2d' | '3d' | 'split'
            hoveredId: null,
            hoveredIds: [],
            cam2d: { zoom: 1.0, panX: 0, panY: 0 },
            cam3d: { yaw: -0.68, pitch: 0.44, zoom: 1.0, autoRotate: false },
            isolateLayer3d: false,
            screenPts2d: [],
            screenPts3d: [],
            raf3dId: null,
            lastAutoTs: 0,
            dropdownOpen: false,
            dropdownActiveIdx: -1,
            trajectory: {
                active: false,
                id: null,
                stepIdx: -1,
                segmentProgress: 1,
                steps: [],
                nodeIds: [],
                color: '#be185d',
                timerId: null,
                rafId: null
            }
        };

        const CLINICAL_TRAJECTORIES = {
            slow_escalation: {
                id: 'slow_escalation',
                title_fr: 'Escalade lente',
                title_en: 'Slow escalation',
                color: '#d97706',
                stepMs: 1350,
                steps: [
                    { label: 'Surprise', from: null },
                    { label: 'Dégoût', from: 'Surprise' },
                    { label: 'Écœurement', from: 'Dégoût' },
                    { label: 'Honte', from: 'Écœurement' },
                    { label: 'Désespoir', from: 'Honte' }
                ]
            },
            traumatic_breach: {
                id: 'traumatic_breach',
                title_fr: 'Effraction traumatique (cascade rapide ΔZ = +1)',
                title_en: 'Traumatic breach (rapid ΔZ = +1 cascade)',
                color: '#e11d48',
                stepMs: 650,
                steps: [
                    { label: 'Surprise', from: null },
                    { label: 'Peur', from: 'Surprise' },
                    { label: 'Effroi', from: 'Peur' },
                    { label: 'Défiance', from: 'Effroi' },
                    { label: 'Tourment', from: 'Défiance' },
                    { label: 'Impuissance', from: 'Défiance', branch: true }
                ]
            }
        };

        function isCanonicalNode(n) {
            return Boolean(n && (n.kind === 'CENTRE' || n.kind === 'CANON86'));
        }

        function isTrajectoryNode(n) {
            return Boolean(n && STATE.trajectory.active && STATE.trajectory.nodeIds.includes(n.id));
        }

        function isVisibleInDensity(n) {
            if (!n) return false;
            return STATE.density === 'extended246' || isCanonicalNode(n) || isTrajectoryNode(n);
        }

        function getNodeColor(n) {
            if (!n) return '#7c3aed';
            const fm = TB.FAMILY_META[n.family];
            return fm ? fm.color : '#7c3aed';
        }

        function findNodeByName(name) {
            if (!name) return null;
            return dataset.byLabel.get(String(name).trim().toLowerCase()) || null;
        }

        function isVisibleInLayer(n) {
            if (!isVisibleInDensity(n)) return false;
            if (STATE.layer === 'all') return true;
            return String(n.z) === STATE.layer;
        }

        // ===================== STRATA CARDS (§7.2) =====================
        function renderStrataCards() {
            const strataGrid = document.getElementById('strataCardsGrid');
            if (!strataGrid) return;
            const en = isEn();
            strataGrid.innerHTML = '';

            TB.STRATA_META.forEach((st) => {
                const countZ = dataset.nodes.filter((n) => n.z === st.z).length;
                const name = en ? st.name_en : st.name_fr;
                const op = en ? st.operator_en : st.operator_fr;
                const desc = en ? st.desc_en : st.desc_fr;
                const stLbl = en ? st.status_label_en : st.status_label_fr;
                const stateWord = en ? `state${countZ > 1 ? 's' : ''}` : `état${countZ > 1 ? 's' : ''}`;
                const badgeCls = st.status === 'fondation_canonique'
                    ? 'bg-emerald-950/70 text-emerald-300 border-emerald-500/35'
                    : 'bg-pink-950/70 text-pink-300 border-pink-500/30';

                const card = document.createElement('button');
                card.type = 'button';
                card.id = `strate-${st.z}`;
                card.className = 'text-left p-4 rounded-2xl bg-cosmic-850 hover:bg-slate-800/80 border border-slate-800 hover:border-pink-500/40 transition-all space-y-2 cursor-pointer';
                card.innerHTML = `
                    <div class="flex items-center justify-between gap-2">
                        <span class="text-xs font-mono font-bold px-2 py-0.5 rounded bg-pink-950/70 text-pink-300 border border-pink-500/30">Z = ${st.z}</span>
                        <span class="text-[11px] font-mono text-slate-400">R=${st.radius_l1} &bull; ${countZ} ${stateWord}</span>
                    </div>
                    <div class="text-sm font-bold text-white">${name}</div>
                    <div class="flex flex-wrap items-center gap-1.5">
                        <span class="text-[11px] font-mono text-purple-300">${en ? 'Op.:' : 'Op. :'} ${op}</span>
                        <span class="text-[9px] font-mono px-1.5 py-0.5 rounded border ${badgeCls}">${stLbl}</span>
                    </div>
                    <p class="text-xs text-slate-400 leading-relaxed">${desc}</p>
                `;
                card.addEventListener('click', () => {
                    const targetLayer = st.z === 0 ? 'all' : String(st.z);
                    setLayerFilter(targetLayer);
                    const opNode = findNodeByName(st.operator_fr);
                    if (opNode) handleEmotionSelect(opNode);
                    const targetEl = document.getElementById('carte-interactive');
                    if (targetEl) targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
                });
                strataGrid.appendChild(card);
            });
        }

        // ===================== TOP BAR: LAYERS & SEARCH SELECTOR =====================
        function setLayerFilter(layerVal) {
            STATE.layer = layerVal || 'all';
            STATE.cam2d = { zoom: 1.0, panX: 0, panY: 0 };

            document.querySelectorAll('#layerPillsBar .layer-tab-btn').forEach((btn) => {
                const act = btn.dataset.z === STATE.layer;
                btn.classList.toggle('active', act);
                btn.setAttribute('aria-selected', String(act));
            });

            // Keep selected node inside visible layer & density
            if (!isVisibleInLayer(selectedNode)) {
                const pool = dataset.nodes.filter(isVisibleInLayer);
                const pref = pool.find((n) => n.kind !== 'CENTRE') || pool[0];
                if (pref) selectedNode = pref;
            }

            updateBottomStatusBar();
            drawActiveViews();
        }

        function setDensityMode(mode, opts) {
            const next = (mode === 'extended246' || mode === 'extended198') ? 'extended246' : 'canon86';
            STATE.density = next;
            document.querySelectorAll('#densityModeBar .density-mode-btn').forEach((btn) => {
                const act = btn.dataset.density === next;
                btn.classList.toggle('active', act);
                btn.setAttribute('aria-pressed', String(act));
            });

            if (next === 'canon86' && selectedNode && !isVisibleInDensity(selectedNode)) {
                const fallback = (STATE.layer === 'all' ? findNodeByName('Colère') : null)
                    || dataset.nodes.find((n) => isVisibleInLayer(n) && n.kind !== 'CENTRE')
                    || dataset.nodes.find(isVisibleInLayer);
                if (fallback) selectedNode = fallback;
            }

            updateBottomStatusBar();
            if (!opts || !opts.skipRedraw) drawActiveViews();
        }

        function getFilteredSearchList(query) {
            const q = normText(query);
            if (!q) return dataset.nodes;
            const starts = [];
            const includes = [];
            for (const n of dataset.nodes) {
                const nl = normText(n.label);
                if (nl.startsWith(q)) starts.push(n);
                else if (nl.includes(q)) includes.push(n);
            }
            return [...starts, ...includes];
        }

        function renderSearchDropdown(items) {
            const dd = document.getElementById('emotionSearchDropdown');
            const input = document.getElementById('emotionSearchInput');
            if (!dd || !input) return;

            dd.innerHTML = '';
            if (!items.length) {
                const empty = document.createElement('div');
                empty.className = 'px-3 py-2 text-xs text-slate-400 font-mono';
                empty.textContent = isEn() ? 'No matching state' : 'Aucun état trouvé';
                dd.appendChild(empty);
                return;
            }

            const slice = items.slice(0, 246);
            slice.forEach((n, idx) => {
                const glyph = (n.kind === 'CENTRE' || n.kind === 'CANON86') ? '●' : (n.kind === 'DYAD_T' ? '◆' : '■');
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.role = 'option';
                btn.className = `state-search-option ${idx === STATE.dropdownActiveIdx ? 'active' : ''}`;
                btn.innerHTML = `
                    <span class="inline-flex items-center gap-2 min-w-0">
                        <span class="text-[10px] shrink-0" style="color:${getNodeColor(n)}" aria-hidden="true">${glyph}</span>
                        <span class="font-medium truncate">${n.label}</span>
                    </span>
                    <span class="text-[10px] font-mono text-slate-400 shrink-0">(${n.xFrac}, ${n.yFrac}, Z=${n.z}) ↔ ${n.partnerLabel}</span>
                `;
                btn.addEventListener('mousedown', (e) => {
                    e.preventDefault();
                    closeSearchDropdown();
                    handleEmotionSelect(n);
                });
                dd.appendChild(btn);
            });
        }

        function openSearchDropdown(showAll) {
            const dd = document.getElementById('emotionSearchDropdown');
            const input = document.getElementById('emotionSearchInput');
            if (!dd || !input) return;
            STATE.dropdownOpen = true;
            STATE.dropdownActiveIdx = -1;
            const list = getFilteredSearchList(showAll ? '' : input.value);
            renderSearchDropdown(list);
            dd.classList.remove('hidden');
            input.setAttribute('aria-expanded', 'true');
        }

        function closeSearchDropdown() {
            const dd = document.getElementById('emotionSearchDropdown');
            const input = document.getElementById('emotionSearchInput');
            if (!dd || !input) return;
            STATE.dropdownOpen = false;
            STATE.dropdownActiveIdx = -1;
            dd.classList.add('hidden');
            input.setAttribute('aria-expanded', 'false');
        }

        // ===================== BOTTOM SINGLE LINE =====================
        function updateTrajectoryStatusChip() {
            const chip = document.getElementById('barTrajectoryChip');
            const textEl = document.getElementById('barTrajectoryText');
            const resetBtn = document.getElementById('btnResetTrajectory');
            const slowBtn = document.getElementById('btnAnimSlowEscalation');
            const breachBtn = document.getElementById('btnAnimTraumaticBreach');

            if (resetBtn) resetBtn.disabled = !STATE.trajectory.active;
            if (slowBtn) slowBtn.classList.toggle('is-active', STATE.trajectory.active && STATE.trajectory.id === 'slow_escalation');
            if (breachBtn) breachBtn.classList.toggle('is-active', STATE.trajectory.active && STATE.trajectory.id === 'traumatic_breach');

            if (!chip || !textEl) return;
            if (!STATE.trajectory.active || STATE.trajectory.stepIdx < 0) {
                chip.classList.add('hidden');
                textEl.textContent = '';
                return;
            }
            const spec = CLINICAL_TRAJECTORIES[STATE.trajectory.id];
            const en = isEn();
            const title = spec ? (en ? spec.title_en : spec.title_fr) : '';
            const cur = STATE.trajectory.steps[STATE.trajectory.stepIdx];
            const total = STATE.trajectory.steps.length;
            const stepWord = en ? 'Step' : 'Étape';
            const n = cur ? cur.node : null;
            textEl.textContent = n
                ? `${title} · ${stepWord} ${STATE.trajectory.stepIdx + 1}/${total} : ${n.label} (${n.xFrac}, ${n.yFrac}, Z=${n.z})`
                : `${title} · ${stepWord} ${STATE.trajectory.stepIdx + 1}/${total}`;
            chip.classList.remove('hidden');
        }

        function updateBottomStatusBar() {
            const selTextEl = document.getElementById('barSelectedText');
            const selDotEl = document.getElementById('barSelectedDot');
            const oppBtn = document.getElementById('barOppositeBtn');
            const oppTextEl = document.getElementById('barOppositeText');
            const oppDotEl = document.getElementById('barOppositeDot');
            if (!selectedNode) return;

            const en = isEn();
            const ant = dataset.nodes[selectedNode.partnerId];
            if (selTextEl) selTextEl.textContent = `${selectedNode.label} (${selectedNode.xFrac}, ${selectedNode.yFrac}, Z=${selectedNode.z})`;
            if (selDotEl) selDotEl.style.backgroundColor = getNodeColor(selectedNode);

            if (oppBtn && oppTextEl && oppDotEl) {
                if (ant && selectedNode.kind !== 'CENTRE' && ant.id !== selectedNode.id) {
                    oppBtn.disabled = false;
                    oppDotEl.style.backgroundColor = getNodeColor(ant);
                    oppTextEl.textContent = `${ant.label} (${ant.xFrac}, ${ant.yFrac}, Z=${ant.z})`;
                    oppBtn.onclick = () => handleEmotionSelect(ant);
                } else {
                    oppBtn.disabled = true;
                    oppDotEl.style.backgroundColor = getNodeColor(selectedNode);
                    oppTextEl.textContent = en ? 'Central operator (fixed point)' : 'Opérateur central (point fixe)';
                    oppBtn.onclick = null;
                }
            }
            updateTrajectoryStatusChip();
        }

        // ===================== MARKER PRIMITIVE =====================
        function drawMarker(ctx, x, y, kind, r, fill, stroke, lineW) {
            ctx.save();
            ctx.fillStyle = fill;
            ctx.strokeStyle = stroke;
            ctx.lineWidth = lineW || 1.4;
            ctx.beginPath();
            if (kind === 'CENTRE') {
                ctx.arc(x, y, r * 1.15, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
                ctx.beginPath();
                ctx.arc(x, y, r * 0.52, 0, Math.PI * 2);
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.1;
                ctx.stroke();
            } else if (kind === 'CANON86') {
                ctx.arc(x, y, r, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            } else if (kind === 'DYAD_T') {
                ctx.moveTo(x, y - r * 1.18);
                ctx.lineTo(x + r * 1.18, y);
                ctx.lineTo(x, y + r * 1.18);
                ctx.lineTo(x - r * 1.18, y);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            } else {
                const s = r * 0.92;
                ctx.rect(x - s, y - s, s * 2, s * 2);
                ctx.fill();
                ctx.stroke();
            }
            ctx.restore();
        }

        function drawHaloText(ctx, text, x, y, font, fillColor, align, baseline, haloWidth) {
            ctx.save();
            ctx.font = font;
            ctx.textAlign = align || 'center';
            ctx.textBaseline = baseline || 'middle';
            ctx.lineJoin = 'round';
            ctx.miterLimit = 2;
            ctx.lineWidth = haloWidth || 5;
            ctx.strokeStyle = BG_HEX;
            ctx.strokeText(text, x, y);
            ctx.fillStyle = fillColor;
            ctx.fillText(text, x, y);
            ctx.restore();
        }

        // ===================== 2D FULL-WIDTH MAP ENGINE =====================
        const canvas2d = document.getElementById('canvas2d');
        const tooltipEl = document.getElementById('tooltip2D');

        function resolve1D(items, minGap, minY, maxY) {
            if (items.length <= 1) return;
            items.sort((a, b) => a.ty - b.ty);
            const span = Math.max(1, maxY - minY);
            const heights = items.map((it) => it.boxH || minGap);
            let totalReq = -heights[heights.length - 1] * 0.5;
            for (let i = 0; i < heights.length; i++) {
                totalReq += i === 0 ? heights[0] * 0.5 : (heights[i - 1] * 0.5 + heights[i] * 0.5 + 1.5);
            }
            const compress = totalReq > span ? span / totalReq : 1.0;
            const reqGap = (i) => Math.max(
                Math.min(minGap, Math.max(6, span / (items.length - 1))),
                ((heights[i - 1] + heights[i]) * 0.5 + 1.5) * compress
            );
            for (let i = 1; i < items.length; i++) {
                const g = reqGap(i);
                if (items[i].ty - items[i - 1].ty < g) {
                    items[i].ty = items[i - 1].ty + g;
                }
            }
            if (items[items.length - 1].ty > maxY) {
                items[items.length - 1].ty = maxY;
                for (let i = items.length - 2; i >= 0; i--) {
                    const g = reqGap(i + 1);
                    if (items[i + 1].ty - items[i].ty < g) {
                        items[i].ty = items[i + 1].ty - g;
                    }
                }
            }
            if (items[0].ty < minY) {
                items[0].ty = minY;
                for (let i = 1; i < items.length; i++) {
                    const g = reqGap(i);
                    if (items[i].ty - items[i - 1].ty < g) {
                        items[i].ty = items[i - 1].ty + g;
                    }
                }
            }
        }

        function draw2D() {
            if (!canvas2d) return;
            const rect = canvas2d.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const targetW = Math.round(rect.width * dpr);
            const targetH = Math.round(rect.height * dpr);
            if (canvas2d.width !== targetW || canvas2d.height !== targetH) {
                canvas2d.width = targetW;
                canvas2d.height = targetH;
            }
            const ctx = canvas2d.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const en = isEn();
            const W = rect.width;
            const H = rect.height;

            // Background #ffffff
            ctx.fillStyle = BG_HEX;
            ctx.fillRect(0, 0, W, H);

            const zActive = STATE.layer === 'all' ? 5 : Math.max(2, Number(STATE.layer));
            const maxR = Math.max(2, 2 * zActive - 2);

            // Reserve outer space so all external labels & axis titles fit cleanly around the outer diamond
            const isMobile = W < 640;
            const padX = isMobile ? Math.max(76, W * 0.20) : Math.min(220, Math.max(175, W * 0.165));
            const padY = isMobile ? Math.max(46, H * 0.09) : Math.min(54, Math.max(46, H * 0.068));
            const availR = Math.max(70, Math.min((W - padX * 2) * 0.5, (H - padY * 2) * 0.5));
            const baseScale = availR / maxR;
            const scale = baseScale * STATE.cam2d.zoom;
            const cx = W / 2 + STATE.cam2d.panX;
            const cy = H / 2 + STATE.cam2d.panY;
            // D4-invariant radial visual expansion of central core (Z=0..2) in Total mode (zero math coordinate mutation)
            const mapVisualRadius = (r) => {
                if (STATE.layer !== 'all' || r <= 0 || maxR <= 0) return r;
                return maxR * Math.pow(r / maxR, 0.78);
            };
            const to2D = (x, y) => {
                const r = Math.abs(x) + Math.abs(y);
                if (STATE.layer !== 'all' || r === 0) return [cx + x * scale, cy - y * scale];
                const factor = mapVisualRadius(r) / r;
                return [cx + x * factor * scale, cy - y * factor * scale];
            };
            const zBoost = Math.min(1.35, Math.pow(Math.max(1, STATE.cam2d.zoom), 0.3));
            const zoomBadge = document.getElementById('zoomLevel2dBadge');
            if (zoomBadge) zoomBadge.textContent = `${Math.round(STATE.cam2d.zoom * 100)}%`;

            // Uniform subtle paper tint inside the outer L1 diamond (NO quadrants)
            ctx.save();
            ctx.beginPath();
            [[maxR, 0], [0, maxR], [-maxR, 0], [0, -maxR]].forEach(([px, py], i) => {
                const [sx, sy] = to2D(px, py);
                if (i === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            });
            ctx.closePath();
            ctx.fillStyle = 'rgba(241, 245, 249, 0.55)';
            ctx.fill();
            ctx.restore();

            // Concentric L1 diamonds (Z=2..5 in Total; radial rings 1/4..1 when Z=3..5; R=2 when Z=1..2)
            const isSingleHighZ = STATE.layer !== 'all' && Number(STATE.layer) >= 3;
            const radii = STATE.layer === 'all'
                ? [2, 4, 6, 8]
                : (isSingleHighZ ? [0.25 * maxR, 0.5 * maxR, 0.75 * maxR, maxR] : [maxR]);

            radii.forEach((r, idx) => {
                ctx.save();
                ctx.beginPath();
                [[r, 0], [0, r], [-r, 0], [0, -r]].forEach(([px, py], i) => {
                    const [sx, sy] = to2D(px, py);
                    if (i === 0) ctx.moveTo(sx, sy);
                    else ctx.lineTo(sx, sy);
                });
                ctx.closePath();
                const isOuter = idx === radii.length - 1;
                ctx.strokeStyle = isOuter ? 'rgba(124, 58, 237, 0.55)' : 'rgba(148, 163, 184, 0.36)';
                ctx.lineWidth = isOuter ? 1.6 : 1;
                if (!isOuter) ctx.setLineDash([4, 4]);
                ctx.stroke();
                ctx.restore();

                const [topX, topY] = to2D(0, r);
                const lbl = STATE.layer === 'all'
                    ? `Z=${idx + 2}`
                    : (isSingleHighZ ? ['¼', '½', '¾', `Z=${STATE.layer}`][idx] : `Z=${STATE.layer}`);
                const ringFont = '600 8.5px "JetBrains Mono", monospace';
                drawHaloText(ctx, lbl, topX, topY + 11, ringFont, '#64748b', 'center', 'top', 4);
            });

            // Subtle diagonal guides
            ctx.save();
            for (const [dx, dy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
                const k = maxR / 2;
                const [sx, sy] = to2D(dx * k, dy * k);
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(sx, sy);
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
                ctx.lineWidth = 1;
                ctx.stroke();
            }
            ctx.restore();

            // Principal axes X and Y
            const [tipLeftX, tipLeftY] = to2D(-maxR, 0);
            const [tipRightX, tipRightY] = to2D(maxR, 0);
            const [tipTopX, tipTopY] = to2D(0, maxR);
            const [tipBottomX, tipBottomY] = to2D(0, -maxR);

            ctx.save();
            ctx.strokeStyle = 'rgba(71, 85, 105, 0.48)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(tipLeftX - 10, tipLeftY);
            ctx.lineTo(tipRightX + 10, tipRightY);
            ctx.moveTo(tipBottomX, tipBottomY + 10);
            ctx.lineTo(tipTopX, tipTopY - 10);
            ctx.stroke();
            ctx.restore();

            const visibleNodes = dataset.nodes.filter(isVisibleInLayer);
            const sel = selectedNode;
            const ant = sel ? dataset.nodes[sel.partnerId] : null;
            const selVisible = sel && isVisibleInLayer(sel);
            const antVisible = ant && isVisibleInLayer(ant);

            // Connecting chord between selected state and its exact opposite
            if (selVisible && antVisible && sel.kind !== 'CENTRE' && ant.id !== sel.id) {
                const [x1, y1] = to2D(sel.x, sel.y);
                const [x2, y2] = to2D(ant.x, ant.y);
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.strokeStyle = '#d97706';
                ctx.lineWidth = 2.6;
                ctx.setLineDash([7, 5]);
                ctx.stroke();
                ctx.restore();
            }

            // Clinical trajectory animated arrows (§7.3)
            drawTrajectoryOverlay2D(ctx, to2D);

            // Draw nodes
            STATE.screenPts2d = [];
            const drawOrder = [...visibleNodes].sort((a, b) => {
                const rank = (n) => {
                    if (sel && n.id === sel.id) return 4;
                    if (ant && n.id === ant.id) return 3;
                    if (STATE.hoveredId === n.id || STATE.hoveredIds.includes(n.id)) return 2;
                    return n.kind === 'CANON86' ? 1 : 0;
                };
                return rank(a) - rank(b);
            });

            for (const n of drawOrder) {
                const [sx, sy] = to2D(n.x, n.y);
                const isSel = sel && n.id === sel.id;
                const isAnt = ant && n.id === ant.id && (!sel || n.id !== sel.id);
                const isHov = STATE.hoveredId === n.id || STATE.hoveredIds.includes(n.id);
                const col = getNodeColor(n);
                const baseR = n.kind === 'CANON86' ? 5.6 : (n.kind === 'CENTRE' ? 6.0 : 4.5);
                const r = (isSel || isAnt) ? baseR + 2.0 : baseR;

                if (isSel) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 9, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(190, 24, 93, 0.16)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5.5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#0f172a';
                    ctx.lineWidth = 2.4;
                    ctx.stroke();
                    ctx.restore();
                } else if (isAnt) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 8, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#d97706';
                    ctx.lineWidth = 2.2;
                    ctx.stroke();
                    ctx.restore();
                } else if (isHov) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#be185d';
                    ctx.lineWidth = 1.8;
                    ctx.stroke();
                    ctx.restore();
                }

                drawMarker(ctx, sx, sy, n.kind, r, col, BG_HEX, 1.35);
                STATE.screenPts2d.push({ id: n.id, sx, sy, r: r + 5 });
            }

            // ===================== FULL-COVERAGE LABEL PLACEMENT (100% OF POINTS) =====================
            // Group visible nodes by exact (x, y) coordinate so co-located points in Total mode stack cleanly
            const coordGroups = new Map();
            for (const n of visibleNodes) {
                const key = `${n.x.toFixed(4)},${n.y.toFixed(4)}`;
                if (!coordGroups.has(key)) coordGroups.set(key, []);
                coordGroups.get(key).push(n);
            }

            const placedLabels = [];
            const rightOuter = [];
            const leftOuter = [];
            const ringCorridors = new Map();
            const fScale = isMobile ? 0.78 : 1.0;
            const showSecondarySublabels = STATE.cam2d.zoom >= 1.30;

            for (const [, arr] of coordGroups) {
                arr.sort((a, b) => a.z - b.z);
                const rep = arr[0];
                const [sx, sy] = to2D(rep.x, rep.y);
                const l1 = Math.round((Math.abs(rep.x) + Math.abs(rep.y)) * 100) / 100;

                // Determine if any node in this group is highlighted (selected > opposite > hover)
                let keyRole = null;
                let keyNode = null;
                if (selVisible && sel && arr.some((n) => n.id === sel.id)) {
                    keyRole = 'selected';
                    keyNode = sel;
                } else if (antVisible && ant && arr.some((n) => n.id === ant.id)) {
                    keyRole = 'opposite';
                    keyNode = ant;
                } else if (STATE.hoveredId != null && arr.some((n) => n.id === STATE.hoveredId || STATE.hoveredIds.includes(n.id))) {
                    keyRole = 'hover';
                    keyNode = arr.find((n) => n.id === STATE.hoveredId || STATE.hoveredIds.includes(n.id)) || arr[0];
                }

                if (rep.x === 0 && rep.y === 0) {
                    const lines = arr.length > 1
                        ? [
                            { text: `${arr[0].label} · ${arr[1].label}`, nodes: [arr[0], arr[1]] },
                            { text: `${arr[2].label} · ${arr[3].label}`, nodes: [arr[2], arr[3]] },
                            { text: `${arr[4].label} · ${arr[5].label}`, nodes: [arr[4], arr[5]] }
                        ]
                        : [{ text: rep.label, nodes: [rep] }];
                    const fs = (arr.length > 1 ? 7.0 : 10.5) * fScale * zBoost;
                    placedLabels.push({
                        lines, arr, keyRole, keyNode, rep,
                        sx, sy, tx: sx, ty: arr.length > 1 ? sy + 24 : sy + 16,
                        align: 'center', fs, leader: false, isCentralBlock: arr.length > 1
                    });
                    continue;
                }

                const visibleLinesArr = (arr.length > 1 && !showSecondarySublabels && !keyRole)
                    ? arr.filter((a, idx) => idx === 0 || isTrajectoryNode(a))
                    : arr;
                const lines = visibleLinesArr.map((a) => ({ text: a.label, nodes: [a] }));
                const isOuter = Math.abs(l1 - maxR) < 0.05;

                if (isOuter) {
                    const baseFs = (isMobile ? 7.5 : (STATE.layer === 'all' ? 9.2 : 10.5)) * zBoost;
                    const boxH = lines.length * baseFs * 1.15;
                    if (Math.abs(rep.x) < 1e-6) {
                        const top = rep.y > 0;
                        placedLabels.push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx, ty: sy + (top ? -15 : 16),
                            align: 'center', fs: baseFs, leader: false
                        });
                    } else if (rep.x > 0) {
                        rightOuter.push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx + 20, ty: sy,
                            align: 'left', fs: baseFs, boxH, leader: true
                        });
                    } else {
                        leftOuter.push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx - 20, ty: sy,
                            align: 'right', fs: baseFs, boxH, leader: true
                        });
                    }
                } else if (STATE.layer !== 'all') {
                    // Single stratum interior ring (max 8 points on 0.5 * R): ample room beside each point
                    const fs = (isMobile ? 7.5 : 10.0) * zBoost;
                    const align = rep.x > 0.1 ? 'left' : (rep.x < -0.1 ? 'right' : 'center');
                    const dx = rep.x > 0.1 ? 10 : (rep.x < -0.1 ? -10 : 0);
                    const dy = rep.x === 0 ? (rep.y > 0 ? -13 : 14) : (rep.y > 0 ? -8 : 10);
                    placedLabels.push({
                        lines, arr, keyRole, keyNode, rep,
                        sx, sy, tx: sx + dx, ty: sy + dy,
                        align, fs, leader: false
                    });
                } else {
                    // Total mode interior rings (R = 2, 3, 4, 6)
                    if (Math.abs(rep.x) < 1e-6) {
                        const top = rep.y > 0;
                        if (l1 === 3 && top) {
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx + 8, ty: sy,
                                align: 'left', fs: 7.5 * fScale * zBoost, leader: false
                            });
                        } else {
                            const dy = top ? (l1 === 2 ? -14 : -13) : (l1 === 2 ? 15 : 14);
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx, ty: sy + dy,
                                align: 'center', fs: (l1 >= 4 ? 7.6 : 7.8) * fScale * zBoost, leader: false
                            });
                        }
                    } else if (Math.abs(rep.y) < 1e-6) {
                        const right = rep.x > 0;
                        if (l1 === 6) {
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx + (right ? 8 : -8), ty: sy - 11,
                                align: right ? 'left' : 'right',
                                fs: 7.4 * fScale * zBoost, leader: false
                            });
                        } else if (l1 === 4) {
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx + (right ? 8 : -8), ty: sy - 11,
                                align: right ? 'left' : 'right',
                                fs: 7.3 * fScale * zBoost, leader: false
                            });
                        } else if (l1 === 3) {
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx, ty: sy - 13,
                                align: 'center', fs: 7.4 * fScale * zBoost, leader: false
                            });
                        } else {
                            placedLabels.push({
                                lines, arr, keyRole, keyNode, rep,
                                sx, sy, tx: sx, ty: sy + (lines.length > 1 ? 18 : 15),
                                align: 'center', fs: 7.4 * fScale * zBoost, leader: false
                            });
                        }
                    } else if (l1 === 2) {
                        const top = rep.y > 0;
                        const offset = lines.length > 1 ? (top ? -16 : 17) : (top ? -12 : 13);
                        placedLabels.push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx, ty: sy + offset,
                            align: 'center', fs: 7.5 * fScale * zBoost, leader: false
                        });
                    } else if (l1 === 3) {
                        const top = rep.y > 0;
                        placedLabels.push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx, ty: sy + (top ? -12 : 12),
                            align: 'center', fs: 7.4 * fScale * zBoost, leader: false
                        });
                    } else {
                        const side = rep.x > 0 ? 'R' : 'L';
                        const qy = rep.y > 0 ? 'T' : 'B';
                        const k = `${l1}_${side}_${qy}`;
                        if (!ringCorridors.has(k)) ringCorridors.set(k, []);
                        const fs = (l1 === 6 ? 7.1 : 7.3) * fScale * zBoost;
                        const boxH = lines.length === 2 ? fs * 2.15 : fs * 1.15;
                        ringCorridors.get(k).push({
                            lines, arr, keyRole, keyNode, rep,
                            sx, sy, tx: sx + (rep.x > 0 ? 8 : -8), ty: sy,
                            align: rep.x > 0 ? 'left' : 'right',
                            fs, boxH, leader: true
                        });
                    }
                }
            }

            // Relax outer diamond columns (world-anchored when zoomed in so labels track points naturally)
            const worldOuter = STATE.cam2d.zoom > 1.05;
            const oMinY = worldOuter ? tipTopY - 10 : Math.max(24, tipTopY - 2);
            const oMaxY = worldOuter ? tipBottomY + 10 : Math.min(H - 24, tipBottomY + 2);
            const baseOuterGap = STATE.layer === 'all'
                ? Math.max(9.0, Math.min(20.0, (oMaxY - oMinY) / Math.max(1, rightOuter.length - 1)))
                : Math.max(11.0, Math.min(22.0, (oMaxY - oMinY) / Math.max(1, rightOuter.length - 1)));
            const outerMinGap = baseOuterGap * Math.min(1.4, Math.max(1, STATE.cam2d.zoom));

            resolve1D(rightOuter, outerMinGap, oMinY, oMaxY);
            resolve1D(leftOuter, outerMinGap, oMinY, oMaxY);
            const outerOff = isMobile ? 12 : 22;
            const outerMinOff = isMobile ? 10 : 18;
            for (const it of rightOuter) {
                const contourX = cx + Math.max(0, maxR * scale - Math.abs(it.ty - cy));
                it.tx = Math.max(it.sx + outerMinOff, contourX + outerOff);
                placedLabels.push(it);
            }
            for (const it of leftOuter) {
                const contourX = cx - Math.max(0, maxR * scale - Math.abs(it.ty - cy));
                it.tx = Math.min(it.sx - outerMinOff, contourX - outerOff);
                placedLabels.push(it);
            }

            // Relax interior quadrant corridors in Total mode (R = 4, R = 6)
            for (const [k, items] of ringCorridors) {
                const [l1Str, side, qy] = k.split('_');
                const l1 = Number(l1Str);
                const rPx = mapVisualRadius(l1) * scale;
                const minY = qy === 'T' ? cy - rPx + 10 : cy + 16;
                const maxY = qy === 'T' ? cy - 26 : cy + rPx - 10;
                const gap = l1 === 6
                    ? Math.max(8.0, Math.min(11.5, (maxY - minY) / Math.max(1, items.length - 1)))
                    : 11;
                resolve1D(items, gap, minY, maxY);
                for (const it of items) {
                    const dAtTy = Math.max(0, rPx - Math.abs(it.ty - cy));
                    const edgeX = side === 'R' ? cx + dAtTy : cx - dAtTy;
                    it.tx = side === 'R' ? Math.max(it.sx + 8, edgeX + 8) : Math.min(it.sx - 8, edgeX - 8);
                    placedLabels.push(it);
                }
            }

            // Draw subtle leader lines for displaced labels
            for (const item of placedLabels) {
                if (!item.leader) continue;
                const dist = Math.hypot(item.tx - item.sx, item.ty - item.sy);
                if (dist <= 11 && Math.abs(item.ty - item.sy) <= 4) continue;
                const endX = item.align === 'left' ? item.tx - 3 : (item.align === 'right' ? item.tx + 3 : item.tx);
                ctx.save();
                ctx.beginPath();
                ctx.moveTo(item.sx, item.sy);
                ctx.lineTo(endX, item.ty);
                if (item.keyRole === 'selected') {
                    ctx.strokeStyle = 'rgba(190, 24, 93, 0.72)';
                    ctx.lineWidth = 1.5;
                } else if (item.keyRole === 'opposite') {
                    ctx.strokeStyle = 'rgba(217, 119, 6, 0.72)';
                    ctx.lineWidth = 1.5;
                } else {
                    ctx.strokeStyle = 'rgba(100, 116, 139, 0.36)';
                    ctx.lineWidth = 0.85;
                }
                ctx.stroke();
                ctx.restore();
            }

            // Axis titles placed strictly OUTSIDE the diamond and clear of all equatorial vertex labels
            const axisFont = isMobile ? '700 10.5px "Inter", system-ui, sans-serif' : '700 12px "Inter", system-ui, sans-serif';
            const rightMid = rightOuter.filter((it) => Math.abs(it.ty - cy) < 28);
            const leftMid = leftOuter.filter((it) => Math.abs(it.ty - cy) < 28);

            ctx.save();
            ctx.font = axisFont;
            const labelPosX = en ? 'Expectation +X' : 'Attente +X';
            const labelNegX = en ? 'Expectation −X' : 'Attente −X';
            const labelPosY = en ? 'Control +Y' : 'Contrôle +Y';
            const labelNegY = en ? 'Control −Y' : 'Contrôle −Y';
            const wPosX = ctx.measureText(labelPosX).width;
            const wNegX = ctx.measureText(labelNegX).width;
            ctx.restore();

            const measurePlacedWidth = (it) => {
                ctx.save();
                ctx.font = `${it.keyRole ? 700 : 600} ${(it.keyRole ? 12.2 : it.fs).toFixed(1)}px "Inter", system-ui, sans-serif`;
                const w = Math.max(...it.lines.map((l) => ctx.measureText(l.text).width)) + (it.keyRole ? 14 : 0);
                ctx.restore();
                return w;
            };

            const rightEdge = rightMid.length
                ? Math.max(...rightMid.map((it) => it.tx + measurePlacedWidth(it)))
                : tipRightX + 20;
            const leftEdge = leftMid.length
                ? Math.min(...leftMid.map((it) => it.tx - measurePlacedWidth(it)))
                : tipLeftX - 20;

            const axisSpecs = isMobile
                ? [
                    { text: en ? '← Expectation −X' : '← Attente −X', x: 8, y: Math.max(18, tipTopY + 4), color: '#be123c', align: 'left', base: 'top' },
                    { text: en ? 'Expectation +X →' : 'Attente +X →', x: W - 8, y: Math.max(18, tipTopY + 4), color: '#047857', align: 'right', base: 'top' },
                    { text: labelPosY, x: tipTopX, y: Math.max(14, tipTopY - 26), color: '#0369a1', align: 'center', base: 'bottom' },
                    { text: labelNegY, x: tipBottomX, y: Math.min(H - 10, tipBottomY + 28), color: '#1d4ed8', align: 'center', base: 'top' }
                ]
                : [
                    (worldOuter || rightEdge + 14 + wPosX <= W - 6)
                        ? { text: labelPosX, x: rightEdge + 14, y: tipRightY, color: '#047857', align: 'left', base: 'middle' }
                        : { text: labelPosX, x: W - 12, y: Math.max(18, tipTopY + 10), color: '#047857', align: 'right', base: 'top' },
                    (worldOuter || leftEdge - 14 - wNegX >= 6)
                        ? { text: labelNegX, x: leftEdge - 14, y: tipLeftY, color: '#be123c', align: 'right', base: 'middle' }
                        : { text: labelNegX, x: 12, y: Math.max(18, tipTopY + 10), color: '#be123c', align: 'left', base: 'top' },
                    { text: labelPosY, x: tipTopX, y: worldOuter ? tipTopY - 32 : Math.max(14, tipTopY - 32), color: '#0369a1', align: 'center', base: 'bottom' },
                    { text: labelNegY, x: tipBottomX, y: worldOuter ? tipBottomY + 33 : Math.min(H - 10, tipBottomY + 33), color: '#1d4ed8', align: 'center', base: 'top' }
                ];

            axisSpecs.forEach((ax) => {
                drawHaloText(ctx, ax.text, ax.x, ax.y, axisFont, ax.color, ax.align, ax.base, 5);
            });

            // Draw all regular (non-highlighted) labels with crisp #ffffff halo
            for (const item of placedLabels) {
                if (item.keyRole) continue;
                const lineStep = item.isCentralBlock ? item.fs * 1.28 : item.fs * 1.08;
                const startY = item.ty - ((item.lines.length - 1) * lineStep) / 2;
                item.lines.forEach((ln, idx) => {
                    const node = ln.nodes[0];
                    const isPrimary = node && (node.kind === 'CANON86' || node.kind === 'CENTRE');
                    const subScale = (idx > 0 && item.lines.length === 2) ? 0.88 : 1.0;
                    const fontSize = (item.fs * subScale).toFixed(1);
                    const weight = isPrimary ? 600 : 500;
                    const font = `${weight} ${fontSize}px "Inter", system-ui, sans-serif`;
                    const fillColor = idx > 0 ? '#475569' : (isPrimary ? '#0f172a' : '#334155');
                    drawHaloText(ctx, ln.text, item.tx, startY + idx * lineStep, font, fillColor, item.align, 'middle', 4.5);
                });
            }

            // Draw highlighted groups (hover < opposite < selected) last on top inside a clean pill
            const rolePriority = { hover: 1, opposite: 2, selected: 3 };
            const keyItems = placedLabels
                .filter((it) => Boolean(it.keyRole))
                .sort((a, b) => rolePriority[a.keyRole] - rolePriority[b.keyRole]);

            for (const item of keyItems) {
                const role = item.keyRole;
                const compactPill = STATE.layer === 'all' && item.lines.length > 1;
                const baseFontSize = compactPill ? (role === 'hover' ? 10.2 : 10.6) : (role === 'hover' ? 11.5 : 12.2);
                const sibFontSize = compactPill ? 8.4 : 9.6;
                const lineStep = compactPill ? 11.5 : (baseFontSize + 2.5);
                let maxTw = 0;
                const lineSpecs = item.lines.map((ln) => {
                    const isKeyLine = item.keyNode && ln.nodes.some((nd) => nd.id === item.keyNode.id);
                    const fSize = isKeyLine ? baseFontSize : sibFontSize;
                    const weight = isKeyLine ? 700 : 500;
                    const font = `${weight} ${fSize}px "Inter", system-ui, sans-serif`;
                    ctx.font = font;
                    const tw = ctx.measureText(ln.text).width;
                    if (tw > maxTw) maxTw = tw;
                    return { text: ln.text, font, isKeyLine };
                });

                const pillW = maxTw + (compactPill ? 12 : 14);
                const pillH = Math.max(compactPill ? 20 : 21, lineSpecs.length * lineStep + (compactPill ? 5 : 6));
                const rawPillX = item.align === 'left'
                    ? item.tx - (compactPill ? 6 : 7)
                    : (item.align === 'right' ? item.tx - maxTw - (compactPill ? 6 : 7) : item.tx - pillW / 2);
                const pillX = worldOuter ? rawPillX : Math.max(4, Math.min(Math.max(4, W - pillW - 4), rawPillX));
                const pillY = worldOuter ? item.ty - pillH / 2 : Math.max(4, Math.min(Math.max(4, H - pillH - 4), item.ty - pillH / 2));

                ctx.save();
                ctx.fillStyle = 'rgba(255, 255, 255, 0.96)';
                ctx.strokeStyle = role === 'selected' ? '#be185d' : (role === 'opposite' ? '#d97706' : '#64748b');
                ctx.lineWidth = role === 'hover' ? 1.3 : 1.8;
                ctx.beginPath();
                if (typeof ctx.roundRect === 'function') {
                    ctx.roundRect(pillX, pillY, pillW, pillH, 6);
                } else {
                    ctx.rect(pillX, pillY, pillW, pillH);
                }
                ctx.fill();
                ctx.stroke();
                ctx.restore();

                const activeCol = role === 'selected' ? '#9d174d' : (role === 'opposite' ? '#b45309' : '#0f172a');
                const firstLineY = pillY + pillH / 2 - ((lineSpecs.length - 1) * lineStep) / 2;
                lineSpecs.forEach((sp, idx) => {
                    drawHaloText(
                        ctx,
                        sp.text,
                        pillX + pillW / 2,
                        firstLineY + idx * lineStep,
                        sp.font,
                        sp.isKeyLine ? activeCol : '#475569',
                        'center',
                        'middle',
                        4
                    );
                });
            }
        }

        // ===================== TRAJECTORY ANIMATION ENGINE (§7.3) =====================
        function drawArrowHead(ctx, tipX, tipY, angle, size, color) {
            ctx.save();
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.moveTo(tipX, tipY);
            ctx.lineTo(tipX - size * Math.cos(angle - Math.PI / 6.5), tipY - size * Math.sin(angle - Math.PI / 6.5));
            ctx.lineTo(tipX - size * Math.cos(angle + Math.PI / 6.5), tipY - size * Math.sin(angle + Math.PI / 6.5));
            ctx.closePath();
            ctx.fill();
            ctx.restore();
        }

        function drawTrajectoryOverlay2D(ctx, to2D) {
            const tr = STATE.trajectory;
            if (!tr.active || tr.stepIdx < 0 || !tr.steps.length) return;
            const en = isEn();
            const activeSteps = tr.steps.slice(0, tr.stepIdx + 1);
            const byLabelStep = new Map();
            tr.steps.forEach((st, idx) => {
                if (st.node) byLabelStep.set(st.label, { st, idx });
            });

            // Draw directed arrows up to current step
            for (let i = 0; i < activeSteps.length; i++) {
                const st = activeSteps[i];
                if (!st.from || !st.node) continue;
                const parentEntry = byLabelStep.get(st.from);
                const fromNode = parentEntry ? parentEntry.st.node : null;
                if (!fromNode) continue;
                const [x1, y1] = to2D(fromNode.x, fromNode.y);
                const [x2, y2] = to2D(st.node.x, st.node.y);
                const prog = i === tr.stepIdx ? tr.segmentProgress : 1;
                const dx = x2 - x1;
                const dy = y2 - y1;
                const len = Math.hypot(dx, dy);

                if (len < 2) {
                    // Co-located vertical escalation in 2D (e.g. Dégoût Z=2 -> Écœurement Z=3)
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(x2, y2, 11 + 5 * prog, 0, Math.PI * 2);
                    ctx.strokeStyle = tr.color;
                    ctx.lineWidth = 2.2;
                    ctx.setLineDash([3, 3]);
                    ctx.stroke();
                    ctx.restore();
                    drawHaloText(
                        ctx,
                        `↑ Z=${st.node.z}`,
                        x2 + 16,
                        y2 - 12,
                        '700 9.5px "JetBrains Mono", monospace',
                        tr.color,
                        'left',
                        'middle',
                        4
                    );
                    continue;
                }

                const ux = dx / len;
                const uy = dy / len;
                const startX = x1 + ux * 9;
                const startY = y1 + uy * 9;
                const targetLen = Math.max(0, len - 18) * prog;
                const endX = startX + ux * targetLen;
                const endY = startY + uy * targetLen;

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(startX, startY);
                ctx.lineTo(endX, endY);
                ctx.strokeStyle = tr.color;
                ctx.lineWidth = st.branch ? 2.4 : 2.8;
                if (st.branch) ctx.setLineDash([6, 4]);
                ctx.stroke();
                ctx.restore();

                if (prog > 0.18) {
                    drawArrowHead(ctx, endX, endY, Math.atan2(dy, dx), 9, tr.color);
                }
            }

            // Draw numbered step badges on visited trajectory nodes
            for (let i = 0; i < activeSteps.length; i++) {
                const st = activeSteps[i];
                if (!st.node) continue;
                const [sx, sy] = to2D(st.node.x, st.node.y);
                const isCur = i === tr.stepIdx;
                ctx.save();
                ctx.beginPath();
                ctx.arc(sx, sy, isCur ? 14 : 10, 0, Math.PI * 2);
                ctx.strokeStyle = tr.color;
                ctx.lineWidth = isCur ? 2.6 : 1.6;
                ctx.stroke();
                ctx.restore();

                const bx = sx - 11;
                const by = sy - 11 - (st.node.z === 3 && st.from === 'Dégoût' ? 10 : 0);
                ctx.save();
                ctx.beginPath();
                ctx.arc(bx, by, 7.5, 0, Math.PI * 2);
                ctx.fillStyle = tr.color;
                ctx.fill();
                ctx.strokeStyle = '#ffffff';
                ctx.lineWidth = 1.4;
                ctx.stroke();
                ctx.restore();
                drawHaloText(ctx, String(i + 1), bx, by + 0.5, '700 8.5px "JetBrains Mono", monospace', '#ffffff', 'center', 'middle', 0);
            }

            const spec = CLINICAL_TRAJECTORIES[tr.id];
            if (spec) {
                const cur = activeSteps[activeSteps.length - 1];
                const title = en ? spec.title_en : spec.title_fr;
                const lbl = cur && cur.node
                    ? `${title} · ${tr.stepIdx + 1}/${tr.steps.length} : ${cur.node.label} (Z=${cur.node.z})`
                    : title;
                drawHaloText(ctx, lbl, 14, 18, '700 11px "Inter", system-ui, sans-serif', tr.color, 'left', 'middle', 4);
            }
        }

        function drawTrajectoryOverlay3D(ctx, W, H) {
            const tr = STATE.trajectory;
            if (!tr.active || tr.stepIdx < 0 || !tr.steps.length) return;
            const activeSteps = tr.steps.slice(0, tr.stepIdx + 1);
            const byLabelStep = new Map();
            tr.steps.forEach((st, idx) => {
                if (st.node) byLabelStep.set(st.label, { st, idx });
            });

            for (let i = 0; i < activeSteps.length; i++) {
                const st = activeSteps[i];
                if (!st.from || !st.node) continue;
                const parentEntry = byLabelStep.get(st.from);
                const fromNode = parentEntry ? parentEntry.st.node : null;
                if (!fromNode) continue;
                const p1 = project3DPoint(fromNode.x, fromNode.y, fromNode.z, W, H);
                const p2 = project3DPoint(st.node.x, st.node.y, st.node.z, W, H);
                const prog = i === tr.stepIdx ? tr.segmentProgress : 1;
                const dx = p2.sx - p1.sx;
                const dy = p2.sy - p1.sy;
                const len = Math.hypot(dx, dy);
                if (len < 2) continue;

                const ux = dx / len;
                const uy = dy / len;
                const sx = p1.sx + ux * 7;
                const sy = p1.sy + uy * 7;
                const ex = sx + ux * Math.max(0, len - 14) * prog;
                const ey = sy + uy * Math.max(0, len - 14) * prog;

                ctx.save();
                ctx.beginPath();
                ctx.moveTo(sx, sy);
                ctx.lineTo(ex, ey);
                ctx.strokeStyle = tr.color;
                ctx.lineWidth = 2.6;
                if (st.branch) ctx.setLineDash([5, 4]);
                ctx.stroke();
                ctx.restore();

                if (prog > 0.18) {
                    drawArrowHead(ctx, ex, ey, Math.atan2(dy, dx), 8.5, tr.color);
                }
            }
        }

        function stopTrajectoryTimers() {
            if (STATE.trajectory.timerId !== null) {
                clearTimeout(STATE.trajectory.timerId);
                STATE.trajectory.timerId = null;
            }
            if (STATE.trajectory.rafId !== null) {
                cancelAnimationFrame(STATE.trajectory.rafId);
                STATE.trajectory.rafId = null;
            }
        }

        function resetClinicalTrajectory() {
            stopTrajectoryTimers();
            STATE.trajectory.active = false;
            STATE.trajectory.id = null;
            STATE.trajectory.stepIdx = -1;
            STATE.trajectory.segmentProgress = 1;
            STATE.trajectory.steps = [];
            STATE.trajectory.nodeIds = [];
            if (STATE.density === 'canon86' && selectedNode && !isVisibleInDensity(selectedNode)) {
                selectedNode = findNodeByName('Colère') || dataset.nodes[0];
            }
            updateBottomStatusBar();
            drawActiveViews();
        }

        function startClinicalTrajectory(trajId) {
            const spec = CLINICAL_TRAJECTORIES[trajId];
            if (!spec) return;
            stopTrajectoryTimers();

            const steps = spec.steps.map((s) => ({
                ...s,
                node: findNodeByName(s.label)
            })).filter((s) => Boolean(s.node));
            if (!steps.length) return;

            STATE.trajectory = {
                active: true,
                id: spec.id,
                stepIdx: 0,
                segmentProgress: 1,
                steps,
                nodeIds: steps.map((s) => s.node.id),
                color: spec.color,
                timerId: null,
                rafId: null
            };

            STATE.layer = 'all';
            STATE.cam2d = { zoom: 1.0, panX: 0, panY: 0 };
            document.querySelectorAll('#layerPillsBar .layer-tab-btn').forEach((btn) => {
                const act = btn.dataset.z === 'all';
                btn.classList.toggle('active', act);
                btn.setAttribute('aria-selected', String(act));
            });

            const mapEl = document.getElementById('carte-interactive');
            if (mapEl) mapEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });

            const reduced = prefersReducedMotion();
            if (reduced) {
                STATE.trajectory.stepIdx = steps.length - 1;
                STATE.trajectory.segmentProgress = 1;
                handleEmotionSelect(steps[steps.length - 1].node, { fromTrajectory: true });
                return;
            }

            const runStep = (idx) => {
                if (!STATE.trajectory.active || idx >= steps.length) return;
                STATE.trajectory.stepIdx = idx;
                STATE.trajectory.segmentProgress = idx === 0 ? 1 : 0;
                handleEmotionSelect(steps[idx].node, { fromTrajectory: true });

                if (idx > 0) {
                    const animStart = performance.now();
                    const animDur = 420;
                    const tickAnim = (now) => {
                        if (!STATE.trajectory.active || STATE.trajectory.stepIdx !== idx) return;
                        const p = Math.min(1, (now - animStart) / animDur);
                        STATE.trajectory.segmentProgress = 1 - Math.pow(1 - p, 2);
                        drawActiveViews();
                        if (p < 1) {
                            STATE.trajectory.rafId = requestAnimationFrame(tickAnim);
                        } else {
                            STATE.trajectory.rafId = null;
                        }
                    };
                    STATE.trajectory.rafId = requestAnimationFrame(tickAnim);
                }

                if (idx + 1 < steps.length) {
                    STATE.trajectory.timerId = setTimeout(() => runStep(idx + 1), spec.stepMs);
                } else {
                    STATE.trajectory.timerId = null;
                }
            };

            runStep(0);
        }

        // ===================== SELECTION SYNC =====================
        function handleEmotionSelect(em, opts) {
            if (!em) return;
            const fromTrajectory = Boolean(opts && opts.fromTrajectory);
            if (!fromTrajectory && STATE.trajectory.timerId !== null) {
                stopTrajectoryTimers();
            }
            if (!fromTrajectory && STATE.density === 'canon86' && !isCanonicalNode(em) && !isTrajectoryNode(em)) {
                setDensityMode('extended246', { skipRedraw: true });
            }
            selectedNode = em;
            const searchInput = document.getElementById('emotionSearchInput');
            if (searchInput && document.activeElement !== searchInput) {
                searchInput.value = em.label;
            }
            if (STATE.layer !== 'all' && String(em.z) !== STATE.layer) {
                STATE.layer = em.z === 0 ? 'all' : String(em.z);
                document.querySelectorAll('#layerPillsBar .layer-tab-btn').forEach((btn) => {
                    const act = btn.dataset.z === STATE.layer;
                    btn.classList.toggle('active', act);
                    btn.setAttribute('aria-selected', String(act));
                });
            }
            updateBottomStatusBar();
            drawActiveViews();
        }

        // ===================== 3D PYRAMID ENGINE (HiDPI Canvas, zero CDN) =====================
        const canvas3d = document.getElementById('canvas3d');
        const chart2dEl = document.getElementById('chart-2d');
        const chart3dEl = document.getElementById('chart-3d');
        const viewsGridEl = document.getElementById('mapViewsGrid');

        function project3DPoint(x, y, z, w, h) {
            const yaw = STATE.cam3d.yaw;
            const pitch = STATE.cam3d.pitch;
            const cy = Math.cos(yaw);
            const sy = Math.sin(yaw);
            const cp = Math.cos(pitch);
            const sp = Math.sin(pitch);

            const zCentered = (z - 2.5) * 1.95;
            const rx = x * cy - y * sy;
            const ry = x * sy + y * cy;
            const up = zCentered * cp + ry * sp;
            const depth = -ry * cp + zCentered * sp;

            const baseScale = Math.min(w, h) * 0.044 * STATE.cam3d.zoom;
            const camDist = 28;
            const persp = camDist / (camDist - depth * 0.52);
            return {
                sx: w / 2 + rx * baseScale * persp,
                sy: h / 2 - up * baseScale * persp,
                depth,
                scale: persp
            };
        }

        function draw3D() {
            if (!canvas3d || STATE.viewMode === '2d') return;
            const rect = canvas3d.getBoundingClientRect();
            if (rect.width < 10 || rect.height < 10) return;

            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const targetW = Math.round(rect.width * dpr);
            const targetH = Math.round(rect.height * dpr);
            if (canvas3d.width !== targetW || canvas3d.height !== targetH) {
                canvas3d.width = targetW;
                canvas3d.height = targetH;
            }
            const ctx = canvas3d.getContext('2d');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const en = isEn();
            const W = rect.width;
            const H = rect.height;

            ctx.fillStyle = BG_HEX;
            ctx.fillRect(0, 0, W, H);

            const isSuperposed = STATE.layer === 'all';
            const activeZNum = isSuperposed ? null : Number(STATE.layer);
            const isolated = STATE.isolateLayer3d && activeZNum !== null;
            const baseLayers = isolated ? [activeZNum] : [0, 1, 2, 3, 4, 5];
            const layersToDraw = Math.sin(STATE.cam3d.pitch) < 0 ? [...baseLayers].reverse() : baseLayers;

            // Central vertical spine Z=0 -> Z=5
            if (!isolated || activeZNum <= 1) {
                const spine0 = project3DPoint(0, 0, 0, W, H);
                const spine5 = project3DPoint(0, 0, 5, W, H);
                ctx.save();
                ctx.beginPath();
                ctx.setLineDash([4, 4]);
                ctx.strokeStyle = 'rgba(71, 85, 105, 0.45)';
                ctx.lineWidth = 1.4;
                ctx.moveTo(spine0.sx, spine0.sy);
                ctx.lineTo(spine5.sx, spine5.sy);
                ctx.stroke();
                ctx.restore();
            }

            // Inverted pyramid ridge lines from Z=2 corners to Z=5 corners
            if (!isolated) {
                ctx.save();
                ctx.strokeStyle = 'rgba(100, 116, 139, 0.28)';
                ctx.lineWidth = 1;
                for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) {
                    const pLow = project3DPoint(dx * 2, dy * 2, 2, W, H);
                    const pTop = project3DPoint(dx * 8, dy * 8, 5, W, H);
                    ctx.beginPath();
                    ctx.moveTo(pLow.sx, pLow.sy);
                    ctx.lineTo(pTop.sx, pTop.sy);
                    ctx.stroke();
                }
                ctx.restore();
            }

            // Stratum L1 diamonds (Z=2..5)
            for (const z of layersToDraw) {
                if (z < 2) continue;
                const rz = 2 * z - 2;
                const isActiveLayer = activeZNum === null || activeZNum === z;
                const corners = [
                    project3DPoint(0, rz, z, W, H),
                    project3DPoint(rz, 0, z, W, H),
                    project3DPoint(0, -rz, z, W, H),
                    project3DPoint(-rz, 0, z, W, H)
                ];

                ctx.save();
                ctx.beginPath();
                corners.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.sx, pt.sy) : ctx.lineTo(pt.sx, pt.sy)));
                ctx.closePath();
                ctx.fillStyle = isActiveLayer ? 'rgba(124, 58, 237, 0.06)' : 'rgba(148, 163, 184, 0.06)';
                ctx.fill();
                ctx.strokeStyle = isActiveLayer ? 'rgba(124, 58, 237, 0.65)' : 'rgba(148, 163, 184, 0.34)';
                ctx.lineWidth = isActiveLayer ? 1.65 : 1.0;
                ctx.stroke();

                // Inner 0.50 R radial diamond
                if (isActiveLayer) {
                    const inner = [
                        project3DPoint(0, rz * 0.5, z, W, H),
                        project3DPoint(rz * 0.5, 0, z, W, H),
                        project3DPoint(0, -rz * 0.5, z, W, H),
                        project3DPoint(-rz * 0.5, 0, z, W, H)
                    ];
                    ctx.beginPath();
                    inner.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.sx, pt.sy) : ctx.lineTo(pt.sx, pt.sy)));
                    ctx.closePath();
                    ctx.setLineDash([3, 3]);
                    ctx.strokeStyle = 'rgba(148, 163, 184, 0.42)';
                    ctx.lineWidth = 0.9;
                    ctx.stroke();
                }
                ctx.restore();

                const tagPt = project3DPoint(rz + 0.55, 0, z, W, H);
                drawHaloText(
                    ctx,
                    `Z=${z}`,
                    tagPt.sx + 4,
                    tagPt.sy,
                    '600 10px "JetBrains Mono", monospace',
                    isActiveLayer ? '#4338ca' : '#94a3b8',
                    'left',
                    'middle',
                    3.5
                );

                const refLayerZ = (activeZNum !== null && activeZNum >= 2 && isolated) ? activeZNum : 5;
                if (z === refLayerZ) {
                    const pXp = project3DPoint(rz + 0.85, 0, z, W, H);
                    const pXm = project3DPoint(-(rz + 0.85), 0, z, W, H);
                    const pYp = project3DPoint(0, rz + 0.85, z, W, H);
                    const pYm = project3DPoint(0, -(rz + 0.85), z, W, H);
                    drawHaloText(ctx, '+X', pXp.sx, pXp.sy - 12, '700 10px "JetBrains Mono", monospace', '#047857', 'center', 'middle', 3.5);
                    drawHaloText(ctx, '−X', pXm.sx, pXm.sy - 12, '700 10px "JetBrains Mono", monospace', '#be123c', 'center', 'middle', 3.5);
                    drawHaloText(ctx, '+Y', pYp.sx, pYp.sy - 10, '700 10px "JetBrains Mono", monospace', '#0369a1', 'center', 'middle', 3.5);
                    drawHaloText(ctx, '−Y', pYm.sx, pYm.sy + 12, '700 10px "JetBrains Mono", monospace', '#1d4ed8', 'center', 'middle', 3.5);
                }
            }

            const sel = selectedNode;
            const ant = sel ? dataset.nodes[sel.partnerId] : null;
            const visibleEntries = dataset.nodes.filter((n) => isVisibleInDensity(n) && (!isolated || n.z === activeZNum));

            // Connecting chord between selected state and its exact opposite
            if (sel && ant && sel.kind !== 'CENTRE' && ant.id !== sel.id && isVisibleInDensity(sel) && isVisibleInDensity(ant) && (!isolated || sel.z === activeZNum)) {
                const pSel = project3DPoint(sel.x, sel.y, sel.z, W, H);
                const pAnt = project3DPoint(ant.x, ant.y, ant.z, W, H);
                ctx.save();
                ctx.beginPath();
                ctx.setLineDash([6, 4]);
                ctx.strokeStyle = '#d97706';
                ctx.lineWidth = 2.4;
                ctx.moveTo(pSel.sx, pSel.sy);
                ctx.lineTo(pAnt.sx, pAnt.sy);
                ctx.stroke();
                ctx.restore();
            }

            // Clinical trajectory overlay 3D (§7.3)
            drawTrajectoryOverlay3D(ctx, W, H);

            // Project and depth-sort visible nodes (Painter's Algorithm)
            const projected = visibleEntries.map((n) => ({ n, ...project3DPoint(n.x, n.y, n.z, W, H) }));
            projected.sort((a, b) => a.depth - b.depth);

            STATE.screenPts3d = [];
            const pendingLabels = [];

            for (const pt of projected) {
                const n = pt.n;
                const isSel = sel && n.id === sel.id;
                const isAnt = ant && n.id === ant.id && (!sel || n.id !== sel.id);
                const isHov = STATE.hoveredId === n.id || STATE.hoveredIds.includes(n.id);
                const isActiveZ = activeZNum === null || n.z === activeZNum;
                const alpha = (isActiveZ || isSel || isAnt || isHov) ? 0.96 : 0.28;
                const col = getNodeColor(n);
                const baseR = (n.kind === 'CANON86' ? 5.0 : (n.kind === 'CENTRE' ? 5.4 : 4.0)) * Math.max(0.8, Math.min(1.3, pt.scale));
                const r = (isSel || isAnt) ? baseR + 2.0 : baseR;

                ctx.save();
                ctx.globalAlpha = alpha;
                if (isSel) {
                    ctx.beginPath();
                    ctx.arc(pt.sx, pt.sy, r + 8, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(190, 24, 93, 0.16)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(pt.sx, pt.sy, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#0f172a';
                    ctx.lineWidth = 2.2;
                    ctx.stroke();
                } else if (isAnt) {
                    ctx.beginPath();
                    ctx.arc(pt.sx, pt.sy, r + 7, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(pt.sx, pt.sy, r + 4.5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#d97706';
                    ctx.lineWidth = 2.0;
                    ctx.stroke();
                } else if (isHov) {
                    ctx.beginPath();
                    ctx.arc(pt.sx, pt.sy, r + 4.5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#be185d';
                    ctx.lineWidth = 1.6;
                    ctx.stroke();
                }

                drawMarker(ctx, pt.sx, pt.sy, n.kind, r, col, BG_HEX, 1.3);
                ctx.restore();

                STATE.screenPts3d.push({ id: n.id, sx: pt.sx, sy: pt.sy, r: Math.max(8, r + 4) });

                if (isSel || isAnt || isHov || n.kind === 'CENTRE' || n.z === 2 || (isActiveZ && n.kind === 'CANON86')) {
                    const prio = isSel ? 100 : (isAnt ? 90 : (isHov ? 85 : (n.kind === 'CENTRE' ? 70 : (n.z === 2 ? 50 : 30))));
                    pendingLabels.push({ n, sx: pt.sx, sy: pt.sy, r, isSel, isAnt, isHov, prio });
                }
            }

            // Anti-collision 3D labels
            pendingLabels.sort((a, b) => b.prio - a.prio || a.n.z - b.n.z);
            const placedBoxes = [];
            for (const item of pendingLabels) {
                const fontSize = item.isSel ? 11.5 : (item.isAnt || item.isHov ? 10.6 : 9.4);
                const font = `${item.isSel || item.isAnt || item.isHov ? 700 : 600} ${fontSize}px "Inter", system-ui, sans-serif`;
                ctx.save();
                ctx.font = font;
                const tw = ctx.measureText(item.n.label).width;
                ctx.restore();
                const lx = item.sx + item.r + 5;
                const ly = item.sy;
                const bx = lx - 2;
                const by = ly - 7;
                const bw = tw + 6;
                const bh = 14;
                const collides = placedBoxes.some((b) => !(bx + bw < b.x || bx > b.x + b.w || by + bh < b.y || by > b.y + b.h));
                if (collides && !item.isSel && !item.isAnt && !item.isHov) continue;
                placedBoxes.push({ x: bx, y: by, w: bw, h: bh });
                const col = item.isSel ? '#9d174d' : (item.isAnt ? '#b45309' : (item.isHov ? '#be185d' : '#0f172a'));
                drawHaloText(ctx, item.n.label, lx, ly, font, col, 'left', 'middle', 4);
            }

            const zLbl = activeZNum === null ? (en ? 'All layers Z=0..5' : 'Toutes couches Z=0..5') : `Z = ${activeZNum}`;
            drawHaloText(ctx, `${zLbl} · |X|+|Y| ≤ R(Z)`, 14, 20, '600 10.5px "JetBrains Mono", monospace', '#475569', 'left', 'middle', 4);
        }

        function drawActiveViews() {
            if (STATE.viewMode === '2d' || STATE.viewMode === 'split') draw2D();
            if (STATE.viewMode === '3d' || STATE.viewMode === 'split') draw3D();
        }

        function stopAutoRotate() {
            if (STATE.raf3dId !== null) {
                cancelAnimationFrame(STATE.raf3dId);
                STATE.raf3dId = null;
            }
            STATE.lastAutoTs = 0;
        }

        function tickAutoRotate(ts) {
            if (!STATE.cam3d.autoRotate || STATE.viewMode === '2d' || document.hidden || prefersReducedMotion()) {
                stopAutoRotate();
                return;
            }
            if (STATE.lastAutoTs) {
                const dt = Math.min(0.05, (ts - STATE.lastAutoTs) / 1000);
                STATE.cam3d.yaw += dt * 0.35;
                draw3D();
            }
            STATE.lastAutoTs = ts;
            STATE.raf3dId = requestAnimationFrame(tickAutoRotate);
        }

        function syncAutoRotate() {
            const rotBtn = document.getElementById('autoRotate3dBtn');
            const effective = STATE.cam3d.autoRotate && STATE.viewMode !== '2d' && !prefersReducedMotion();
            if (rotBtn) {
                rotBtn.classList.toggle('is-active', STATE.cam3d.autoRotate);
                rotBtn.setAttribute('aria-pressed', String(STATE.cam3d.autoRotate));
            }
            if (effective && !document.hidden) {
                if (STATE.raf3dId === null) {
                    STATE.lastAutoTs = 0;
                    STATE.raf3dId = requestAnimationFrame(tickAutoRotate);
                }
            } else {
                stopAutoRotate();
            }
        }

        function setViewMode(mode) {
            const next = (mode === '3d' || mode === 'split') ? mode : '2d';
            STATE.viewMode = next;
            document.querySelectorAll('#viewModeBar .view-mode-btn').forEach((btn) => {
                const act = btn.dataset.view === next;
                btn.classList.toggle('active', act);
                btn.setAttribute('aria-pressed', String(act));
            });
            if (chart2dEl) chart2dEl.classList.toggle('hidden', next === '3d');
            if (chart3dEl) chart3dEl.classList.toggle('hidden', next === '2d');
            if (viewsGridEl) viewsGridEl.classList.toggle('map-views-grid--split', next === 'split');
            syncAutoRotate();
            requestAnimationFrame(() => drawActiveViews());
        }

        // ===================== INTERACTIONS SOURIS / CLAVIER =====================
        function hitTestAll(pts, mx, my) {
            let bestD = Infinity;
            const hits = [];
            for (const p of pts) {
                const d = Math.hypot(mx - p.sx, my - p.sy);
                if (d <= p.r + 4) {
                    if (d < bestD - 1.5) {
                        bestD = d;
                        hits.length = 0;
                        hits.push(p.id);
                    } else if (Math.abs(d - bestD) <= 1.5) {
                        hits.push(p.id);
                    }
                }
            }
            return hits.sort((a, b) => dataset.nodes[a].z - dataset.nodes[b].z);
        }

        function showTooltip(ids, clientX, clientY) {
            if (!tooltipEl) return;
            if (!ids || !ids.length) {
                tooltipEl.style.opacity = '0';
                return;
            }
            const nodes = ids.map((id) => dataset.nodes[id]).filter(Boolean);
            if (!nodes.length) {
                tooltipEl.style.opacity = '0';
                return;
            }
            const en = isEn();
            tooltipEl.innerHTML = nodes.map((n, idx) => `
                <div class="${idx > 0 ? 'mt-1.5 pt-1.5 border-t border-slate-200' : ''}">
                    <div class="font-bold text-slate-900">${escapeHtml(n.label)}</div>
                    <div class="font-mono text-[11px] text-pink-700">(${escapeHtml(n.xFrac)}, ${escapeHtml(n.yFrac)}, Z=${n.z})</div>
                    <div class="text-[10px] text-amber-700 font-mono">↔ ${escapeHtml(n.partnerLabel)}</div>
                </div>
            `).join('') + (nodes.length > 1
                ? `<div class="mt-1 pt-1 border-t border-slate-200 text-[10px] text-slate-500 font-mono">${en ? 'Click to cycle strata' : 'Clic : alterner de strate'}</div>`
                : '');
            tooltipEl.style.left = `${Math.min(clientX + 14, window.innerWidth - 230)}px`;
            tooltipEl.style.top = `${Math.max(12, clientY - 14)}px`;
            tooltipEl.style.opacity = '1';
        }

        if (canvas2d) {
            let drag2d = null;
            canvas2d.addEventListener('mousedown', (e) => {
                drag2d = { x: e.clientX, y: e.clientY, px: STATE.cam2d.panX, py: STATE.cam2d.panY, moved: false };
            });
            window.addEventListener('mousemove', (e) => {
                if (!drag2d) return;
                const dx = e.clientX - drag2d.x;
                const dy = e.clientY - drag2d.y;
                if (Math.hypot(dx, dy) > 3) drag2d.moved = true;
                STATE.cam2d.panX = drag2d.px + dx;
                STATE.cam2d.panY = drag2d.py + dy;
                draw2D();
            });
            window.addEventListener('mouseup', (e) => {
                if (drag2d && !drag2d.moved) {
                    const r = canvas2d.getBoundingClientRect();
                    const hits = hitTestAll(STATE.screenPts2d, e.clientX - r.left, e.clientY - r.top);
                    if (hits.length) {
                        const curIdx = selectedNode ? hits.indexOf(selectedNode.id) : -1;
                        const nextId = curIdx >= 0 ? hits[(curIdx + 1) % hits.length] : hits[0];
                        if (dataset.nodes[nextId]) handleEmotionSelect(dataset.nodes[nextId]);
                    }
                }
                drag2d = null;
            });
            canvas2d.addEventListener('mousemove', (e) => {
                if (drag2d) return;
                const r = canvas2d.getBoundingClientRect();
                const hits = hitTestAll(STATE.screenPts2d, e.clientX - r.left, e.clientY - r.top);
                const primaryHit = hits.length ? hits[0] : null;
                const changed = primaryHit !== STATE.hoveredId || hits.join(',') !== STATE.hoveredIds.join(',');
                if (changed) {
                    STATE.hoveredId = primaryHit;
                    STATE.hoveredIds = hits;
                    canvas2d.style.cursor = primaryHit != null ? 'pointer' : 'grab';
                    drawActiveViews();
                }
                showTooltip(hits, e.clientX, e.clientY);
            });
            canvas2d.addEventListener('mouseleave', () => {
                STATE.hoveredId = null;
                STATE.hoveredIds = [];
                showTooltip(null, 0, 0);
                drawActiveViews();
            });
            canvas2d.addEventListener('wheel', (e) => {
                e.preventDefault();
                const f = e.deltaY < 0 ? 1.12 : 0.89;
                STATE.cam2d.zoom = Math.min(4.5, Math.max(0.55, STATE.cam2d.zoom * f));
                draw2D();
            }, { passive: false });
            canvas2d.addEventListener('dblclick', () => {
                STATE.cam2d = { zoom: 1.0, panX: 0, panY: 0 };
                draw2D();
            });
        }

        // 3D pointer orbit, zoom & hit-testing
        if (canvas3d) {
            let orbit3d = null;
            canvas3d.addEventListener('pointerdown', (e) => {
                orbit3d = { x: e.clientX, y: e.clientY, yaw: STATE.cam3d.yaw, pitch: STATE.cam3d.pitch, moved: false };
            });
            window.addEventListener('pointermove', (e) => {
                if (!orbit3d) return;
                const dx = e.clientX - orbit3d.x;
                const dy = e.clientY - orbit3d.y;
                if (Math.hypot(dx, dy) > 4) orbit3d.moved = true;
                STATE.cam3d.yaw = orbit3d.yaw + dx * 0.008;
                STATE.cam3d.pitch = Math.max(-1.45, Math.min(1.52, orbit3d.pitch + dy * 0.008));
                draw3D();
            });
            window.addEventListener('pointerup', (e) => {
                if (orbit3d && !orbit3d.moved) {
                    const r = canvas3d.getBoundingClientRect();
                    const hits = hitTestAll(STATE.screenPts3d, e.clientX - r.left, e.clientY - r.top);
                    if (hits.length) {
                        const curIdx = selectedNode ? hits.indexOf(selectedNode.id) : -1;
                        const nextId = curIdx >= 0 ? hits[(curIdx + 1) % hits.length] : hits[0];
                        if (dataset.nodes[nextId]) handleEmotionSelect(dataset.nodes[nextId]);
                    }
                }
                orbit3d = null;
            });
            canvas3d.addEventListener('pointermove', (e) => {
                if (orbit3d) return;
                const r = canvas3d.getBoundingClientRect();
                const hits = hitTestAll(STATE.screenPts3d, e.clientX - r.left, e.clientY - r.top);
                const primaryHit = hits.length ? hits[0] : null;
                const changed = primaryHit !== STATE.hoveredId || hits.join(',') !== STATE.hoveredIds.join(',');
                if (changed) {
                    STATE.hoveredId = primaryHit;
                    STATE.hoveredIds = hits;
                    canvas3d.style.cursor = primaryHit != null ? 'pointer' : 'grab';
                    drawActiveViews();
                }
                showTooltip(hits, e.clientX, e.clientY);
            });
            canvas3d.addEventListener('pointerleave', () => {
                STATE.hoveredId = null;
                STATE.hoveredIds = [];
                showTooltip(null, 0, 0);
                drawActiveViews();
            });
            canvas3d.addEventListener('wheel', (e) => {
                if (!e.ctrlKey) return;
                e.preventDefault();
                const f = e.deltaY < 0 ? 1.12 : 0.89;
                STATE.cam3d.zoom = Math.min(2.8, Math.max(0.55, STATE.cam3d.zoom * f));
                draw3D();
            }, { passive: false });
            canvas3d.addEventListener('dblclick', () => {
                STATE.cam3d.yaw = -0.68;
                STATE.cam3d.pitch = 0.44;
                STATE.cam3d.zoom = 1.0;
                draw3D();
            });
        }

        // 3D control bindings
        document.getElementById('zoomIn3dBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            STATE.cam3d.zoom = Math.min(2.8, STATE.cam3d.zoom * 1.18);
            draw3D();
        });
        document.getElementById('zoomOut3dBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            STATE.cam3d.zoom = Math.max(0.55, STATE.cam3d.zoom / 1.18);
            draw3D();
        });
        document.getElementById('isolate3dBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            STATE.isolateLayer3d = !STATE.isolateLayer3d;
            const btn = e.currentTarget;
            btn.classList.toggle('is-active', STATE.isolateLayer3d);
            btn.setAttribute('aria-pressed', String(STATE.isolateLayer3d));
            draw3D();
        });
        document.getElementById('autoRotate3dBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            STATE.cam3d.autoRotate = !STATE.cam3d.autoRotate;
            syncAutoRotate();
        });
        document.getElementById('reset3dBtn')?.addEventListener('click', (e) => {
            e.stopPropagation();
            STATE.cam3d.yaw = -0.68;
            STATE.cam3d.pitch = 0.44;
            STATE.cam3d.zoom = 1.0;
            draw3D();
        });
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) stopAutoRotate();
            else syncAutoRotate();
        });

        // View mode buttons
        document.querySelectorAll('#viewModeBar .view-mode-btn').forEach((btn) => {
            btn.addEventListener('click', () => setViewMode(btn.dataset.view));
        });

        // Zoom controls bindings
        const zoomInBtn = document.getElementById('zoomIn2dBtn');
        const zoomOutBtn = document.getElementById('zoomOut2dBtn');
        const zoomResetBtn = document.getElementById('zoomReset2dBtn');
        if (zoomInBtn) {
            zoomInBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                STATE.cam2d.zoom = Math.min(4.5, STATE.cam2d.zoom * 1.25);
                draw2D();
            });
        }
        if (zoomOutBtn) {
            zoomOutBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                STATE.cam2d.zoom = Math.max(0.55, STATE.cam2d.zoom * 0.8);
                draw2D();
            });
        }
        if (zoomResetBtn) {
            zoomResetBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                STATE.cam2d = { zoom: 1.0, panX: 0, panY: 0 };
                draw2D();
            });
        }

        // Layer & density buttons bindings
        document.querySelectorAll('#layerPillsBar .layer-tab-btn').forEach((btn) => {
            btn.addEventListener('click', () => setLayerFilter(btn.dataset.z));
        });
        document.querySelectorAll('#densityModeBar .density-mode-btn').forEach((btn) => {
            btn.addEventListener('click', () => setDensityMode(btn.dataset.density));
        });

        // Collapsible 2D legend bindings
        const legendBox = document.getElementById('mapLegend2d');
        const legendToggleBtn = document.getElementById('mapLegend2dToggle');
        if (legendBox && legendToggleBtn) {
            if (window.innerWidth < 640) {
                legendBox.classList.add('is-collapsed');
                legendToggleBtn.setAttribute('aria-expanded', 'false');
            }
            ['mousedown', 'pointerdown', 'wheel', 'dblclick'].forEach((evtName) => {
                legendBox.addEventListener(evtName, (e) => e.stopPropagation());
            });
            legendToggleBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const collapsed = legendBox.classList.toggle('is-collapsed');
                legendToggleBtn.setAttribute('aria-expanded', String(!collapsed));
            });
        }

        // Clinical trajectory buttons (§7.3) & bottom bar reset
        document.getElementById('btnAnimSlowEscalation')?.addEventListener('click', () => startClinicalTrajectory('slow_escalation'));
        document.getElementById('btnAnimTraumaticBreach')?.addEventListener('click', () => startClinicalTrajectory('traumatic_breach'));
        document.getElementById('btnResetTrajectory')?.addEventListener('click', resetClinicalTrajectory);
        document.getElementById('barTrajectoryResetBtn')?.addEventListener('click', resetClinicalTrajectory);

        // Search & dropdown selector bindings
        const searchInput = document.getElementById('emotionSearchInput');
        const searchToggle = document.getElementById('emotionSearchToggle');
        if (searchInput) {
            searchInput.addEventListener('focus', () => openSearchDropdown(true));
            searchInput.addEventListener('input', (e) => {
                const raw = e.target.value;
                openSearchDropdown(false);
                const exact = dataset.byLabel.get(raw.trim().toLowerCase());
                if (exact) {
                    handleEmotionSelect(exact);
                }
            });
            searchInput.addEventListener('keydown', (e) => {
                const list = getFilteredSearchList(searchInput.value);
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    if (!STATE.dropdownOpen) openSearchDropdown(false);
                    STATE.dropdownActiveIdx = Math.min(list.length - 1, STATE.dropdownActiveIdx + 1);
                    renderSearchDropdown(list);
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    STATE.dropdownActiveIdx = Math.max(0, STATE.dropdownActiveIdx - 1);
                    renderSearchDropdown(list);
                } else if (e.key === 'Enter') {
                    e.preventDefault();
                    const picked = (STATE.dropdownActiveIdx >= 0 && list[STATE.dropdownActiveIdx])
                        || dataset.byLabel.get(searchInput.value.trim().toLowerCase())
                        || list[0];
                    if (picked) {
                        closeSearchDropdown();
                        handleEmotionSelect(picked);
                    }
                } else if (e.key === 'Escape') {
                    closeSearchDropdown();
                }
            });
            searchInput.addEventListener('blur', () => {
                setTimeout(closeSearchDropdown, 150);
            });
        }
        if (searchToggle) {
            searchToggle.addEventListener('mousedown', (e) => {
                e.preventDefault();
                if (STATE.dropdownOpen) closeSearchDropdown();
                else openSearchDropdown(true);
            });
        }

        if (typeof ResizeObserver !== 'undefined') {
            if (canvas2d && canvas2d.parentElement) {
                new ResizeObserver(() => draw2D()).observe(canvas2d.parentElement);
            }
            if (canvas3d && canvas3d.parentElement) {
                new ResizeObserver(() => draw3D()).observe(canvas3d.parentElement);
            }
        }
        window.addEventListener('resize', drawActiveViews);

        // ===================== BOOTSTRAP =====================
        renderStrataCards();

        function applyUrlState(fromHashChange) {
            const params = new URLSearchParams(window.location.search);
            const targetName = !fromHashChange ? (params.get('id') || params.get('highlight')) : null;
            const targetZ = !fromHashChange ? params.get('z') : null;
            const targetView = !fromHashChange ? params.get('view') : null;
            const hash = window.location.hash;

            let reqLayer = null;
            let scrollToMap = false;

            if (targetZ && /^[0-5]$/.test(targetZ)) {
                reqLayer = targetZ === '0' ? 'all' : targetZ;
            } else if (targetZ && /^[67]$/.test(targetZ)) {
                reqLayer = '5';
            }

            if (hash && /^#strate-([0-5])$/.test(hash)) {
                const hZ = hash.replace('#strate-', '');
                reqLayer = hZ === '0' ? 'all' : hZ;
                scrollToMap = fromHashChange;
            } else if (hash && /^#strate-([67])$/.test(hash)) {
                reqLayer = '5';
                scrollToMap = fromHashChange;
            } else if (hash === '#vue-3d') {
                setViewMode('3d');
                scrollToMap = fromHashChange;
            }

            if (reqLayer !== null) {
                setLayerFilter(reqLayer);
                if (hash === '#strate-0' || targetZ === '0') {
                    const veille = findNodeByName('Point de Veille');
                    if (veille) handleEmotionSelect(veille);
                }
            }

            if (!fromHashChange) {
                let initEm = targetName ? findNodeByName(targetName) : null;
                if (!initEm && /^[1-5]$/.test(STATE.layer)) {
                    const atZ = dataset.nodes.filter((n) => String(n.z) === STATE.layer);
                    initEm = atZ.find((e) => e.kind !== 'CENTRE') || atZ[0];
                }
                if (!initEm && (hash === '#strate-0' || targetZ === '0')) {
                    initEm = findNodeByName('Point de Veille');
                }
                if (!initEm) initEm = findNodeByName('Colère') || dataset.nodes[0];

                setLayerFilter(STATE.layer);
                handleEmotionSelect(initEm);
                if (targetView === '3d' || targetView === 'split' || hash === '#vue-3d') {
                    setViewMode(targetView === 'split' ? 'split' : '3d');
                } else {
                    setViewMode('2d');
                }
            }

            if (scrollToMap) {
                const targetEl = document.getElementById('carte-interactive');
                if (targetEl) targetEl.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
            }
        }

        applyUrlState(false);
        window.addEventListener('hashchange', () => applyUrlState(true));

        window.addEventListener('cartograffect:lang-change', () => {
            renderStrataCards();
            updateBottomStatusBar();
            drawActiveViews();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootTaxonomy);
    } else {
        bootTaxonomy();
    }
})();
