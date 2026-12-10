/**
 * CARTOGRAFFECT — Carte 2D Pleine Largeur Tableau 1b Normatif (v3.0, Z=0..5)
 * SPDX-License-Identifier: AGPL-3.0-or-later
 *
 * Fonctionnalités :
 *   - Carte 2D haute résolution pleine largeur (width: 100%, min-height: 75vh, fond #0b0f19)
 *   - Barre unique supérieure : couches (Total, Z=1..5) + sélecteur / recherche d'état
 *   - Ligne unique inférieure : État sélectionné ↔ Opposé exact
 *   - Halo #0b0f19 (4–6 px) sur toutes les étiquettes, titres d'axes hors losange Z=5
 *   - Aucune mention de quadrants (Q1..Q4)
 *   - Compatibilité conservée avec les cartes §7.2 (#strates-z)
 */
(function () {
    'use strict';

    const isEn = () => Boolean(window.CartograffectI18n && window.CartograffectI18n.getLang() === 'en');
    const prefersReducedMotion = () => Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    const BG_HEX = '#0b0f19';

    function normText(s) {
        return String(s || '')
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
    }

    function bootTaxonomy() {
        const TB = window.CartograffectTableau1b;
        if (!TB) return;

        const dataset = TB.buildDataset('A'); // 198 états Tableau 1b
        let selectedNode = dataset.byLabel.get('colère') || dataset.nodes[0];

        const STATE = {
            layer: 'all', // 'all' (Total) | '1' | '2' | '3' | '4' | '5'
            hoveredId: null,
            cam2d: { zoom: 1.0, panX: 0, panY: 0 },
            screenPts2d: [],
            dropdownOpen: false,
            dropdownActiveIdx: -1
        };

        function getNodeColor(n) {
            if (!n) return '#c084fc';
            const fm = TB.FAMILY_META[n.family];
            return fm ? fm.color : '#c084fc';
        }

        function findNodeByName(name) {
            if (!name) return null;
            return dataset.byLabel.get(String(name).trim().toLowerCase()) || null;
        }

        function isVisibleInLayer(n) {
            if (!n) return false;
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

            // Keep selected node inside visible layer when picking Z=1..5
            if (STATE.layer !== 'all' && (!selectedNode || String(selectedNode.z) !== STATE.layer)) {
                const atZ = dataset.nodes.filter((n) => String(n.z) === STATE.layer);
                const pref = atZ.find((n) => n.kind !== 'CENTRE') || atZ[0];
                if (pref) selectedNode = pref;
            }

            updateBottomStatusBar();
            draw2D();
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

            const slice = items.slice(0, 198);
            slice.forEach((n, idx) => {
                const btn = document.createElement('button');
                btn.type = 'button';
                btn.role = 'option';
                btn.className = `state-search-option ${idx === STATE.dropdownActiveIdx ? 'active' : ''}`;
                btn.innerHTML = `
                    <span class="inline-flex items-center gap-2 min-w-0">
                        <span class="w-2 h-2 rounded-full shrink-0" style="background:${getNodeColor(n)}"></span>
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

            // Background #0b0f19
            ctx.fillStyle = BG_HEX;
            ctx.fillRect(0, 0, W, H);

            const zActive = STATE.layer === 'all' ? 5 : Math.max(2, Number(STATE.layer));
            const maxR = Math.max(2, 2 * zActive - 2);

            // Reserve outer space so axis titles always stay outside the outer diamond (including Z=5)
            const padX = Math.min(180, Math.max(116, W * 0.14));
            const padY = Math.min(72, Math.max(48, H * 0.095));
            const availR = Math.max(80, Math.min((W - padX * 2) * 0.5, (H - padY * 2) * 0.5));
            const baseScale = availR / maxR;
            const scale = baseScale * STATE.cam2d.zoom;
            const cx = W / 2 + STATE.cam2d.panX;
            const cy = H / 2 + STATE.cam2d.panY;
            const to2D = (x, y) => [cx + x * scale, cy - y * scale];

            // Uniform subtle background inside the outer L1 diamond (NO quadrants)
            ctx.save();
            ctx.beginPath();
            [[maxR, 0], [0, maxR], [-maxR, 0], [0, -maxR]].forEach(([px, py], i) => {
                const [sx, sy] = to2D(px, py);
                if (i === 0) ctx.moveTo(sx, sy);
                else ctx.lineTo(sx, sy);
            });
            ctx.closePath();
            ctx.fillStyle = 'rgba(15, 23, 42, 0.35)';
            ctx.fill();
            ctx.restore();

            // Concentric L1 diamonds (Z=2..5 in Total; iso-A rings 1/4..1 when Z=3..5; R=2 when Z=1..2)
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
                ctx.strokeStyle = isOuter ? 'rgba(168, 85, 247, 0.52)' : 'rgba(148, 163, 184, 0.16)';
                ctx.lineWidth = isOuter ? 1.6 : 1;
                if (!isOuter) ctx.setLineDash([4, 4]);
                ctx.stroke();
                ctx.restore();

                const [lx, ly] = to2D(0, r);
                const lbl = STATE.layer === 'all'
                    ? `Z=${idx + 2}`
                    : (isSingleHighZ ? ['¼', '½', '¾', `Z=${STATE.layer}`][idx] : `Z=${STATE.layer}`);
                drawHaloText(ctx, lbl, lx + 8, ly - 5, '600 10px "JetBrains Mono", monospace', '#94a3b8', 'left', 'bottom', 4.5);
            });

            // Subtle diagonal guides
            ctx.save();
            for (const [dx, dy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
                const k = maxR / 2;
                const [sx, sy] = to2D(dx * k, dy * k);
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(sx, sy);
                ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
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
            ctx.strokeStyle = 'rgba(148, 163, 184, 0.36)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(tipLeftX - 10, tipLeftY);
            ctx.lineTo(tipRightX + 10, tipRightY);
            ctx.moveTo(tipBottomX, tipBottomY + 10);
            ctx.lineTo(tipTopX, tipTopY - 10);
            ctx.stroke();
            ctx.restore();

            // Axis titles pushed strictly OUTSIDE the Z=5 (or active) diamond with #0b0f19 halo
            drawHaloText(
                ctx,
                en ? 'Expectation +X' : 'Attente +X',
                tipRightX + 18,
                tipRightY,
                '700 12px "Inter", system-ui, sans-serif',
                '#34d399',
                'left',
                'middle',
                5
            );
            drawHaloText(
                ctx,
                en ? 'Expectation −X' : 'Attente −X',
                tipLeftX - 18,
                tipLeftY,
                '700 12px "Inter", system-ui, sans-serif',
                '#fb7185',
                'right',
                'middle',
                5
            );
            drawHaloText(
                ctx,
                en ? 'Control +Y' : 'Contrôle +Y',
                tipTopX,
                tipTopY - 22,
                '700 12px "Inter", system-ui, sans-serif',
                '#7dd3fc',
                'center',
                'bottom',
                5
            );
            drawHaloText(
                ctx,
                en ? 'Control −Y' : 'Contrôle −Y',
                tipBottomX,
                tipBottomY + 22,
                '700 12px "Inter", system-ui, sans-serif',
                '#60a5fa',
                'center',
                'top',
                5
            );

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
                ctx.strokeStyle = '#fbbf24';
                ctx.lineWidth = 2.6;
                ctx.setLineDash([7, 5]);
                ctx.stroke();
                ctx.restore();
            }

            // Draw nodes
            STATE.screenPts2d = [];
            for (const n of visibleNodes) {
                const [sx, sy] = to2D(n.x, n.y);
                const isSel = sel && n.id === sel.id;
                const isAnt = ant && n.id === ant.id && (!sel || n.id !== sel.id);
                const isHov = STATE.hoveredId === n.id;
                const col = getNodeColor(n);
                const baseR = n.kind === 'CANON86' ? 5.8 : (n.kind === 'CENTRE' ? 6.2 : 4.7);
                const r = (isSel || isAnt) ? baseR + 2.2 : baseR;

                if (isSel) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 9, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(244, 114, 182, 0.22)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5.5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#ffffff';
                    ctx.lineWidth = 2.4;
                    ctx.stroke();
                    ctx.restore();
                } else if (isAnt) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 8, 0, Math.PI * 2);
                    ctx.fillStyle = 'rgba(251, 191, 36, 0.18)';
                    ctx.fill();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#fbbf24';
                    ctx.lineWidth = 2.2;
                    ctx.stroke();
                    ctx.restore();
                } else if (isHov) {
                    ctx.save();
                    ctx.beginPath();
                    ctx.arc(sx, sy, r + 5, 0, Math.PI * 2);
                    ctx.strokeStyle = '#f472b6';
                    ctx.lineWidth = 1.8;
                    ctx.stroke();
                    ctx.restore();
                }

                drawMarker(ctx, sx, sy, n.kind, r, col, BG_HEX, 1.4);
                STATE.screenPts2d.push({ id: n.id, sx, sy, r: r + 5 });
            }

            // Labels with #0b0f19 halo (4-6 px) + emphasis on selected and opposite
            const placedBoxes = [];
            const nonKeyCandidates = visibleNodes
                .filter((n) => !(sel && n.id === sel.id) && !(ant && n.id === ant.id) && n.id !== STATE.hoveredId)
                .sort((a, b) => {
                    const pa = a.kind === 'CANON86' ? 2 : (a.kind === 'CENTRE' ? 1 : 0);
                    const pb = b.kind === 'CANON86' ? 2 : (b.kind === 'CENTRE' ? 1 : 0);
                    return pb - pa;
                });

            const computeLabelPos = (n, isHighlighted) => {
                const [sx, sy] = to2D(n.x, n.y);
                if (n.x === 0 && n.y === 0) {
                    return {
                        lx: sx + 12,
                        ly: sy - 14,
                        align: 'left'
                    };
                }
                const angle = Math.atan2(-n.y, n.x);
                const dist = isHighlighted ? 14 : 11;
                return {
                    lx: sx + Math.cos(angle) * dist,
                    ly: sy + Math.sin(angle) * dist,
                    align: n.x > 0.15 ? 'left' : (n.x < -0.15 ? 'right' : 'center')
                };
            };

            // Reserve boxes for highlighted labels first so regular labels never overlap them
            const keyNodes = [];
            if (STATE.hoveredId != null) {
                const hv = dataset.nodes[STATE.hoveredId];
                if (hv && isVisibleInLayer(hv) && (!sel || hv.id !== sel.id) && (!ant || hv.id !== ant.id)) {
                    keyNodes.push({ n: hv, role: 'hover' });
                }
            }
            if (antVisible && ant && (!sel || ant.id !== sel.id)) keyNodes.push({ n: ant, role: 'opposite' });
            if (selVisible && sel) keyNodes.push({ n: sel, role: 'selected' });

            for (const { n } of keyNodes) {
                const { lx, ly, align } = computeLabelPos(n, true);
                ctx.font = '700 13.5px "Inter", system-ui, sans-serif';
                const textW = ctx.measureText(n.label).width + 14;
                const boxX = align === 'left' ? lx - 6 : (align === 'right' ? lx - textW + 6 : lx - textW / 2);
                placedBoxes.push({ x1: boxX, y1: ly - 12, x2: boxX + textW, y2: ly + 12 });
            }

            // Regular labels with 5px #0b0f19 halo
            for (const n of nonKeyCandidates) {
                if (STATE.layer === 'all' && n.kind === 'CENTRE') continue;
                const { lx, ly, align } = computeLabelPos(n, false);
                const font = n.kind === 'CANON86'
                    ? '600 11px "Inter", system-ui, sans-serif'
                    : '500 10.5px "Inter", system-ui, sans-serif';
                ctx.font = font;
                const textW = ctx.measureText(n.label).width;
                const boxX = align === 'left' ? lx : (align === 'right' ? lx - textW : lx - textW / 2);
                const box = { x1: boxX - 3, y1: ly - 9, x2: boxX + textW + 3, y2: ly + 9 };

                const collides = placedBoxes.some((b) => !(box.x2 < b.x1 || box.x1 > b.x2 || box.y2 < b.y1 || box.y1 > b.y2));
                if (collides) continue;
                placedBoxes.push(box);

                const fillColor = n.kind === 'CANON86' ? '#f1f5f9' : '#cbd5e1';
                drawHaloText(ctx, n.label, lx, ly, font, fillColor, align, 'middle', 5);
            }

            // Highlighted labels drawn last on top with 6px #0b0f19 halo + subtle pill border
            for (const { n, role } of keyNodes) {
                const { lx, ly, align } = computeLabelPos(n, true);
                const font = role === 'hover'
                    ? '700 12.5px "Inter", system-ui, sans-serif'
                    : '700 13.5px "Inter", system-ui, sans-serif';
                ctx.font = font;
                const tw = ctx.measureText(n.label).width;
                const pillW = tw + 14;
                const pillH = 22;
                const pillX = align === 'left' ? lx - 7 : (align === 'right' ? lx - tw - 7 : lx - pillW / 2);
                const pillY = ly - pillH / 2;

                ctx.save();
                ctx.fillStyle = 'rgba(11, 15, 25, 0.92)';
                ctx.strokeStyle = role === 'selected' ? '#f472b6' : (role === 'opposite' ? '#fbbf24' : '#94a3b8');
                ctx.lineWidth = role === 'hover' ? 1.2 : 1.7;
                ctx.beginPath();
                if (typeof ctx.roundRect === 'function') {
                    ctx.roundRect(pillX, pillY, pillW, pillH, 6);
                } else {
                    ctx.rect(pillX, pillY, pillW, pillH);
                }
                ctx.fill();
                ctx.stroke();
                ctx.restore();

                const textCol = role === 'selected' ? '#ffffff' : (role === 'opposite' ? '#fde68a' : '#f8fafc');
                drawHaloText(ctx, n.label, lx, ly, font, textCol, align, 'middle', 6);
            }
        }

        // ===================== SELECTION SYNC =====================
        function handleEmotionSelect(em) {
            if (!em) return;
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
            draw2D();
        }

        // ===================== INTERACTIONS SOURIS / CLAVIER =====================
        function hitTest(pts, mx, my) {
            let best = null;
            let bestD = Infinity;
            for (const p of pts) {
                const d = Math.hypot(mx - p.sx, my - p.sy);
                if (d <= p.r + 4 && d < bestD) {
                    bestD = d;
                    best = p.id;
                }
            }
            return best;
        }

        function showTooltip(id, clientX, clientY) {
            if (!tooltipEl) return;
            if (id == null) {
                tooltipEl.style.opacity = '0';
                return;
            }
            const n = dataset.nodes[id];
            if (!n) {
                tooltipEl.style.opacity = '0';
                return;
            }
            tooltipEl.innerHTML = `
                <div class="font-bold text-white">${n.label}</div>
                <div class="font-mono text-[11px] text-pink-300">(${n.xFrac}, ${n.yFrac}, Z=${n.z})</div>
                <div class="text-[10px] text-amber-300 font-mono">↔ ${n.partnerLabel}</div>
            `;
            tooltipEl.style.left = `${Math.min(clientX + 14, window.innerWidth - 220)}px`;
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
                    const hit = hitTest(STATE.screenPts2d, e.clientX - r.left, e.clientY - r.top);
                    if (hit != null && dataset.nodes[hit]) handleEmotionSelect(dataset.nodes[hit]);
                }
                drag2d = null;
            });
            canvas2d.addEventListener('mousemove', (e) => {
                if (drag2d) return;
                const r = canvas2d.getBoundingClientRect();
                const hit = hitTest(STATE.screenPts2d, e.clientX - r.left, e.clientY - r.top);
                if (hit !== STATE.hoveredId) {
                    STATE.hoveredId = hit;
                    canvas2d.style.cursor = hit != null ? 'pointer' : 'grab';
                    draw2D();
                }
                showTooltip(hit, e.clientX, e.clientY);
            });
            canvas2d.addEventListener('mouseleave', () => {
                STATE.hoveredId = null;
                showTooltip(null, 0, 0);
                draw2D();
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

        // Layer buttons bindings
        document.querySelectorAll('#layerPillsBar .layer-tab-btn').forEach((btn) => {
            btn.addEventListener('click', () => setLayerFilter(btn.dataset.z));
        });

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

        if (typeof ResizeObserver !== 'undefined' && canvas2d && canvas2d.parentElement) {
            new ResizeObserver(() => draw2D()).observe(canvas2d.parentElement);
        }
        window.addEventListener('resize', draw2D);

        // ===================== BOOTSTRAP =====================
        renderStrataCards();

        const params = new URLSearchParams(window.location.search);
        const targetName = params.get('id') || params.get('highlight');
        const targetZ = params.get('z');
        const hash = window.location.hash;

        if (targetZ && /^[1-5]$/.test(targetZ)) {
            STATE.layer = targetZ;
        } else if (targetZ && /^[67]$/.test(targetZ)) {
            STATE.layer = '5';
        } else if (hash && /^#strate-([1-5])$/.test(hash)) {
            STATE.layer = hash.replace('#strate-', '');
        } else if (hash && /^#strate-([67])$/.test(hash)) {
            STATE.layer = '5';
        }

        let initEm = targetName ? findNodeByName(targetName) : null;
        if (!initEm && /^[1-5]$/.test(STATE.layer)) {
            const atZ = dataset.nodes.filter((n) => String(n.z) === STATE.layer);
            initEm = atZ.find((e) => e.kind !== 'CENTRE') || atZ[0];
        }
        if (!initEm) initEm = findNodeByName('Colère') || dataset.nodes[0];

        setLayerFilter(STATE.layer);
        handleEmotionSelect(initEm);

        window.addEventListener('cartograffect:lang-change', () => {
            renderStrataCards();
            updateBottomStatusBar();
            draw2D();
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootTaxonomy);
    } else {
        bootTaxonomy();
    }
})();
