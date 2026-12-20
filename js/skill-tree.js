'use strict';

/* ==========================================================================
   SILNIK DRZEWKA ROZWOJU — MAPA WIEDZY (4 stany węzłów, checklista, roadmapa)
   ========================================================================== */
const SkillTreeEngine = (() => {
    const STORAGE_KEY = 'kowalewski_skill_tree_v2';
    const LEGACY_KEY = 'knowledge-map-progress';

    function escapeHtml(value) {
        return String(value ?? '')
            .replace(/&/g, '&')
            .replace(/</g, '<')
            .replace(/>/g, '>')
            .replace(/"/g, '"')
            .replace(/'/g, '\x27');
    }

    function loadState() {
        const fallback = { completed: [], topics: {}, unlockedOverrides: [], sound: false };
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                return {
                    completed: Array.isArray(parsed.completed) ? parsed.completed : [],
                    topics: parsed.topics && typeof parsed.topics === 'object' ? parsed.topics : {},
                    unlockedOverrides: Array.isArray(parsed.unlockedOverrides) ? parsed.unlockedOverrides : [],
                    sound: Boolean(parsed.sound)
                };
            }
            const legacyRaw = localStorage.getItem(LEGACY_KEY);
            if (legacyRaw) {
                const legacyObj = JSON.parse(legacyRaw);
                if (Array.isArray(legacyObj)) {
                    fallback.completed = legacyObj;
                    saveState(fallback);
                } else if (legacyObj && typeof legacyObj === 'object') {
                    fallback.completed = Object.keys(legacyObj).filter((k) => Boolean(legacyObj[k]));
                    saveState(fallback);
                }
            }
        } catch (_) {}
        return fallback;
    }

    function saveState(state) {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
            const legacyMap = {};
            state.completed.forEach((id) => { legacyMap[id] = true; });
            localStorage.setItem(LEGACY_KEY, JSON.stringify(legacyMap));
        } catch (_) {}
    }

    function playUnlockTone(enabled) {
        if (!enabled) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        try {
            const ctx = new AudioCtx();
            const now = ctx.currentTime;
            [523.25, 659.25, 783.99].forEach((freq, idx) => {
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'sine';
                osc.frequency.setValueAtTime(freq, now + idx * 0.055);
                gain.gain.setValueAtTime(0.0001, now + idx * 0.055);
                gain.gain.exponentialRampToValueAtTime(0.035, now + idx * 0.055 + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.055 + 0.34);
                osc.connect(gain);
                gain.connect(ctx.destination);
                osc.start(now + idx * 0.055);
                osc.stop(now + idx * 0.055 + 0.36);
            });
        } catch (_) {}
    }

    function getNodeStatus(node, state) {
        if (state.completed.includes(node.id)) return 'completed';
        const prereqs = Array.isArray(node.prerequisites) ? node.prerequisites : [];
        const prereqsMet = prereqs.every((id) => state.completed.includes(id)) || state.unlockedOverrides.includes(node.id);
        if (!prereqsMet) return 'locked';
        const doneTopics = Array.isArray(state.topics[node.id]) ? state.topics[node.id].length : 0;
        if (doneTopics > 0) return 'in-progress';
        return 'available';
    }

    function getNodesFromGlobal() {
        if (Array.isArray(window.knowledgeMapNodes) && window.knowledgeMapNodes.length) {
            return window.knowledgeMapNodes;
        }
        if (typeof knowledgeMapNodes !== 'undefined' && Array.isArray(knowledgeMapNodes) && knowledgeMapNodes.length) {
            return knowledgeMapNodes;
        }
        return [];
    }

    function mount(rootOrNodes, maybeNodes, options = {}) {
        const isRootElement = rootOrNodes && typeof rootOrNodes.querySelector === 'function';
        const root = isRootElement ? rootOrNodes : document;
        const nodes = isRootElement ? maybeNodes : rootOrNodes;
        const opts = isRootElement ? options : (typeof maybeNodes === 'function' ? { onNotify: maybeNodes } : (maybeNodes || {}));

        const svg = root.querySelector('#knowledge-svg');
        const detailEl = root.querySelector('#knowledge-detail');
        if (!svg || !detailEl || !Array.isArray(nodes) || !nodes.length) return null;

        svg.dataset.skillTreeMounted = 'true';

        const onNotify = typeof opts.onNotify === 'function' ? opts.onNotify : null;
        const onPreviewPdf = typeof opts.onPreviewPdf === 'function' ? opts.onPreviewPdf : null;
        const renderMath = typeof opts.renderMath === 'function' ? opts.renderMath : null;

        const lang = () => (window.I18n && window.I18n.language === 'en' ? 'en' : 'pl');
        const nameOf = (n) => (lang() === 'en' && n.nameEn ? n.nameEn : (n.name || n.title || n.id));
        const descOf = (n) => (lang() === 'en' && n.descEn ? n.descEn : (n.desc || n.summary || ''));

        let state = loadState();
        let selectedId = nodes[0].id;
        let filterSubject = 'all';
        let searchQuery = '';
        let scale = 1;
        let tx = 0;
        let ty = 0;
        let dragging = false;
        let last = null;
        let mobileLayout = window.matchMedia('(max-width: 900px)').matches;
        let viewWidth = mobileLayout ? 390 : 1320;
        let viewHeight = 880;

        const nodeById = new Map(nodes.map((n) => [n.id, n]));
        const mathNodes = nodes.filter((n) => n.subject === 'math');
        const physNodes = nodes.filter((n) => n.subject === 'physics');

        const coords = new Map();
        const computeLayout = () => {
            mobileLayout = window.matchMedia('(max-width: 900px)').matches;
            coords.clear();

            if (mobileLayout) {
                viewWidth = 390;
                let y = 76;
                mathNodes.forEach((n) => {
                    coords.set(n.id, { x: 35, y, w: 320, h: 86 });
                    y += 102;
                });
                y += 66;
                physNodes.forEach((n) => {
                    coords.set(n.id, { x: 35, y, w: 320, h: 86 });
                    y += 102;
                });
                viewHeight = y + 24;
            } else {
                viewWidth = 1320;
                viewHeight = 880;
                mathNodes.forEach((n, i) => {
                    const col = i % 3;
                    const row = Math.floor(i / 3);
                    coords.set(n.id, { x: 46 + col * 246, y: 74 + row * 192, w: 222, h: 92 });
                });
                physNodes.forEach((n, i) => {
                    const col = i % 2;
                    const row = Math.floor(i / 2);
                    coords.set(n.id, { x: 812 + col * 246, y: 74 + row * 128, w: 222, h: 92 });
                });
            }

            svg.setAttribute('viewBox', `0 0 ${viewWidth} ${viewHeight}`);
            svg.style.height = mobileLayout ? `${viewHeight}px` : '';
        };
        computeLayout();

        const getPrereqClosure = (id) => {
            const out = new Set();
            const visit = (node) => (node.prerequisites || []).forEach((p) => {
                if (!out.has(p)) {
                    out.add(p);
                    const parent = nodeById.get(p);
                    if (parent) visit(parent);
                }
            });
            const start = nodeById.get(id);
            if (start) visit(start);
            return out;
        };

        const getDependents = (id) => {
            const out = new Set();
            nodes.forEach((n) => {
                if ((n.prerequisites || []).includes(id)) out.add(n.id);
            });
            return out;
        };

        const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
        const applyTransform = () => {
            const group = svg.querySelector('#knowledge-transform');
            if (!group) return;
            const scaledW = viewWidth * scale;
            const scaledH = viewHeight * scale;
            tx = scaledW <= viewWidth ? (viewWidth - scaledW) / 2 : clamp(tx, viewWidth - scaledW, 0);
            ty = scaledH <= viewHeight ? (viewHeight - scaledH) / 2 : clamp(ty, viewHeight - scaledH, 0);
            group.setAttribute('transform', `translate(${tx} ${ty}) scale(${scale})`);
        };

        const svgPoint = (event) => {
            const matrix = svg.getScreenCTM();
            if (matrix && svg.createSVGPoint) {
                const point = svg.createSVGPoint();
                point.x = event.clientX;
                point.y = event.clientY;
                const mapped = point.matrixTransform(matrix.inverse());
                return { x: mapped.x, y: mapped.y };
            }
            const rect = svg.getBoundingClientRect();
            return {
                x: ((event.clientX - rect.left) / rect.width) * viewWidth,
                y: ((event.clientY - rect.top) / rect.height) * viewHeight
            };
        };

        function ensureSvgScaffold() {
            if (!svg.querySelector('#knowledge-transform')) {
                svg.innerHTML = `
                    <defs>
                        <marker id="knowledge-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="rgba(237,237,237,0.34)"></path>
                        </marker>
                        <marker id="knowledge-arrow-highlight" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
                            <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#FF7A59"></path>
                        </marker>
                    </defs>
                    <g id="knowledge-transform">
                        <g class="knowledge-bands"></g>
                        <g id="knowledge-edges"></g>
                        <g id="knowledge-nodes"></g>
                    </g>
                `;
            }
        }

        function renderGraph() {
            ensureSvgScaffold();
            const bandsEl = svg.querySelector('.knowledge-bands');
            const edgesEl = svg.querySelector('#knowledge-edges');
            const nodesEl = svg.querySelector('#knowledge-nodes');
            if (!bandsEl || !edgesEl || !nodesEl) return;

            const isEn = lang() === 'en';
            if (mobileLayout) {
                const mathH = mathNodes.length * 102 + 54;
                const physTop = 20 + mathH + 16;
                const physH = physNodes.length * 102 + 54;
                bandsEl.innerHTML = `
                    <rect x="16" y="20" width="358" height="${mathH}" rx="16"></rect>
                    <text x="34" y="52">${isEn ? 'ADVANCED MATHEMATICS' : 'MATEMATYKA ROZSZERZONA'}</text>
                    <rect x="16" y="${physTop}" width="358" height="${physH}" rx="16"></rect>
                    <text x="34" y="${physTop + 32}">${isEn ? 'ADVANCED PHYSICS' : 'FIZYKA ROZSZERZONA'}</text>
                `;
            } else {
                bandsEl.innerHTML = `
                    <rect x="24" y="24" width="756" height="832" rx="16"></rect>
                    <text x="44" y="52">${isEn ? 'ADVANCED MATHEMATICS' : 'MATEMATYKA ROZSZERZONA'}</text>
                    <rect x="794" y="24" width="502" height="832" rx="16"></rect>
                    <text x="814" y="52">${isEn ? 'ADVANCED PHYSICS' : 'FIZYKA ROZSZERZONA'}</text>
                `;
            }

            const prereq = getPrereqClosure(selectedId);
            const dependents = getDependents(selectedId);
            const q = searchQuery.trim().toLowerCase();

            // 1. Warstwa krawędzi (zawsze pod kartami)
            edgesEl.innerHTML = nodes.flatMap((target) => {
                const tPos = coords.get(target.id);
                if (!tPos) return [];
                return (target.prerequisites || []).map((sourceId) => {
                    const source = nodeById.get(sourceId);
                    const sPos = coords.get(sourceId);
                    if (!source || !sPos) return '';

                    const isCross = source.subject !== target.subject;
                    const isUnlockedPath = state.completed.includes(source.id);
                    const isHighlighted = (prereq.has(sourceId) && (target.id === selectedId || prereq.has(target.id)))
                        || (target.prerequisites || []).includes(selectedId);

                    const scx = sPos.x + sPos.w / 2;
                    const scy = sPos.y + sPos.h / 2;
                    const tcx = tPos.x + tPos.w / 2;
                    const tcy = tPos.y + tPos.h / 2;

                    let d;
                    if (Math.abs(tcx - scx) < 10) {
                        if (Math.abs(tcy - scy) <= 210) {
                            const dir = tcy >= scy ? 1 : -1;
                            const sy = dir > 0 ? sPos.y + sPos.h : sPos.y;
                            const ey = dir > 0 ? tPos.y : tPos.y + tPos.h;
                            d = `M ${scx} ${sy} L ${tcx} ${ey}`;
                        } else {
                            const gutterX = sPos.x + sPos.w + 13;
                            const x1 = sPos.x + sPos.w;
                            const x2 = tPos.x + tPos.w;
                            d = `M ${x1} ${scy} C ${gutterX} ${scy}, ${gutterX} ${tcy}, ${x2} ${tcy}`;
                        }
                    } else {
                        const goRight = tcx >= scx;
                        const x1 = goRight ? sPos.x + sPos.w : sPos.x;
                        const x2 = goRight ? tPos.x : tPos.x + tPos.w;
                        const cx = (x1 + x2) / 2;
                        d = `M ${x1} ${scy} C ${cx} ${scy}, ${cx} ${tcy}, ${x2} ${tcy}`;
                    }

                    return `<path d="${d}" class="knowledge-edge ${isCross ? 'cross' : ''} ${isUnlockedPath ? 'is-unlocked-path' : ''} ${isHighlighted ? 'highlight' : ''}" marker-end="url(#${isHighlighted ? 'knowledge-arrow-highlight' : 'knowledge-arrow'})" />`;
                });
            }).join('');

            // 2. Warstwa kafelków (zawsze nad krawędziami)
            nodesEl.innerHTML = nodes.map((node) => {
                const pos = coords.get(node.id);
                if (!pos) return '';

                const status = getNodeStatus(node, state);
                const topics = Array.isArray(node.topics) ? node.topics : [];
                const doneTopics = Array.isArray(state.topics[node.id]) ? state.topics[node.id].length : 0;
                const progressRatio = status === 'completed' ? 1 : (topics.length ? doneTopics / topics.length : 0);

                const matchesSubject = filterSubject === 'all' || node.subject === filterSubject;
                const matchesSearch = !q
                    || (nameOf(node) + ' ' + descOf(node) + ' ' + topics.join(' ')).toLowerCase().includes(q);

                const isRelated = prereq.has(node.id) || dependents.has(node.id) || node.id === selectedId;
                const isFiltered = !matchesSubject || !matchesSearch;

                const numMatch = String(node.id).match(/(\d+)$/);
                const code = numMatch ? numMatch[1].padStart(2, '0') : '01';
                const prefix = node.subject === 'math' ? 'MAT' : 'FIZ';

                const rawLabel = (!isEn && node.graphLabel) ? node.graphLabel : nameOf(node);
                const lines = rawLabel.includes('|') ? rawLabel.split('|') : [rawLabel];
                const barWidth = Math.round((pos.w - 28) * progressRatio);

                const badgeRight = status === 'completed'
                    ? `<text class="knowledge-check" x="${pos.w - 14}" y="22" text-anchor="end">✓</text>`
                    : status === 'locked'
                        ? `<text class="knowledge-node-lock" x="${pos.w - 14}" y="22" text-anchor="end">LOCK</text>`
                        : `<text class="knowledge-node-subcount" x="${pos.w - 14}" y="22" text-anchor="end">${doneTopics}/${topics.length}</text>`;

                const titleSvg = lines.length > 1
                    ? `<text class="knowledge-node-title" x="${pos.w / 2}" y="44" text-anchor="middle">${escapeHtml(lines[0])}</text>
                       <text class="knowledge-node-title" x="${pos.w / 2}" y="61" text-anchor="middle">${escapeHtml(lines.slice(1).join(' '))}</text>`
                    : `<text class="knowledge-node-title" x="${pos.w / 2}" y="52" text-anchor="middle">${escapeHtml(lines[0])}</text>`;

                return `
                    <g data-node="${escapeHtml(node.id)}"
                       transform="translate(${pos.x}, ${pos.y})"
                       tabindex="0"
                       role="button"
                       aria-label="${escapeHtml(nameOf(node))}"
                       class="knowledge-node ${node.subject === 'physics' ? 'physics' : ''} is-${status} ${status === 'completed' ? 'completed' : ''} ${node.id === selectedId ? 'selected' : ''} ${isRelated ? 'related' : ''} ${isFiltered ? 'filtered' : ''}">
                        <rect class="knowledge-node-frame" width="${pos.w}" height="${pos.h}" rx="12"></rect>
                        <rect class="knowledge-node-inset" x="4" y="4" width="${pos.w - 8}" height="${pos.h - 8}" rx="9"></rect>
                        <text class="knowledge-node-index" x="14" y="22">${prefix} · ${code}</text>
                        ${badgeRight}
                        ${titleSvg}
                        <rect class="knowledge-node-progress-track" x="14" y="${pos.h - 14}" width="${pos.w - 28}" height="4" rx="2"></rect>
                        <rect class="knowledge-node-progress-fill" x="14" y="${pos.h - 14}" width="${barWidth}" height="4" rx="2"></rect>
                    </g>
                `;
            }).join('');

            nodesEl.querySelectorAll('[data-node]').forEach((el) => {
                const selectThis = () => {
                    selectedId = el.getAttribute('data-node');
                    renderAll();
                };
                el.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectThis();
                });
                el.addEventListener('keydown', (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        selectThis();
                    }
                });
            });
        }

        function renderDetail() {
            const node = nodeById.get(selectedId) || nodes[0];
            const isEn = lang() === 'en';
            const status = getNodeStatus(node, state);
            const isCompleted = status === 'completed';
            const topics = Array.isArray(node.topics) ? node.topics : [];
            const doneTopics = new Set(state.topics[node.id] || []);

            const missingPrereqs = (node.prerequisites || [])
                .filter((id) => !state.completed.includes(id))
                .map((id) => nodeById.get(id))
                .filter(Boolean);

            const prereqBanner = status === 'locked' && missingPrereqs.length
                ? `<div class="knowledge-prereq-banner">
                    <span>${isEn ? 'Recommended prerequisites:' : 'Wymagane wcześniejsze działy:'} <strong>${missingPrereqs.map((p) => escapeHtml(nameOf(p))).join(', ')}</strong></span>
                    <button type="button" class="knowledge-override-btn" data-action="override-lock">${isEn ? 'Unlock anyway' : 'Odblokuj mimo to'}</button>
                   </div>`
                : '';

            const prereqChips = (node.prerequisites || []).map((id) => {
                const p = nodeById.get(id);
                if (!p) return '';
                const done = state.completed.includes(id);
                return `<button type="button" class="knowledge-chip" data-jump="${escapeHtml(id)}">${done ? '✓ ' : ''}${escapeHtml(nameOf(p))}</button>`;
            }).join('');

            const nextIds = Array.from(new Set([
                ...(node.used || []),
                ...nodes.filter((n) => (n.prerequisites || []).includes(node.id)).map((n) => n.id)
            ]));
            const nextChips = nextIds.map((id) => {
                const n = nodeById.get(id);
                if (!n) return '';
                return `<button type="button" class="knowledge-chip" data-jump="${escapeHtml(n.id)}">${escapeHtml(nameOf(n))}</button>`;
            }).join('');

            const routeLinks = node.subject === 'physics'
                ? [['#/fizyka/', isEn ? 'Physics resources' : 'Zasoby z fizyki'], ['#/animacje-fizyka/', isEn ? 'Physics simulations' : 'Symulacje fizyki']]
                : [['#/matematyka/', isEn ? 'Math resources' : 'Zasoby z matematyki'], ['#/zbiory-zadan/', isEn ? 'Problem sets' : 'Zbiory zadań']];

            const pdfSet = node.pdf && window.DataStore ? DataStore.problemSets.find((s) => s.id === node.pdf) : null;

            const topicsHtml = topics.map((topic, i) => {
                const checked = doneTopics.has(i) || isCompleted;
                return `
                    <li>
                        <label class="knowledge-topic-item ${checked ? 'is-done' : ''}">
                            <input type="checkbox" data-topic-index="${i}" ${checked ? 'checked' : ''} ${isCompleted ? 'disabled' : ''}>
                            <span>${escapeHtml(topic)}</span>
                        </label>
                    </li>
                `;
            }).join('');

            const statusLabels = {
                locked: isEn ? 'Locked' : 'Zablokowany',
                available: isEn ? 'Ready to study' : 'Gotowy do nauki',
                'in-progress': `${isEn ? 'In progress' : 'W trakcie'} (${doneTopics.size}/${topics.length})`,
                completed: isEn ? 'Mastered' : 'Opanowany'
            };

            detailEl.innerHTML = `
                <div class="knowledge-detail-head">
                    <div style="display:flex;align-items:center;gap:0.5rem;flex-wrap:wrap;">
                        <span class="knowledge-subject-tag ${node.subject === 'physics' ? 'physics' : ''}">
                            ${node.subject === 'math' ? (isEn ? 'Mathematics' : 'Matematyka') : (isEn ? 'Physics' : 'Fizyka')}
                        </span>
                        <span class="knowledge-status-badge ${isCompleted ? 'is-mastered' : ''}">
                            ${statusLabels[status]}
                        </span>
                    </div>
                    <label class="knowledge-progress">
                        <input type="checkbox" id="knowledge-complete-toggle" ${isCompleted ? 'checked' : ''}>
                        <span>${isEn ? 'Studied' : 'Ukończono'}</span>
                    </label>
                </div>
                <h2 class="font-display font-bold text-2xl text-ink">${escapeHtml(nameOf(node))}</h2>
                <p class="text-sm text-muted leading-relaxed">${escapeHtml(descOf(node))}</p>
                ${prereqBanner}
                ${node.formula ? `<div class="knowledge-formula">$$${node.formula}$$</div>` : ''}
                <details class="knowledge-topics" open>
                    <summary>${isEn ? 'Topics in this section' : 'Zagadnienia w tym dziale'} <span>(${isCompleted ? topics.length : doneTopics.size}/${topics.length})</span></summary>
                    <ol class="knowledge-topics-checklist">${topicsHtml}</ol>
                </details>
                <div class="knowledge-detail-grid">
                    <div>
                        <h3>${isEn ? 'Prerequisites' : 'Wymagania wstępne'}</h3>
                        ${prereqChips ? `<div class="knowledge-chip-row">${prereqChips}</div>` : `<p>${isEn ? 'Start here' : 'Dział startowy'}</p>`}
                    </div>
                    <div>
                        <h3>${isEn ? 'Used in' : 'Wykorzystuje się w'}</h3>
                        ${nextChips ? `<div class="knowledge-chip-row">${nextChips}</div>` : '<p>—</p>'}
                    </div>
                </div>
                <div class="knowledge-detail-links">
                    <h3>${isEn ? 'Go to resources' : 'Przejdź do zasobów'}</h3>
                    ${routeLinks.map((r) => `<a href="${r[0]}" data-route="${r[0].slice(1)}">${r[1]}</a>`).join('')}
                    ${pdfSet ? `<button type="button" data-preview-latex="${pdfSet.id}">${isEn ? 'Preview PDF set' : 'Podgląd zbioru PDF'}</button>` : ''}
                </div>
            `;

            if (window.I18n) I18n.apply(detailEl);
            if (renderMath) renderMath(detailEl);

            detailEl.querySelector('#knowledge-complete-toggle')?.addEventListener('change', (e) => {
                toggleNodeCompleted(node, e.target.checked);
            });

            detailEl.querySelector('[data-action="override-lock"]')?.addEventListener('click', () => {
                if (!state.unlockedOverrides.includes(node.id)) {
                    state.unlockedOverrides.push(node.id);
                    saveState(state);
                    renderAll();
                }
            });

            detailEl.querySelectorAll('input[data-topic-index]').forEach((cb) => {
                cb.addEventListener('change', (e) => {
                    const idx = Number(e.target.getAttribute('data-topic-index'));
                    const current = new Set(state.topics[node.id] || []);
                    if (e.target.checked) current.add(idx);
                    else current.delete(idx);
                    state.topics[node.id] = Array.from(current);

                    if (topics.length > 0 && current.size === topics.length && !state.completed.includes(node.id)) {
                        toggleNodeCompleted(node, true);
                        return;
                    }
                    saveState(state);
                    renderAll();
                });
            });

            detailEl.querySelectorAll('[data-jump]').forEach((btn) => {
                btn.addEventListener('click', () => {
                    selectedId = btn.getAttribute('data-jump');
                    renderAll();
                });
            });

            detailEl.querySelector('[data-preview-latex]')?.addEventListener('click', (e) => {
                if (onPreviewPdf) onPreviewPdf(e.currentTarget.getAttribute('data-preview-latex'));
            });
        }

        function toggleNodeCompleted(node, completed) {
            const previouslyAvailable = new Set(
                nodes.filter((n) => getNodeStatus(n, state) !== 'locked').map((n) => n.id)
            );

            if (completed) {
                if (!state.completed.includes(node.id)) state.completed.push(node.id);
                state.topics[node.id] = (node.topics || []).map((_, i) => i);
                playUnlockTone(state.sound);

                const newlyUnlocked = nodes.filter(
                    (n) => !previouslyAvailable.has(n.id) && getNodeStatus(n, state) !== 'locked'
                );
                if (onNotify) {
                    const msg = newlyUnlocked.length
                        ? `Odblokowano kolejne działy: ${newlyUnlocked.map((n) => nameOf(n)).join(', ')}.`
                        : 'Wszystkie zagadnienia w tym dziale zostały zaliczone.';
                    onNotify(`Opanowano: ${nameOf(node)}`, msg);
                }
            } else {
                state.completed = state.completed.filter((id) => id !== node.id);
            }

            saveState(state);
            renderAll();
        }

        function renderRoadmap() {
            const host = root.querySelector('#knowledge-roadmap');
            const node = nodeById.get(selectedId);
            if (!host || !node) return;

            const isEn = lang() === 'en';
            const closure = Array.from(getPrereqClosure(selectedId)).map((id) => nodeById.get(id)).filter(Boolean);
            const foundations = closure.slice(0, 2);
            if (!foundations.length && (!node.prerequisites || !node.prerequisites.length)) foundations.push(node);
            if (!foundations.length) {
                const startNode = nodeById.get('math-01');
                if (startNode) foundations.push(startNode);
            }

            const directNext = (node.used || []).map((id) => nodeById.get(id)).filter(Boolean);
            const dependentNext = Array.from(getDependents(selectedId)).map((id) => nodeById.get(id)).filter(Boolean);
            const applications = [...directNext, ...dependentNext]
                .filter((n, i, a) => n && a.findIndex((x) => x.id === n.id) === i)
                .slice(0, 2);

            const items = [...foundations, node, ...applications].filter((n, i, a) => n && a.findIndex((x) => x.id === n.id) === i);
            while (items.length < 5) {
                const filler = nodes.find((n) => n.subject === node.subject && !items.some((x) => x.id === n.id));
                if (!filler) break;
                items.push(filler);
            }

            const plan = items.slice(0, 5);
            host.innerHTML = plan.map((n, i) => {
                const done = state.completed.includes(n.id);
                const status = done
                    ? (isEn ? 'Completed' : 'Ukończone')
                    : n.id === selectedId
                        ? (isEn ? 'Current' : 'Bieżące')
                        : (isEn ? 'Next' : 'Dalej');
                const category = i === 0
                    ? (isEn ? 'Foundation' : 'Materiał bazowy')
                    : n.id === selectedId
                        ? (isEn ? 'Current session goal' : 'Cel bieżącej sesji')
                        : i === plan.length - 1
                            ? (isEn ? 'Extend your knowledge' : 'Rozszerz wiedzę')
                            : (isEn ? 'Apply and practise' : 'Zastosuj i przećwicz');
                const study = i === 0
                    ? (isEn ? '20–30 min • concepts & revision' : '20–30 min • teoria i powtórka')
                    : n.id === selectedId
                        ? (isEn ? '30–45 min • theory + examples' : '30–45 min • teoria i przykłady')
                        : (isEn ? '25–40 min • practice problems' : '25–40 min • zadania i ćwiczenia');

                return `<button type="button" data-select-node="${escapeHtml(n.id)}" class="knowledge-roadmap-step ${n.id === selectedId ? 'is-current' : ''} ${done ? 'is-complete' : ''}" aria-label="${i + 1}. ${escapeHtml(nameOf(n))} – ${status}"><span class="knowledge-step-number">${i + 1}</span><div><small class="knowledge-step-category">${category}</small><strong>${escapeHtml(nameOf(n))}</strong><em>${study}</em><b>${status}</b></div></button>`;
            }).join('');

            host.querySelectorAll('[data-select-node]').forEach((btn) =>
                btn.addEventListener('click', () => {
                    selectedId = btn.getAttribute('data-select-node');
                    renderAll();
                })
            );
        }

        function updateProgress() {
            const isEn = lang() === 'en';
            const total = nodes.length;
            const done = nodes.filter((n) => state.completed.includes(n.id)).length;
            const pct = total ? Math.round((done / total) * 100) : 0;

            const countEl = root.querySelector('#knowledge-progress-count');
            const pctEl = root.querySelector('#knowledge-progress-pct');
            const ringEl = root.querySelector('#knowledge-progress-ring');
            const nextStepEl = root.querySelector('#knowledge-next-step');
            const continueBtn = root.querySelector('#knowledge-continue');

            if (countEl) countEl.textContent = `${done}/${total}`;
            if (pctEl) pctEl.textContent = `${pct}%`;
            if (ringEl) ringEl.style.strokeDashoffset = String(176 - (176 * pct) / 100);

            if (nextStepEl) {
                nextStepEl.textContent = done === 0
                    ? (isEn ? 'Start with the first section, then choose a topic to study.' : 'Zacznij od pierwszego działu, a potem wybierz zagadnienie do nauki.')
                    : (isEn ? 'Review the selected section, then continue with the next one.' : 'Powtórz wybrany dział, a następnie przejdź do kolejnego.');
            }
            if (continueBtn) {
                continueBtn.textContent = state.completed.includes(selectedId)
                    ? (isEn ? 'Review selected section' : 'Powtórz wybrany dział')
                    : (isEn ? 'Continue learning' : 'Kontynuuj naukę');
            }
        }

        function renderAll() {
            renderGraph();
            renderDetail();
            renderRoadmap();
            updateProgress();
        }

        // Kontrolki wyszukiwania, filtrów, zoomu i resetu
        const searchInput = root.querySelector('#knowledge-search') || root.querySelector('.knowledge-search input');
        searchInput?.addEventListener('input', (e) => {
            searchQuery = e.target.value;
            renderGraph();
        });

        root.querySelectorAll('[data-map-filter]').forEach((btn) => {
            btn.addEventListener('click', () => {
                root.querySelectorAll('[data-map-filter]').forEach((b) => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                filterSubject = btn.getAttribute('data-map-filter') || 'all';
                renderGraph();
            });
        });

        const resetView = () => { scale = 1; tx = 0; ty = 0; applyTransform(); };
        root.querySelector('#knowledge-reset')?.addEventListener('click', resetView);
        root.querySelector('#knowledge-zoom-in')?.addEventListener('click', () => { scale = Math.min(2.2, scale * 1.15); applyTransform(); });
        root.querySelector('#knowledge-zoom-out')?.addEventListener('click', () => { scale = Math.max(0.45, scale / 0.85); applyTransform(); });

        root.querySelector('#knowledge-clear-progress')?.addEventListener('click', () => {
            state = { completed: [], topics: {}, unlockedOverrides: [], sound: state.sound };
            saveState(state);
            renderAll();
        });

        root.querySelector('#knowledge-continue')?.addEventListener('click', () => {
            detailEl.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
            detailEl.querySelector('#knowledge-complete-toggle')?.focus();
        });

        svg.addEventListener('wheel', (e) => {
            if (mobileLayout && !e.ctrlKey) return;
            e.preventDefault();
            const point = svgPoint(e);
            const old = scale;
            scale = Math.max(0.45, Math.min(2.2, scale * (e.deltaY < 0 ? 1.1 : 0.9)));
            tx = point.x - (point.x - tx) * (scale / old);
            ty = point.y - (point.y - ty) * (scale / old);
            applyTransform();
        }, { passive: false });

        svg.addEventListener('pointerdown', (e) => {
            if (e.target.closest?.('[data-node]') || (mobileLayout && e.pointerType === 'touch')) return;
            dragging = true;
            last = svgPoint(e);
            svg.setPointerCapture(e.pointerId);
        });
        svg.addEventListener('pointermove', (e) => {
            if (!dragging) return;
            const point = svgPoint(e);
            tx += point.x - last.x;
            ty += point.y - last.y;
            last = point;
            applyTransform();
        });
        const stopDrag = () => { dragging = false; last = null; };
        svg.addEventListener('pointerup', stopDrag);
        svg.addEventListener('pointercancel', stopDrag);
        svg.addEventListener('pointerleave', stopDrag);

        const resizeHandler = () => {
            const wasMobile = mobileLayout;
            computeLayout();
            if (wasMobile !== mobileLayout) {
                scale = 1;
                tx = 0;
                ty = 0;
                renderGraph();
                applyTransform();
            }
        };
        const languageHandler = () => renderAll();

        window.addEventListener('website-languagechange', languageHandler);
        window.addEventListener('resize', resizeHandler);

        renderAll();
        applyTransform();

        return () => {
            window.removeEventListener('website-languagechange', languageHandler);
            window.removeEventListener('resize', resizeHandler);
        };
    }

    function autoInit() {
        const tryMount = () => {
            const svg = document.getElementById('knowledge-svg');
            if (!svg || svg.dataset.skillTreeMounted === 'true') return;
            const nodes = getNodesFromGlobal();
            if (nodes.length) {
                mount(document, nodes, {
                    onNotify: typeof window.showToast === 'function' ? window.showToast : null
                });
            }
        };

        window.addEventListener('hashchange', () => setTimeout(tryMount, 0));
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => setTimeout(tryMount, 0));
        } else {
            setTimeout(tryMount, 0);
        }
    }

    autoInit();
    return { mount, escapeHtml };
})();

window.SkillTreeEngine = SkillTreeEngine;