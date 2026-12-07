/* ==========================================================================
   CARTOGRAFFECT — Explorateur Option A : Couronne L1 pure + Gradient E/I
   2D (D3.js v7) + 3D (Three.js r128) synchronisés sur lexicon176_radial_web.json
   ========================================================================== */
(function () {
  "use strict";

  const DATA_URL = "./data/lexicon176_radial_web.json";

  // Encodage visuel exact du gradient Inhibiteur -> Excitateur (Option A)
  const REGIME_STYLES = {
    centre_suspension: {
      color: "#0F172A",
      stroke: "#FFFFFF",
      r2d: 6,
      r3d: 0.24,
      fillMode: "square",
      halo: "none",
      labelShort: "Centre",
      betaLabel: "0.0",
    },
    inhibition_profonde: {
      color: "#1D4ED8",
      stroke: "#1D4ED8",
      haloColor: "#93C5FD",
      r2d: 5,
      r3d: 0.19,
      fillMode: "hollow",
      halo: "thin_blue",
      labelShort: "Inhib. profonde",
      betaLabel: "-1.0",
    },
    inhibition_moderee: {
      color: "#0284C7",
      stroke: "#0284C7",
      haloColor: "#7DD3FC",
      r2d: 6,
      r3d: 0.22,
      fillMode: "semi",
      halo: "light_sky",
      labelShort: "Inhib. modérée",
      betaLabel: "-0.5",
    },
    equilibre_EI: {
      color: "#64748B",
      stroke: "#070b14",
      r2d: 7,
      r3d: 0.25,
      fillMode: "solid",
      halo: "none",
      labelShort: "Équilibre E/I",
      betaLabel: "0.0",
    },
    excitation_soutenue: {
      color: "#EA580C",
      stroke: "#070b14",
      haloColor: "#FB923C",
      r2d: 8.5,
      r3d: 0.29,
      fillMode: "solid",
      halo: "amber",
      labelShort: "Excit. soutenue",
      betaLabel: "+0.5",
    },
    excitation_maximale: {
      color: "#DC2626",
      stroke: "#070b14",
      haloColor: "#EF4444",
      r2d: 10,
      r3d: 0.34,
      fillMode: "solid",
      halo: "double_red",
      labelShort: "Excit. maximale",
      betaLabel: "+1.0",
    },
    prototype_z2: {
      color: "#EA580C",
      stroke: "#FDE68A",
      haloColor: "#FDE68A",
      r2d: 8.5,
      r3d: 0.31,
      fillMode: "prototype",
      halo: "canonical_ring",
      labelShort: "Prototype Z=2",
      betaLabel: "+1.0",
    },
  };

  const LEGEND_ORDER = [
    "inhibition_profonde",
    "inhibition_moderee",
    "equilibre_EI",
    "excitation_soutenue",
    "excitation_maximale",
    "prototype_z2",
    "centre_suspension",
  ];

  const QUADRANT_COLORS = {
    Q1: "#10B981",
    Q2: "#F43F5E",
    Q3: "#8B5CF6",
    Q4: "#06B6D4",
    Axis: "#F59E0B",
    Centre: "#0F172A",
  };

  const state = {
    dataset: null,
    entries: [],
    pairs: [],
    byId: new Map(),
    byLabel: new Map(),
    ringMeta: new Map(),
    selectedId: null, // Repos par défaut (aucune corde au repos)
    hoveredId: null,
    active2DStratum: 5, // 2..7 ou "all"
    showZ6Z7: false,
    showL2Rival: false,
    showAllChords: false,
    colorMode3D: "ei", // "ei" | "quadrant"
    layoutMode: "split", // "split" | "2d" | "3d"
    filters: {
      search: "",
      z: "all",
      geom: "all",
      regime: "all",
    },
    d3Api: null,
    threeApi: null,
  };

  function stripAccents(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .trim();
  }

  function formatSigned(val, decimals) {
    const num = Number(val) || 0;
    const fixed = num.toFixed(decimals);
    if (num > 0) return "+" + fixed;
    return fixed;
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getRegimeStyle(entry) {
    return REGIME_STYLES[entry.ei_regime] || REGIME_STYLES.equilibre_EI;
  }

  function getQuadrantKey(entry) {
    if (entry.type_geom === "Centre") return "Centre";
    if (entry.X_crown === 0 || entry.Y_crown === 0) return "Axis";
    if (entry.X_crown > 0 && entry.Y_crown > 0) return "Q1";
    if (entry.X_crown < 0 && entry.Y_crown > 0) return "Q2";
    if (entry.X_crown < 0 && entry.Y_crown < 0) return "Q3";
    return "Q4";
  }

  function getScopeEntries() {
    if (state.showZ6Z7) return state.entries;
    return state.entries.filter((e) => e.Z <= 5);
  }

  function matchesFilter(entry) {
    if (!state.showZ6Z7 && entry.Z > 5) return false;
    if (state.filters.z !== "all" && entry.Z !== Number(state.filters.z)) return false;
    if (state.filters.geom !== "all" && entry.type_geom !== state.filters.geom) return false;
    if (state.filters.regime !== "all" && entry.ei_regime !== state.filters.regime) return false;

    const q = stripAccents(state.filters.search);
    if (q) {
      const hay = stripAccents(
        `${entry.label_fr} ${entry.antagonist_label} ${entry.type_geom} ${entry.ei_regime} Z${entry.Z}`
      );
      if (!hay.includes(q)) return false;
    }
    return true;
  }

  function getActiveId() {
    return state.hoveredId !== null ? state.hoveredId : state.selectedId;
  }

  function getActivePair() {
    const activeId = getActiveId();
    if (activeId === null) return { p1: null, p2: null };
    const p1 = state.byId.get(activeId) || null;
    if (!p1) return { p1: null, p2: null };
    const p2 = state.byId.get(p1.antagonist_id) || p1;
    return { p1, p2 };
  }

  function getLateralSymmetryAxis(entry) {
    if (!entry || entry.type_geom !== "Laterale") return "";
    // Dans Q1/Q3 (X*Y > 0), l'antagoniste (-Y, -X) est la réflexion par rapport à y = -x.
    // Dans Q2/Q4 (X*Y < 0), l'antagoniste (Y, X) est la réflexion par rapport à y = x.
    return entry.X_crown * entry.Y_crown < 0 ? "y = x" : "y = −x";
  }

  function buildMiniGlyphSvg(regimeKey) {
    const s = REGIME_STYLES[regimeKey];
    if (!s) return "";
    if (regimeKey === "centre_suspension") {
      return `<svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true"><rect x="-5.5" y="-5.5" width="11" height="11" rx="1.5" fill="#0F172A" stroke="#FFFFFF" stroke-width="1.8"/></svg>`;
    }
    if (regimeKey === "inhibition_profonde") {
      return `<svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true"><circle r="7.8" fill="none" stroke="#93C5FD" stroke-opacity="0.6" stroke-width="1.2"/><circle r="4.6" fill="#070b14" stroke="#1D4ED8" stroke-width="2.1"/></svg>`;
    }
    if (regimeKey === "inhibition_moderee") {
      return `<svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true"><circle r="8.2" fill="none" stroke="#7DD3FC" stroke-opacity="0.45" stroke-width="1.2"/><circle r="5.4" fill="#0284C7" fill-opacity="0.45" stroke="#0284C7" stroke-width="1.8"/></svg>`;
    }
    if (regimeKey === "equilibre_EI") {
      return `<svg width="20" height="20" viewBox="-10 -10 20 20" aria-hidden="true"><circle r="6" fill="#64748B" stroke="#0f172a" stroke-width="1.2"/></svg>`;
    }
    if (regimeKey === "excitation_soutenue") {
      return `<svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true"><circle r="9.5" fill="#F59E0B" fill-opacity="0.22" stroke="#FB923C" stroke-opacity="0.55" stroke-width="1.2"/><circle r="6.5" fill="#EA580C"/></svg>`;
    }
    if (regimeKey === "excitation_maximale") {
      return `<svg width="24" height="24" viewBox="-12 -12 24 24" aria-hidden="true"><circle r="11" fill="none" stroke="#EF4444" stroke-opacity="0.35" stroke-width="1.2"/><circle r="9" fill="#EF4444" fill-opacity="0.2" stroke="#EF4444" stroke-opacity="0.65" stroke-width="1.2"/><circle r="6.8" fill="#DC2626"/></svg>`;
    }
    return `<svg width="22" height="22" viewBox="-11 -11 22 22" aria-hidden="true"><circle r="9.2" fill="none" stroke="#FDE68A" stroke-width="1.6"/><circle r="6" fill="#EA580C"/></svg>`;
  }

  function showTooltip(event, entry) {
    const tip = document.getElementById("radialTooltip");
    if (!tip || !entry) return;
    const reg = state.ringMeta.get(entry.ei_regime);
    const antag = state.byId.get(entry.antagonist_id);
    const beta1 = formatSigned(entry.beta_EI, 1);
    const beta2 = antag ? formatSigned(antag.beta_EI, 1) : beta1;
    const legacyTag = entry.legacy_v1_Y_coupling
      ? `<div class="mt-1"><span class="legacy-badge">legacy_v1_Y_coupling</span></div>`
      : "";
    tip.innerHTML = `
      <div class="font-bold text-white">${escapeHtml(entry.label_fr)} <span class="text-slate-400 font-mono font-normal">#${entry.id} &bull; Z=${entry.Z}</span></div>
      <div class="text-slate-300 mt-0.5">Couronne L<sub>1</sub> : <code>(${entry.X_crown}, ${entry.Y_crown}, ${entry.Z})</code> &bull; ${escapeHtml(entry.type_geom)}</div>
      <div class="text-slate-300">&beta;<sub>E/I</sub> = <code>${beta1}</code> <span class="text-slate-400">(${escapeHtml(reg ? reg.short_fr : entry.ei_regime)})</span></div>
      <div class="text-sky-300 mt-1">Antagoniste : <strong>${escapeHtml(entry.antagonist_label)}</strong> [${beta2}] (&Delta;&beta; = ${formatSigned(entry.delta_beta_EI, 1)})</div>
      ${legacyTag}
    `;
    const pad = 14;
    const x = Math.min(window.innerWidth - 310, event.clientX + pad);
    const y = Math.min(window.innerHeight - 155, event.clientY + pad);
    tip.style.left = `${Math.max(8, x)}px`;
    tip.style.top = `${Math.max(8, y)}px`;
    tip.style.opacity = "1";
  }

  function hideTooltip() {
    const tip = document.getElementById("radialTooltip");
    if (tip) tip.style.opacity = "0";
  }

  function renderRingLegend() {
    const container = document.getElementById("ringLegendChips");
    if (!container || !state.dataset) return;
    const counts = state.dataset.meta.counts.by_ei_regime || {};

    container.innerHTML = LEGEND_ORDER.map((regimeKey) => {
      const style = REGIME_STYLES[regimeKey];
      const isEq = regimeKey === "equilibre_EI";
      const isActive = state.filters.regime === regimeKey;
      const cls = ["ring-chip", isEq ? "is-equilibrium" : "", isActive ? "is-active" : ""]
        .filter(Boolean)
        .join(" ");
      const count = counts[regimeKey] ?? 0;
      return `
        <button type="button" class="${cls}" data-legend-regime="${escapeHtml(regimeKey)}">
          ${buildMiniGlyphSvg(regimeKey)}
          <span class="font-semibold">${escapeHtml(style.labelShort)}</span>
          <span class="font-mono text-[10px] text-slate-400">[${style.betaLabel}] &bull; ${count}</span>
        </button>
      `;
    }).join("");

    container.querySelectorAll("[data-legend-regime]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const regime = btn.getAttribute("data-legend-regime");
        state.filters.regime = state.filters.regime === regime ? "all" : regime;
        const sel = document.getElementById("filterRegime");
        if (sel) sel.value = state.filters.regime;
        renderAll();
      });
    });
  }

  function renderScopeAndStratumControls() {
    const scopeEl = document.getElementById("scopeStatusLabel");
    if (scopeEl) {
      const n = getScopeEntries().length;
      scopeEl.textContent = state.showZ6Z7
        ? `Portée active : Z = 0..7 (${n} entrées)`
        : `Portée active : Z = 0..5 (${n} entrées)`;
    }

    const zFilter = document.getElementById("filterZ");
    if (zFilter) {
      Array.from(zFilter.options).forEach((opt) => {
        if (opt.value === "6" || opt.value === "7") {
          opt.disabled = !state.showZ6Z7;
        }
      });
      if (!state.showZ6Z7 && (state.filters.z === "6" || state.filters.z === "7")) {
        state.filters.z = "all";
        zFilter.value = "all";
      }
    }

    if (!state.showZ6Z7 && (state.active2DStratum === 6 || state.active2DStratum === 7)) {
      state.active2DStratum = 5;
    }

    document.querySelectorAll("[data-2d-z]").forEach((btn) => {
      const val = btn.getAttribute("data-2d-z");
      if (val === "6" || val === "7") {
        btn.disabled = !state.showZ6Z7;
      }
      const isMatch = val === "all" ? state.active2DStratum === "all" : Number(val) === state.active2DStratum;
      btn.classList.toggle("is-active", isMatch);
    });
  }

  function renderPairInspector() {
    const box = document.getElementById("pairInspectorBody");
    const swapBtn = document.getElementById("swapAntagonistBtn");
    if (!box) return;

    const { p1, p2 } = getActivePair();
    if (!p1 || !p2) {
      if (swapBtn) swapBtn.disabled = true;
      box.innerHTML = `
        <div class="p-4 rounded-2xl bg-slate-900/75 border border-slate-800 text-xs sm:text-sm text-slate-300 space-y-2">
          <div class="font-semibold text-white">État de repos (aucune corde affichée)</div>
          <p class="leading-relaxed text-slate-400">
            Survolez ou cliquez sur un nœud de la couronne 2D, sur une sphère 3D, ou sur une ligne du navigateur lexical pour tracer sa corde d'antagonisme <code>&Ascr;</code> et afficher son contraste E/I.
          </p>
        </div>
      `;
      return;
    }

    if (swapBtn) swapBtn.disabled = p1.id === p2.id;
    const isPreviewOnly = state.hoveredId !== null && state.hoveredId !== state.selectedId;
    const reg1 = state.ringMeta.get(p1.ei_regime);
    const reg2 = state.ringMeta.get(p2.ei_regime);
    const s1 = getRegimeStyle(p1);
    const s2 = getRegimeStyle(p2);

    const beta1Txt = formatSigned(p1.beta_EI, 1);
    const beta2Txt = formatSigned(p2.beta_EI, 1);
    const deltaTxt = formatSigned(p1.delta_beta_EI, 1);

    let chordExplain = "";
    if (p1.type_geom === "Centre") {
      chordExplain = `Opérateur central <code>(0, 0, ${p1.Z})</code> : point fixe de l'antagonisme, <code>&beta;<sub>E/I</sub> = 0.0</code>.`;
    } else if (p1.type_geom === "Laterale") {
      const symAxis = getLateralSymmetryAxis(p1);
      chordExplain = `<strong>Corde latérale symétrique hors centre</strong> (réflexion par rapport à <code>${symAxis}</code>) reliant <code>(${p1.X_crown}, ${p1.Y_crown})</code> à <code>(${p2.X_crown}, ${p2.Y_crown})</code> sans passer par <code>(0, 0)</code>.`;
    } else {
      chordExplain = `<strong>Corde ${escapeHtml(p1.type_geom.toLowerCase())}</strong> traversant exactement l'origine <code>(0, 0)</code> entre <code>(${p1.X_crown}, ${p1.Y_crown})</code> et <code>(${p2.X_crown}, ${p2.Y_crown})</code>.`;
    }

    const legacyBlock = p1.legacy_v1_Y_coupling
      ? `
        <div class="p-3 rounded-xl bg-amber-950/30 border border-amber-500/30 text-xs text-amber-200 space-y-1">
          <div class="flex items-center gap-2">
            <span class="legacy-badge">legacy_v1_Y_coupling</span>
            <span class="font-semibold">Paire Q2 &harr; Q4 conservée verbatim</span>
          </div>
          <p class="text-[11px] text-amber-100/80 leading-relaxed">
            ${escapeHtml(state.dataset.radial_gradient_legend.legacy_v1_Y_coupling_note_fr)}
          </p>
        </div>
      `
      : "";

    box.innerHTML = `
      <div class="contrast-banner space-y-1.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-300">
          <span>${isPreviewOnly ? "SURVOL EN COURS" : "PAIRE VERROUILLÉE"} &bull; CONTRASTE E/I</span>
          <span>&Delta;&beta;<sub>E/I</sub> = <strong class="text-white">${deltaTxt}</strong></span>
        </div>
        <div class="text-sm sm:text-base font-bold text-white flex flex-wrap items-center gap-2">
          <span>${escapeHtml(p1.label_fr)}</span>
          <span class="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-700">[${beta1Txt}]</span>
          <span class="text-slate-400">&harr;</span>
          <span>${escapeHtml(p2.label_fr)}</span>
          <span class="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-900/90 border border-slate-700">[${beta2Txt}]</span>
        </div>
        <div class="text-[11px] font-mono text-slate-300">
          Transition : &beta;<sub>1</sub> (${beta1Txt}) &rarr; &beta;<sub>2</sub> (${beta2Txt}) &bull; A<sub>ring</sub> : ${p1.A_ring.toFixed(2)} &rarr; ${p2.A_ring.toFixed(2)}
        </div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-pink-500/45 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-mono uppercase tracking-wider text-pink-300">État P<sub>1</sub></span>
            <span class="text-[11px] font-mono text-slate-400">#${p1.id} &bull; Z=${p1.Z}</span>
          </div>
          <div class="text-base font-bold text-white flex items-center gap-2">
            ${buildMiniGlyphSvg(p1.ei_regime)}
            <span>${escapeHtml(p1.label_fr)}</span>
          </div>
          <div class="text-xs font-mono text-slate-300">
            (${p1.X_crown}, ${p1.Y_crown}, ${p1.Z}) &bull; ${escapeHtml(p1.type_geom)}
          </div>
          <div class="text-[11px] text-slate-400">
            ${escapeHtml(reg1 ? reg1.label_fr : s1.labelShort)}
          </div>
        </div>

        <div class="p-3.5 rounded-2xl bg-slate-900/90 border border-sky-400/45 space-y-1.5">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[11px] font-mono uppercase tracking-wider text-sky-300">Antagoniste épinglé P<sub>2</sub></span>
            <span class="text-[11px] font-mono text-slate-400">#${p2.id} &bull; Z=${p2.Z}</span>
          </div>
          <div class="text-base font-bold text-white flex items-center gap-2">
            ${buildMiniGlyphSvg(p2.ei_regime)}
            <span>${escapeHtml(p2.label_fr)}</span>
          </div>
          <div class="text-xs font-mono text-slate-300">
            (${p2.X_crown}, ${p2.Y_crown}, ${p2.Z}) &bull; ${escapeHtml(p2.type_geom)}
          </div>
          <div class="text-[11px] text-slate-400">
            ${escapeHtml(reg2 ? reg2.label_fr : s2.labelShort)}
          </div>
        </div>
      </div>

      <div class="p-3 rounded-xl bg-slate-950/75 border border-slate-800 text-xs text-slate-300 leading-relaxed">
        ${chordExplain}
      </div>

      ${legacyBlock}
    `;
  }

  function renderLexicalBrowser() {
    const listEl = document.getElementById("lexicalList");
    const countEl = document.getElementById("lexicalCountInfo");
    const pinnedSlot = document.getElementById("pinnedAntagonistSlot");
    if (!listEl || !countEl || !pinnedSlot) return;

    const scopeEntries = getScopeEntries();
    const filtered = scopeEntries.filter(matchesFilter);
    const { p1, p2 } = getActivePair();

    countEl.textContent = `${filtered.length} entrée(s) affichée(s) sur ${scopeEntries.length} (${state.showZ6Z7 ? "Z = 0..7" : "Z = 0..5"})`;

    const antagInFiltered = p2 ? filtered.some((e) => e.id === p2.id) : true;
    if (p1 && p2 && p2.id !== p1.id && !antagInFiltered) {
      pinnedSlot.classList.remove("hidden");
      pinnedSlot.innerHTML = `
        <div class="p-3 rounded-xl bg-sky-950/35 border border-sky-400/50 space-y-1.5">
          <div class="flex items-center justify-between gap-2 text-[11px] font-mono text-sky-300">
            <span>ANTAGONISTE ÉPINGLÉ (hors filtre actif)</span>
            <span>#${p2.id} &bull; Z=${p2.Z}</span>
          </div>
          <button type="button" data-select-id="${p2.id}" class="lex-row is-antagonist">
            <div class="flex items-center justify-between gap-2">
              <div class="flex items-center gap-2 font-semibold text-white text-sm">
                ${buildMiniGlyphSvg(p2.ei_regime)}
                <span>${escapeHtml(p2.label_fr)}</span>
                ${p2.legacy_v1_Y_coupling ? '<span class="legacy-badge">legacy_v1_Y_coupling</span>' : ""}
              </div>
              <span class="font-mono text-xs text-sky-300">&beta;=${formatSigned(p2.beta_EI, 1)} &bull; (${p2.X_crown}, ${p2.Y_crown})</span>
            </div>
          </button>
        </div>
      `;
    } else {
      pinnedSlot.classList.add("hidden");
      pinnedSlot.innerHTML = "";
    }

    if (filtered.length === 0) {
      listEl.innerHTML = `<div class="p-4 rounded-xl bg-slate-900/70 border border-slate-800 text-xs text-slate-400">Aucune entrée ne correspond aux filtres courants.</div>`;
    } else {
      listEl.innerHTML = filtered
        .map((e) => {
          const isSel = p1 && e.id === p1.id;
          const isAntag = p1 && p2 && e.id === p2.id && p2.id !== p1.id;
          const cls = ["lex-row", isSel ? "is-selected" : "", isAntag ? "is-antagonist" : ""]
            .filter(Boolean)
            .join(" ");
          const roleTag = isSel
            ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-pink-500/25 text-pink-200 border border-pink-400/40">P<sub>1</sub></span>`
            : isAntag
            ? `<span class="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-500/25 text-sky-200 border border-sky-400/40">P<sub>2</sub> épinglé</span>`
            : "";
          return `
            <button type="button" data-select-id="${e.id}" class="${cls}">
              <div class="flex flex-wrap items-center justify-between gap-2">
                <div class="flex items-center gap-2 min-w-0">
                  ${buildMiniGlyphSvg(e.ei_regime)}
                  <span class="font-semibold text-white text-sm truncate">${escapeHtml(e.label_fr)}</span>
                  ${roleTag}
                  ${e.legacy_v1_Y_coupling ? '<span class="legacy-badge">legacy_v1_Y_coupling</span>' : ""}
                </div>
                <div class="font-mono text-[11px] text-slate-300">
                  Z=${e.Z} &bull; ${escapeHtml(e.type_geom)} &bull; &beta;=${formatSigned(e.beta_EI, 1)}
                </div>
              </div>
              <div class="mt-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>Couronne (${e.X_crown}, ${e.Y_crown}, ${e.Z})</span>
                <span>&harr; ${escapeHtml(e.antagonist_label)}</span>
              </div>
            </button>
          `;
        })
        .join("");
    }

    document.querySelectorAll("[data-select-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-select-id"));
        selectEntryById(id);
      });
    });
  }

  /* ========================================================================
     2D D3.js v7 VIEW — Couronne L1 pure & Étiquettes externes anti-collision
     ======================================================================== */
  function init2DView() {
    const container = document.getElementById("canvas2D");
    if (!container || typeof d3 === "undefined") return;
    container.innerHTML = "";

    const svg = d3
      .select(container)
      .append("svg")
      .attr("viewBox", "0 0 860 700")
      .attr("preserveAspectRatio", "xMidYMid meet");

    // Fond cliquable pour revenir à l'état repos
    svg
      .append("rect")
      .attr("width", 860)
      .attr("height", 700)
      .attr("fill", "transparent")
      .on("click", () => {
        if (state.selectedId !== null) {
          state.selectedId = null;
          renderAll();
        }
      });

    const zoomRoot = svg.append("g").attr("class", "zoom-root");
    const gridLayer = zoomRoot.append("g").attr("class", "grid-layer");
    const chordLayer = zoomRoot.append("g").attr("class", "chord-layer");
    const nodesLayer = zoomRoot.append("g").attr("class", "nodes-layer");
    const labelLayer = zoomRoot.append("g").attr("class", "label-layer");

    const zoomBehavior = d3
      .zoom()
      .scaleExtent([0.65, 5.0])
      .filter((event) => {
        // Ne jamais capturer la molette de défilement de la page
        if (event.type === "wheel") return false;
        return event.type === "mousedown" || event.type === "touchstart" || event.type === "dblclick";
      })
      .on("zoom", (event) => {
        zoomRoot.attr("transform", event.transform);
      });

    svg.call(zoomBehavior);

    state.d3Api = {
      svg,
      zoomBehavior,
      gridLayer,
      chordLayer,
      nodesLayer,
      labelLayer,
    };

    document.getElementById("zoomIn2DBtn")?.addEventListener("click", () => {
      svg.transition().duration(180).call(zoomBehavior.scaleBy, 1.26);
    });
    document.getElementById("zoomOut2DBtn")?.addEventListener("click", () => {
      svg.transition().duration(180).call(zoomBehavior.scaleBy, 1 / 1.26);
    });
    document.getElementById("reset2DBtn")?.addEventListener("click", () => {
      svg.transition().duration(220).call(zoomBehavior.transform, d3.zoomIdentity);
    });
  }

  function drawNodeGlyph2D(group, entry, isPinned, role) {
    const s = getRegimeStyle(entry);

    if (isPinned) {
      group
        .append("circle")
        .attr("r", s.r2d + 6.5)
        .attr("fill", "none")
        .attr("stroke", role === "p1" ? "#F472B6" : "#38BDF8")
        .attr("stroke-width", 2.2);
    }

    if (entry.ei_regime === "centre_suspension") {
      group
        .append("rect")
        .attr("x", -6)
        .attr("y", -6)
        .attr("width", 12)
        .attr("height", 12)
        .attr("rx", 1.5)
        .attr("fill", "#0F172A")
        .attr("stroke", "#FFFFFF")
        .attr("stroke-width", 2);
      return;
    }

    // Halos concentriques selon ei_regime
    if (s.halo === "thin_blue") {
      group
        .append("circle")
        .attr("r", 8.5)
        .attr("fill", "none")
        .attr("stroke", "#93C5FD")
        .attr("stroke-opacity", 0.52)
        .attr("stroke-width", 1.3);
    } else if (s.halo === "light_sky") {
      group
        .append("circle")
        .attr("r", 9.5)
        .attr("fill", "none")
        .attr("stroke", "#7DD3FC")
        .attr("stroke-opacity", 0.40)
        .attr("stroke-width", 1.4);
    } else if (s.halo === "amber") {
      group
        .append("circle")
        .attr("r", 13.5)
        .attr("fill", "#F59E0B")
        .attr("fill-opacity", 0.20)
        .attr("stroke", "#FB923C")
        .attr("stroke-opacity", 0.50)
        .attr("stroke-width", 1.4);
    } else if (s.halo === "double_red") {
      group
        .append("circle")
        .attr("r", 18)
        .attr("fill", "none")
        .attr("stroke", "#EF4444")
        .attr("stroke-opacity", 0.34)
        .attr("stroke-width", 1.2);
      group
        .append("circle")
        .attr("r", 14)
        .attr("fill", "#EF4444")
        .attr("fill-opacity", 0.22)
        .attr("stroke", "#EF4444")
        .attr("stroke-opacity", 0.65)
        .attr("stroke-width", 1.4);
    } else if (s.halo === "canonical_ring") {
      group
        .append("circle")
        .attr("r", 12.5)
        .attr("fill", "none")
        .attr("stroke", "#FDE68A")
        .attr("stroke-width", 2);
    }

    // Disque principal
    if (s.fillMode === "hollow") {
      group
        .append("circle")
        .attr("r", s.r2d)
        .attr("fill", "#070b14")
        .attr("stroke", s.stroke)
        .attr("stroke-width", 2.2);
    } else if (s.fillMode === "semi") {
      group
        .append("circle")
        .attr("r", s.r2d)
        .attr("fill", s.color)
        .attr("fill-opacity", 0.45)
        .attr("stroke", s.stroke)
        .attr("stroke-width", 2);
    } else {
      group
        .append("circle")
        .attr("r", s.r2d)
        .attr("fill", s.color)
        .attr("stroke", s.fillMode === "prototype" ? "#070b14" : "#070b14")
        .attr("stroke-width", 1.3);
    }
  }

  function resolveColumnCollisions(items, minGap, minY, maxY) {
    if (items.length <= 1) return;
    items.sort((a, b) => a.ty - b.ty);
    for (let i = 1; i < items.length; i++) {
      if (items[i].ty - items[i - 1].ty < minGap) {
        items[i].ty = items[i - 1].ty + minGap;
      }
    }
    const overflowBottom = items[items.length - 1].ty - maxY;
    if (overflowBottom > 0) {
      items[items.length - 1].ty = maxY;
      for (let i = items.length - 2; i >= 0; i--) {
        if (items[i + 1].ty - items[i].ty < minGap) {
          items[i].ty = items[i + 1].ty - minGap;
        }
      }
    }
    if (items[0].ty < minY) {
      items[0].ty = minY;
      for (let i = 1; i < items.length; i++) {
        if (items[i].ty - items[i - 1].ty < minGap) {
          items[i].ty = items[i - 1].ty + minGap;
        }
      }
    }
  }

  function render2DView() {
    const api = state.d3Api;
    if (!api) return;

    api.gridLayer.selectAll("*").remove();
    api.chordLayer.selectAll("*").remove();
    api.nodesLayer.selectAll("*").remove();
    api.labelLayer.selectAll("*").remove();

    const { p1, p2 } = getActivePair();
    const scopeEntries = getScopeEntries();
    const isSuperposed = state.active2DStratum === "all";
    const maxZVisible = state.showZ6Z7 ? 7 : 5;
    const displayZ = isSuperposed ? maxZVisible : Math.max(2, Number(state.active2DStratum));
    const R = 2 * displayZ - 2;

    // Zone carrée centrale [185, 675] x [105, 595] (rayon 245 px) laissant de larges marges externes
    const cx = 430;
    const cy = 350;
    const pxRadius = 235;
    const pxPerUnit = pxRadius / R;
    const sx = (x) => cx + x * pxPerUnit;
    const sy = (y) => cy - y * pxPerUnit;

    // Axes X et Y + deux diagonales discrètes en pointillés pâles (aucun rayon ni losange intérieur)
    api.gridLayer
      .append("line")
      .attr("x1", sx(-R * 1.12))
      .attr("y1", cy)
      .attr("x2", sx(R * 1.12))
      .attr("y2", cy)
      .attr("stroke", "rgba(148,163,184,0.34)")
      .attr("stroke-width", 1.15);

    api.gridLayer
      .append("line")
      .attr("x1", cx)
      .attr("y1", sy(-R * 1.12))
      .attr("x2", cx)
      .attr("y2", sy(R * 1.12))
      .attr("stroke", "rgba(148,163,184,0.34)")
      .attr("stroke-width", 1.15);

    const dR = R * 0.62;
    [
      [-dR, -dR, dR, dR],
      [-dR, dR, dR, -dR],
    ].forEach(([x1, y1, x2, y2]) => {
      api.gridLayer
        .append("line")
        .attr("x1", sx(x1))
        .attr("y1", sy(y1))
        .attr("x2", sx(x2))
        .attr("y2", sy(y2))
        .attr("stroke", "rgba(148,163,184,0.16)")
        .attr("stroke-width", 1)
        .attr("stroke-dasharray", "4 5");
    });

    // Losange L1 principal unique
    const diamondPts = [
      [sx(0), sy(R)],
      [sx(R), sy(0)],
      [sx(0), sy(-R)],
      [sx(-R), sy(0)],
    ]
      .map((p) => p.join(","))
      .join(" ");

    api.gridLayer
      .append("polygon")
      .attr("points", diamondPts)
      .attr("fill", "rgba(15, 23, 42, 0.28)")
      .attr("stroke", "rgba(226, 232, 240, 0.72)")
      .attr("stroke-width", 1.8);

    // Case optionnelle Contour rival L2 (Prédiction P1)
    if (state.showL2Rival) {
      api.gridLayer
        .append("circle")
        .attr("cx", cx)
        .attr("cy", cy)
        .attr("r", R * pxPerUnit)
        .attr("fill", "none")
        .attr("stroke", "rgba(56, 189, 248, 0.58)")
        .attr("stroke-width", 1.4)
        .attr("stroke-dasharray", "6 4");
    }

    // Étiquettes d'axes aux extrémités
    api.gridLayer
      .append("text")
      .attr("x", sx(R * 1.14))
      .attr("y", cy - 7)
      .attr("text-anchor", "end")
      .attr("fill", "rgba(148,163,184,0.85)")
      .attr("font-size", "10.5px")
      .attr("font-family", "JetBrains Mono, monospace")
      .text("+X Attente / Valence");

    api.gridLayer
      .append("text")
      .attr("x", sx(-R * 1.14))
      .attr("y", cy - 7)
      .attr("text-anchor", "start")
      .attr("fill", "rgba(148,163,184,0.85)")
      .attr("font-size", "10.5px")
      .attr("font-family", "JetBrains Mono, monospace")
      .text("−X Aversion");

    api.gridLayer
      .append("text")
      .attr("x", cx + 8)
      .attr("y", sy(R * 1.14))
      .attr("text-anchor", "start")
      .attr("fill", "rgba(148,163,184,0.85)")
      .attr("font-size", "10.5px")
      .attr("font-family", "JetBrains Mono, monospace")
      .text("+Y Contrôle / Mobilisation");

    api.gridLayer
      .append("text")
      .attr("x", cx + 8)
      .attr("y", sy(-R * 1.14) + 10)
      .attr("text-anchor", "start")
      .attr("fill", "rgba(148,163,184,0.85)")
      .attr("font-size", "10.5px")
      .attr("font-family", "JetBrains Mono, monospace")
      .text("−Y Relâchement");

    // Sélection des nœuds à afficher sur la vue 2D
    let visible2D = [];
    if (isSuperposed) {
      visible2D = scopeEntries.filter((e) => e.Z >= 2 || e.Z === 0);
    } else {
      visible2D = scopeEntries.filter((e) => e.Z === displayZ);
    }

    // Épinglage permanent des deux extrémités si la paire active appartient à cette vue (ou si superposé)
    const ensureIncluded = (entry) => {
      if (!entry) return;
      if (!isSuperposed && entry.Z !== displayZ) return;
      if (!visible2D.some((v) => v.id === entry.id)) visible2D.push(entry);
    };
    ensureIncluded(p1);
    ensureIncluded(p2);

    // Cordes à la demande :
    // 1) Si "Afficher toutes les cordes" est cochée, tracer discrètement les cordes de la couronne active
    if (state.showAllChords) {
      const seenPairs = new Set();
      visible2D.forEach((e) => {
        if (e.type_geom === "Centre") return;
        const a = state.byId.get(e.antagonist_id);
        if (!a) return;
        const key = `${Math.min(e.id, a.id)}_${Math.max(e.id, a.id)}`;
        if (seenPairs.has(key)) return;
        seenPairs.add(key);
        api.chordLayer
          .append("line")
          .attr("x1", sx(e.X_crown))
          .attr("y1", sy(e.Y_crown))
          .attr("x2", sx(a.X_crown))
          .attr("y2", sy(a.Y_crown))
          .attr("stroke", "rgba(148, 163, 184, 0.22)")
          .attr("stroke-width", 1.1);
      });
    }

    // 2) Au survol ou au clic : uniquement la corde reliant (X_crown, Y_crown) à (X_ant, Y_ant)
    if (p1 && p2 && p1.type_geom !== "Centre") {
      if (isSuperposed || (p1.Z === displayZ && p2.Z === displayZ)) {
        if (p1.type_geom === "Laterale") {
          api.chordLayer
            .append("line")
            .attr("x1", sx(p1.X_crown))
            .attr("y1", sy(p1.Y_crown))
            .attr("x2", sx(p2.X_crown))
            .attr("y2", sy(p2.Y_crown))
            .attr("stroke", "#F472B6")
            .attr("stroke-width", 2.5);
        } else {
          // Axiale ou Diagonale : droite traversant exactement (0, 0)
          api.chordLayer
            .append("line")
            .attr("x1", sx(p1.X_crown))
            .attr("y1", sy(p1.Y_crown))
            .attr("x2", cx)
            .attr("y2", cy)
            .attr("stroke", "#F472B6")
            .attr("stroke-width", 2.5);
          api.chordLayer
            .append("line")
            .attr("x1", cx)
            .attr("y1", cy)
            .attr("x2", sx(p2.X_crown))
            .attr("y2", sy(p2.Y_crown))
            .attr("stroke", "#38BDF8")
            .attr("stroke-width", 2.5);
        }
      }
    }

    // Dessin des nœuds
    const sorted = [...visible2D].sort((a, b) => {
      const rank = (e) => {
        if (p1 && e.id === p1.id) return 4;
        if (p2 && e.id === p2.id) return 3;
        if (e.type_geom === "Centre") return 2;
        return matchesFilter(e) ? 1 : 0;
      };
      return rank(a) - rank(b);
    });

    sorted.forEach((e) => {
      const isSel = p1 && e.id === p1.id;
      const isAntag = p1 && p2 && e.id === p2.id && p2.id !== p1.id;
      const isPinned = Boolean(isSel || isAntag);
      const isMatched = matchesFilter(e);
      const opacity = isPinned ? 1.0 : isMatched ? 0.96 : 0.16;

      const g = api.nodesLayer
        .append("g")
        .attr("transform", `translate(${sx(e.X_crown)}, ${sy(e.Y_crown)})`)
        .style("cursor", "pointer")
        .attr("opacity", opacity)
        .on("mouseenter", (event) => {
          state.hoveredId = e.id;
          showTooltip(event, e);
          renderHoverSync();
        })
        .on("mousemove", (event) => showTooltip(event, e))
        .on("mouseleave", () => {
          state.hoveredId = null;
          hideTooltip();
          renderHoverSync();
        })
        .on("click", (event) => {
          event.stopPropagation();
          selectEntryById(e.id);
        });

      drawNodeGlyph2D(g, e, isPinned, isSel ? "p1" : "p2");
    });

    // Étiquettes textuelles externes avec répulsion verticale anti-collision
    const labelTargets = visible2D.filter((e) => {
      if (isSuperposed && e.Z !== displayZ && !(p1 && (e.id === p1.id || (p2 && e.id === p2.id)))) {
        return false;
      }
      if (p1 && (e.id === p1.id || (p2 && e.id === p2.id))) return true;
      return matchesFilter(e);
    });

    const rightLabels = [];
    const leftLabels = [];
    const topBottomLabels = [];
    let centreEntry = null;

    labelTargets.forEach((e) => {
      if (e.type_geom === "Centre") {
        centreEntry = e;
        return;
      }
      const nx = sx(e.X_crown);
      const ny = sy(e.Y_crown);
      if (e.X_crown === 0) {
        const isTop = e.Y_crown > 0;
        topBottomLabels.push({
          entry: e,
          nx,
          ny,
          tx: nx,
          ty: ny + (isTop ? -26 : 30),
          anchor: "middle",
        });
        return;
      }

      const len = Math.hypot(e.X_crown, e.Y_crown) || 1;
      const ux = e.X_crown / len;
      const uy = -e.Y_crown / len;
      const basePush = 28;
      const tx = e.X_crown > 0 ? Math.max(nx + 24, cx + pxRadius + 24) : Math.min(nx - 24, cx - pxRadius - 24);
      // Ajustement léger radial pour espacer naturellement les sommets hauts/bas vs latéraux
      const ty = ny + uy * basePush;

      const item = {
        entry: e,
        nx,
        ny,
        tx: e.X_crown > 0 ? Math.min(tx, nx + 165) : Math.max(tx, nx - 165),
        ty,
        anchor: e.X_crown > 0 ? "start" : "end",
        ux,
      };
      if (e.X_crown > 0) rightLabels.push(item);
      else leftLabels.push(item);
    });

    const minGap = displayZ >= 6 ? 14 : 17.5;
    resolveColumnCollisions(rightLabels, minGap, 42, 658);
    resolveColumnCollisions(leftLabels, minGap, 42, 658);

    const allPlaced = [...rightLabels, ...leftLabels, ...topBottomLabels];
    allPlaced.forEach((item) => {
      const e = item.entry;
      const isSel = p1 && e.id === p1.id;
      const isAntag = p1 && p2 && e.id === p2.id && p2.id !== p1.id;
      const isPinned = Boolean(isSel || isAntag);
      const s = getRegimeStyle(e);

      // Trait de rappel discret reliant le nœud sur la couronne à son étiquette externe
      const lineEndX = item.anchor === "start" ? item.tx - 4 : item.anchor === "end" ? item.tx + 4 : item.tx;
      const lineEndY = item.anchor === "middle" ? (item.ty < item.ny ? item.ty + 6 : item.ty - 10) : item.ty - 3;

      api.labelLayer
        .append("line")
        .attr("x1", item.nx)
        .attr("y1", item.ny)
        .attr("x2", lineEndX)
        .attr("y2", lineEndY)
        .attr("stroke", isSel ? "#F472B6" : isAntag ? "#38BDF8" : "rgba(148, 163, 184, 0.30)")
        .attr("stroke-width", isPinned ? 1.4 : 0.9);

      const txt = api.labelLayer
        .append("text")
        .attr("x", item.tx)
        .attr("y", item.ty)
        .attr("text-anchor", item.anchor)
        .attr("fill", isSel ? "#FBCFE8" : isAntag ? "#BAE6FD" : "#E2E8F0")
        .attr("font-size", isPinned ? "11.8px" : displayZ >= 6 ? "9.8px" : "10.8px")
        .attr("font-weight", isPinned ? "700" : "500")
        .attr("font-family", "Inter, sans-serif")
        .style("cursor", "pointer")
        .text(`${e.label_fr}`)
        .on("mouseenter", (event) => {
          state.hoveredId = e.id;
          showTooltip(event, e);
          renderHoverSync();
        })
        .on("mouseleave", () => {
          state.hoveredId = null;
          hideTooltip();
          renderHoverSync();
        })
        .on("click", (event) => {
          event.stopPropagation();
          selectEntryById(e.id);
        });

      txt
        .append("tspan")
        .attr("fill", s.color === "#0F172A" ? "#94A3B8" : s.color)
        .attr("font-size", "9.5px")
        .attr("font-family", "JetBrains Mono, monospace")
        .text(` [${formatSigned(e.beta_EI, 1)}]`);
    });

    // Étiquette du centre (0, 0)
    if (centreEntry) {
      const isSel = p1 && centreEntry.id === p1.id;
      api.labelLayer
        .append("rect")
        .attr("x", cx - 54)
        .attr("y", cy + 12)
        .attr("width", 108)
        .attr("height", 18)
        .attr("rx", 5)
        .attr("fill", "rgba(7, 11, 20, 0.85)")
        .attr("stroke", isSel ? "#F472B6" : "rgba(148,163,184,0.35)")
        .attr("stroke-width", 1);

      api.labelLayer
        .append("text")
        .attr("x", cx)
        .attr("y", cy + 24)
        .attr("text-anchor", "middle")
        .attr("fill", isSel ? "#FBCFE8" : "#E2E8F0")
        .attr("font-size", "10.5px")
        .attr("font-weight", "600")
        .attr("font-family", "Inter, sans-serif")
        .text(`${centreEntry.label_fr} (0,0)`);
    }
  }

  /* ========================================================================
     3D Three.js r128 VIEW — Couronnes L1 empilées pures
     ======================================================================== */
  function init3DView() {
    const container = document.getElementById("canvas3D");
    if (!container || typeof THREE === "undefined") return;
    container.innerHTML = "";

    const width = container.clientWidth || 620;
    const height = container.clientHeight || 540;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 220);
    camera.position.set(17, 14, 19);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    // Verrou strict : la molette de défilement de la page reste libre
    controls.enableZoom = false;
    controls.target.set(0, 4.4, 0);
    controls.update();

    scene.add(new THREE.AmbientLight(0xffffff, 0.78));
    const dirLight = new THREE.DirectionalLight(0xe0e7ff, 0.85);
    dirLight.position.set(14, 24, 16);
    scene.add(dirLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    renderer.domElement.addEventListener("pointerdown", (ev) => {
      downPos = { x: ev.clientX, y: ev.clientY };
    });

    renderer.domElement.addEventListener("pointermove", (ev) => {
      if (!state.threeApi) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(state.threeApi.pickables, false);
      if (hits.length > 0 && hits[0].object.userData.entry) {
        const entry = hits[0].object.userData.entry;
        renderer.domElement.style.cursor = "pointer";
        showTooltip(ev, entry);
        if (state.hoveredId !== entry.id) {
          state.hoveredId = entry.id;
          renderHoverSync();
        }
      } else {
        renderer.domElement.style.cursor = "grab";
        hideTooltip();
        if (state.hoveredId !== null) {
          state.hoveredId = null;
          renderHoverSync();
        }
      }
    });

    renderer.domElement.addEventListener("pointerleave", () => {
      hideTooltip();
      if (state.hoveredId !== null) {
        state.hoveredId = null;
        renderHoverSync();
      }
    });

    renderer.domElement.addEventListener("pointerup", (ev) => {
      const dist = Math.hypot(ev.clientX - downPos.x, ev.clientY - downPos.y);
      if (dist > 6 || !state.threeApi) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(state.threeApi.pickables, false);
      if (hits.length > 0 && hits[0].object.userData.entry) {
        selectEntryById(hits[0].object.userData.entry.id);
      }
    });

    function scaleCameraDistance(factor) {
      const offset = camera.position.clone().sub(controls.target);
      const len = offset.length();
      const nextLen = Math.max(7, Math.min(48, len * factor));
      offset.setLength(nextLen);
      camera.position.copy(controls.target).add(offset);
      controls.update();
    }

    document.getElementById("zoomIn3DBtn")?.addEventListener("click", () => scaleCameraDistance(0.82));
    document.getElementById("zoomOut3DBtn")?.addEventListener("click", () => scaleCameraDistance(1.22));
    document.getElementById("reset3DBtn")?.addEventListener("click", () => {
      const maxZ = state.showZ6Z7 ? 7 : 5;
      controls.target.set(0, maxZ * 0.85, 0);
      camera.position.set(17, maxZ * 1.6 + 6, 19);
      controls.update();
    });

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(container);
    } else {
      window.addEventListener("resize", resize);
    }

    function animate() {
      requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    }
    animate();

    state.threeApi = {
      scene,
      camera,
      renderer,
      controls,
      rootGroup,
      pickables: [],
      resize,
    };
  }

  function clearThreeGroup(group) {
    while (group.children.length > 0) {
      const child = group.children[0];
      group.remove(child);
      if (child.geometry) child.geometry.dispose();
      if (child.material) {
        if (Array.isArray(child.material)) child.material.forEach((m) => m.dispose());
        else child.material.dispose();
      }
    }
  }

  function render3DView() {
    const api = state.threeApi;
    if (!api) return;

    clearThreeGroup(api.rootGroup);
    api.pickables = [];

    const maxZ = state.showZ6Z7 ? 7 : 5;
    const zStep = 1.85;
    const { p1, p2 } = getActivePair();
    const highlightedZ = p1 ? p1.Z : state.active2DStratum === "all" ? 5 : Number(state.active2DStratum);

    // Axe vertical central Z
    api.rootGroup.add(
      new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, -0.3, 0),
          new THREE.Vector3(0, maxZ * zStep + 0.7, 0),
        ]),
        new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.45 })
      )
    );

    // Un seul losange L1 pur par strate Z=2..maxZ (coordonnées exactes de couronne)
    for (let z = 2; z <= maxZ; z++) {
      const yPos = z * zStep;
      const R = 2 * z - 2;
      const isFocus = z === highlightedZ;

      const diamondPts = [
        new THREE.Vector3(0, yPos, -R),
        new THREE.Vector3(R, yPos, 0),
        new THREE.Vector3(0, yPos, R),
        new THREE.Vector3(-R, yPos, 0),
        new THREE.Vector3(0, yPos, -R),
      ];
      api.rootGroup.add(
        new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(diamondPts),
          new THREE.LineBasicMaterial({
            color: isFocus ? 0xe2e8f0 : 0x64748b,
            transparent: true,
            opacity: isFocus ? 0.88 : 0.34,
          })
        )
      );

      // Contour rival L2 sur la strate focus si coché
      if (state.showL2Rival && isFocus) {
        const circlePts = [];
        const segs = 56;
        for (let i = 0; i <= segs; i++) {
          const theta = (i / segs) * Math.PI * 2;
          circlePts.push(new THREE.Vector3(R * Math.cos(theta), yPos, -R * Math.sin(theta)));
        }
        const cLine = new THREE.Line(
          new THREE.BufferGeometry().setFromPoints(circlePts),
          new THREE.LineDashedMaterial({
            color: 0x38bdf8,
            dashSize: 0.5,
            gapSize: 0.3,
            transparent: true,
            opacity: 0.6,
          })
        );
        cLine.computeLineDistances();
        api.rootGroup.add(cLine);
      }
    }

    // Cordes 3D à la demande
    if (state.showAllChords) {
      const seenPairs = new Set();
      getScopeEntries().forEach((e) => {
        if (e.type_geom === "Centre") return;
        if (highlightedZ && e.Z !== highlightedZ && state.active2DStratum !== "all") return;
        const a = state.byId.get(e.antagonist_id);
        if (!a) return;
        const key = `${Math.min(e.id, a.id)}_${Math.max(e.id, a.id)}`;
        if (seenPairs.has(key)) return;
        seenPairs.add(key);
        const yPos = e.Z * zStep;
        api.rootGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(e.X_crown, yPos, -e.Y_crown),
              new THREE.Vector3(a.X_crown, yPos, -a.Y_crown),
            ]),
            new THREE.LineBasicMaterial({ color: 0x64748b, transparent: true, opacity: 0.25 })
          )
        );
      });
    }

    if (p1 && p2 && p1.type_geom !== "Centre") {
      const yPos = p1.Z * zStep;
      const v1 = new THREE.Vector3(p1.X_crown, yPos, -p1.Y_crown);
      const v2 = new THREE.Vector3(p2.X_crown, yPos, -p2.Y_crown);
      if (p1.type_geom === "Laterale") {
        api.rootGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([v1, v2]),
            new THREE.LineBasicMaterial({ color: 0xf472b6 })
          )
        );
      } else {
        const v0 = new THREE.Vector3(0, yPos, 0);
        api.rootGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([v1, v0]),
            new THREE.LineBasicMaterial({ color: 0xf472b6 })
          )
        );
        api.rootGroup.add(
          new THREE.Line(
            new THREE.BufferGeometry().setFromPoints([v0, v2]),
            new THREE.LineBasicMaterial({ color: 0x38bdf8 })
          )
        );
      }
    }

    // Nœuds 3D strictement sur (X_crown, Z * zStep, -Y_crown)
    const sphereGeo = new THREE.SphereGeometry(1, 18, 14);
    const boxGeo = new THREE.BoxGeometry(0.42, 0.42, 0.42);
    const ringGeo = new THREE.RingGeometry(0.42, 0.54, 24);

    getScopeEntries().forEach((e) => {
      const s = getRegimeStyle(e);
      const isSel = p1 && e.id === p1.id;
      const isAntag = p1 && p2 && e.id === p2.id && p2.id !== p1.id;
      const isPinned = Boolean(isSel || isAntag);
      const isMatched = matchesFilter(e);
      const opacity = isPinned ? 1.0 : isMatched ? 0.94 : 0.16;

      const colorHex =
        state.colorMode3D === "quadrant" ? QUADRANT_COLORS[getQuadrantKey(e)] : s.color;

      if (e.type_geom === "Centre") {
        const boxMat = new THREE.MeshStandardMaterial({
          color: new THREE.Color("#0F172A"),
          emissive: isSel ? new THREE.Color(0xf472b6) : new THREE.Color("#FFFFFF"),
          emissiveIntensity: isSel ? 0.7 : 0.15,
          transparent: true,
          opacity,
        });
        const box = new THREE.Mesh(boxGeo, boxMat);
        box.position.set(0, e.Z * zStep, 0);
        box.userData.entry = e;
        api.rootGroup.add(box);
        api.pickables.push(box);
        return;
      }

      const scale = s.r3d * (isPinned ? 1.25 : 1.0);
      const mat = new THREE.MeshStandardMaterial({
        color: new THREE.Color(colorHex),
        emissive: isSel
          ? new THREE.Color(0xf472b6)
          : isAntag
          ? new THREE.Color(0x38bdf8)
          : new THREE.Color(colorHex),
        emissiveIntensity: isPinned ? 0.55 : s.halo === "double_red" ? 0.30 : 0.08,
        transparent: true,
        opacity: s.fillMode === "hollow" ? Math.min(opacity, 0.75) : opacity,
        roughness: 0.35,
        metalness: 0.15,
      });

      const mesh = new THREE.Mesh(sphereGeo, mat);
      mesh.position.set(e.X_crown, e.Z * zStep, -e.Y_crown);
      mesh.scale.setScalar(scale);
      mesh.userData.entry = e;
      api.rootGroup.add(mesh);
      api.pickables.push(mesh);

      // Halo 3D ou anneau canonique Z=2
      if (state.colorMode3D === "ei" && (s.halo === "amber" || s.halo === "double_red" || s.halo === "canonical_ring" || isPinned)) {
        const haloColor = isSel
          ? 0xf472b6
          : isAntag
          ? 0x38bdf8
          : s.halo === "canonical_ring"
          ? 0xfde68a
          : s.haloColor || colorHex;
        const ringMat = new THREE.MeshBasicMaterial({
          color: new THREE.Color(haloColor),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: isPinned ? 0.85 : 0.45,
        });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(mesh.position);
        ring.rotation.x = -Math.PI / 2;
        ring.scale.setScalar(scale * 3.1);
        api.rootGroup.add(ring);
      }
    });
  }

  /* ========================================================================
     LAYOUT, SELECTION & EVENTS
     ======================================================================== */
  function applyLayoutMode() {
    const p2 = document.getElementById("panel2D");
    const p3 = document.getElementById("panel3D");
    const grid = document.getElementById("vizGrid");
    if (!p2 || !p3 || !grid) return;

    document.querySelectorAll("[data-layout-mode]").forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-layout-mode") === state.layoutMode);
    });

    if (state.layoutMode === "split") {
      p2.classList.remove("hidden");
      p3.classList.remove("hidden");
      grid.className = "grid grid-cols-1 xl:grid-cols-2 gap-5 items-start";
    } else if (state.layoutMode === "2d") {
      p2.classList.remove("hidden");
      p3.classList.add("hidden");
      grid.className = "grid grid-cols-1 gap-5";
    } else {
      p2.classList.add("hidden");
      p3.classList.remove("hidden");
      grid.className = "grid grid-cols-1 gap-5";
    }
    if (state.threeApi) {
      requestAnimationFrame(() => state.threeApi.resize());
    }
  }

  function selectEntryById(id) {
    const entry = state.byId.get(id);
    if (!entry) return;
    if (entry.Z > 5 && !state.showZ6Z7) {
      state.showZ6Z7 = true;
      const chk = document.getElementById("toggleZ6Z7");
      if (chk) chk.checked = true;
    }
    if (entry.Z >= 2 && state.active2DStratum !== "all") {
      state.active2DStratum = entry.Z;
    }
    state.selectedId = id;
    renderAll();
  }

  function renderHoverSync() {
    renderPairInspector();
    render2DView();
    render3DView();
  }

  function renderAll() {
    if (!state.showZ6Z7 && state.selectedId !== null) {
      const sel = state.byId.get(state.selectedId);
      if (sel && sel.Z > 5) state.selectedId = null;
    }
    renderScopeAndStratumControls();
    renderRingLegend();
    renderPairInspector();
    renderLexicalBrowser();
    render2DView();
    render3DView();
  }

  function bindControls() {
    document.getElementById("toggleZ6Z7")?.addEventListener("change", (e) => {
      state.showZ6Z7 = Boolean(e.target.checked);
      renderAll();
    });

    document.getElementById("toggleL2Rival")?.addEventListener("change", (e) => {
      state.showL2Rival = Boolean(e.target.checked);
      render2DView();
      render3DView();
    });

    document.getElementById("toggleAllChords")?.addEventListener("change", (e) => {
      state.showAllChords = Boolean(e.target.checked);
      render2DView();
      render3DView();
    });

    document.querySelectorAll("[data-2d-z]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = btn.getAttribute("data-2d-z");
        state.active2DStratum = val === "all" ? "all" : Number(val);
        renderAll();
      });
    });

    document.querySelectorAll("[data-3d-color]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.colorMode3D = btn.getAttribute("data-3d-color") || "ei";
        document.querySelectorAll("[data-3d-color]").forEach((b) => {
          b.classList.toggle("is-active", b === btn);
        });
        const qLeg = document.getElementById("quadrant3DLegend");
        if (qLeg) qLeg.classList.toggle("hidden", state.colorMode3D !== "quadrant");
        render3DView();
      });
    });

    document.querySelectorAll("[data-layout-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.layoutMode = btn.getAttribute("data-layout-mode") || "split";
        applyLayoutMode();
      });
    });

    document.querySelectorAll("[data-preset-label]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lbl = btn.getAttribute("data-preset-label");
        const entry = state.byLabel.get(lbl);
        if (entry) selectEntryById(entry.id);
      });
    });

    document.getElementById("clearSelectionBtn")?.addEventListener("click", () => {
      state.selectedId = null;
      state.hoveredId = null;
      renderAll();
    });

    document.getElementById("swapAntagonistBtn")?.addEventListener("click", () => {
      const { p2 } = getActivePair();
      if (p2) selectEntryById(p2.id);
    });

    document.getElementById("searchInput")?.addEventListener("input", (e) => {
      state.filters.search = e.target.value || "";
      renderAll();
    });

    document.getElementById("filterZ")?.addEventListener("change", (e) => {
      state.filters.z = e.target.value;
      if (state.filters.z !== "all" && Number(state.filters.z) >= 2) {
        state.active2DStratum = Number(state.filters.z);
      }
      renderAll();
    });

    document.getElementById("filterGeom")?.addEventListener("change", (e) => {
      state.filters.geom = e.target.value;
      renderAll();
    });

    document.getElementById("filterRegime")?.addEventListener("change", (e) => {
      state.filters.regime = e.target.value;
      renderAll();
    });

    document.getElementById("resetFiltersBtn")?.addEventListener("click", () => {
      state.filters = { search: "", z: "all", geom: "all", regime: "all" };
      const s = document.getElementById("searchInput");
      const fz = document.getElementById("filterZ");
      const fg = document.getElementById("filterGeom");
      const fr = document.getElementById("filterRegime");
      if (s) s.value = "";
      if (fz) fz.value = "all";
      if (fg) fg.value = "all";
      if (fr) fr.value = "all";
      renderAll();
    });

    function toggleFullscreen(panelId, btnId) {
      const panel = document.getElementById(panelId);
      const btn = document.getElementById(btnId);
      if (!panel || !btn) return;
      panel.classList.toggle("fullscreen-radial-panel");
      const isFs = panel.classList.contains("fullscreen-radial-panel");
      btn.textContent = isFs ? "Quitter" : "Agrandir";
      if (state.threeApi) requestAnimationFrame(() => state.threeApi.resize());
    }

    document.getElementById("expand2DBtn")?.addEventListener("click", () => toggleFullscreen("panel2D", "expand2DBtn"));
    document.getElementById("expand3DBtn")?.addEventListener("click", () => toggleFullscreen("panel3D", "expand3DBtn"));

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      let closedFs = false;
      [
        ["panel2D", "expand2DBtn"],
        ["panel3D", "expand3DBtn"],
      ].forEach(([pid, bid]) => {
        const panel = document.getElementById(pid);
        const btn = document.getElementById(bid);
        if (panel && panel.classList.contains("fullscreen-radial-panel")) {
          panel.classList.remove("fullscreen-radial-panel");
          if (btn) btn.textContent = "Agrandir";
          closedFs = true;
          if (state.threeApi) requestAnimationFrame(() => state.threeApi.resize());
        }
      });
      if (!closedFs && state.selectedId !== null) {
        state.selectedId = null;
        renderAll();
      }
    });
  }

  async function boot() {
    try {
      const resp = await fetch(DATA_URL, { cache: "no-store" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const data = await resp.json();

      state.dataset = data;
      state.entries = data.entries || [];
      state.pairs = data.pairs || [];
      state.byId = new Map(state.entries.map((e) => [e.id, e]));
      state.byLabel = new Map(state.entries.map((e) => [e.label_fr, e]));
      state.ringMeta = new Map((data.radial_gradient_legend.rings || []).map((r) => [r.ei_regime, r]));

      const badge = document.getElementById("datasetSummaryBadge");
      if (badge && data.meta && data.meta.counts) {
        const c = data.meta.counts;
        badge.textContent = `${c.total} états (Z0–Z5 : ${c.Z0_Z5} | Z6–Z7 : ${c.Z6_Z7}) · ${c.pairs_total} paires · ${data.license}`;
      }

      init2DView();
      init3DView();
      bindControls();
      applyLayoutMode();
      renderAll();
    } catch (err) {
      const badge = document.getElementById("datasetSummaryBadge");
      if (badge) {
        badge.textContent = `Erreur chargement JSON : ${err.message}`;
      }
      console.error("Lexicon176 radial explorer boot error:", err);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();

