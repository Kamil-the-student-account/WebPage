'use strict';

const MATURA_SIM_BRIDGES = {
  projectile: {
    tag: 'CKE · Kinematyka 2D',
    prompt: 'Ciało wyrzucono z poziomu ziemi z prędkością $v_0 = 20\\,\\text{m/s}$ pod kątem $\\alpha = 30^\\circ$. Oblicz stosunek maksymalnej wysokości $H_{\\max}$ do zasięgu rzutu $Z$ (pomiń opory powietrza).',
    solution: 'Korzystamy z $H_{\\max} = \\frac{v_0^2 \\sin^2\\alpha}{2g}$ oraz $Z = \\frac{v_0^2 \\sin(2\\alpha)}{g}$. Dzieląc stronami: $\\frac{H_{\\max}}{Z} = \\frac{\\tan\\alpha}{4} = \\frac{\\sqrt{3}}{12} \\approx 0{,}144$.'
  },
  incline: {
    tag: 'CKE · Dynamika',
    prompt: 'Klocek zsuwa się ze stałą prędkością po równi pochyłej o kącie nachylenia $\\alpha = 30^\\circ$. Wyznacz współczynnik tarcia kinetycznego $\\mu_k$ między klockiem a równią.',
    solution: 'Ruch jednostajny oznacza $a = 0$, więc $mg\\sin\\alpha = \\mu_k mg\\cos\\alpha \\implies \\mu_k = \\tan 30^\\circ = \\frac{\\sqrt{3}}{3} \\approx 0{,}58$.'
  },
  pendulum: {
    tag: 'CKE · Ruch drgający',
    prompt: 'Długość wahadła matematycznego zwiększono czterokrotnie, a amplitudę małych drgań zmniejszono dwukrotnie. Jak zmienił się okres drgań $T$ tego wahadła?',
    solution: 'Dla małych wychyleń okres $T = 2\\pi\\sqrt{\\frac{l}{g}}$ nie zależy od amplitudy, więc wzrośnie $\\sqrt{4} = 2$-krotnie.'
  },
  oscillator: {
    tag: 'CKE · Energia drgań',
    prompt: 'Ciało na sprężynie wykonuje drgania harmoniczne o amplitudzie $A$. Dla jakiego wychylenia $x$ energia kinetyczna jest równa energii potencjalnej sprężystości?',
    solution: 'Z warunku $E_k = E_p = \\frac{1}{2}E_c$ otrzymujemy $\\frac{1}{2}kx^2 = \\frac{1}{2}\\left(\\frac{1}{2}kA^2\\right) \\implies |x| = \\frac{A\\sqrt{2}}{2} \\approx 0{,}71\\,A$.'
  },
  orbit: {
    tag: 'CKE · Grawitacja',
    prompt: 'Satelita krąży po orbicie kołowej na wysokości $h = R_Z$ nad powierzchnią Ziemi. Wyraź jego prędkość orbitalną przez pierwszą prędkość kosmiczną $v_I$.',
    solution: 'Promień orbity wynosi $r = R_Z + h = 2R_Z$. Ponieważ $v = \\sqrt{\\frac{GM}{r}}$, otrzymujemy $v = \\frac{v_I}{\\sqrt{2}} \\approx 0{,}71\\,v_I$.'
  },
  gas: {
    tag: 'CKE · Termodynamika',
    prompt: 'Podczas izobarycznego ogrzewania gazu doskonałego jego temperatura bezwzględna wzrosła z $300\\,\\text{K}$ do $450\\,\\text{K}$. O ile procent wzrosła objętość gazu?',
    solution: 'Z prawa Gay-Lussaca $\\frac{V_2}{V_1} = \\frac{T_2}{T_1} = \\frac{450}{300} = 1{,}5$, zatem objętość wzrosła o $50\\%$.'
  },
  carnot: {
    tag: 'CKE · II Zasada Termodynamiki',
    prompt: 'Silnik Carnota pracuje między źródłem ciepła o temperaturze $T_1 = 600\\,\\text{K}$ a chłodnicą o temperaturze $T_2 = 300\\,\\text{K}$, pobierając $Q_1 = 800\\,\\text{J}$. Oblicz wykonaną pracę użyteczną $W$.',
    solution: 'Sprawność wynosi $\\eta = 1 - \\frac{T_2}{T_1} = 1 - \\frac{300}{600} = 0{,}5$, stąd $W = \\eta Q_1 = 0{,}5 \\cdot 800\\,\\text{J} = 400\\,\\text{J}$.'
  },
  capacitor: {
    tag: 'CKE · Elektrostatyka',
    prompt: 'Naładowany kondensator płaski odłączono od źródła napięcia, a następnie dwukrotnie zwiększono odległość $d$ między jego okładkami. Jak zmieniła się zgromadzona w nim energia?',
    solution: 'Po odłączeniu ładunek $Q = \\text{const}$, natomiast pojemność $C = \\frac{\\varepsilon_0 S}{d}$ maleje 2-krotnie. Z wzoru $E = \\frac{Q^2}{2C}$ energia wzrośnie dwukrotnie.'
  },
  magnetic: {
    tag: 'CKE · Pole magnetyczne',
    prompt: 'Proton i cząstka $\\alpha$ ($m_\\alpha \\approx 4m_p$, $q_\\alpha = 2e$) wpadają prostopadle do jednorodnego pola magnetycznego $\\vec{B}$ z jednakową prędkością $v$. Oblicz stosunek promieni ich torów $R_\\alpha / R_p$.',
    solution: 'Promień toru wynosi $R = \\frac{mv}{qB}$, zatem $\\frac{R_\\alpha}{R_p} = \\frac{m_\\alpha / q_\\alpha}{m_p / q_p} = \\frac{4 / 2}{1 / 1} = 2$.'
  },
  induction: {
    tag: 'CKE · Indukcja EM',
    prompt: 'Strumień indukcji magnetycznej przez zwojnicę o $N = 100$ zwojach zmienia się liniowo o $\\Delta\\Phi = 0{,}04\\,\\text{Wb}$ w czasie $\\Delta t = 0{,}2\\,\\text{s}$. Oblicz wartość indukowanej SEM.',
    solution: 'Z prawa Faradaya $|\\mathcal{E}| = N\\left|\\frac{\\Delta\\Phi}{\\Delta t}\\right| = 100 \\cdot \\frac{0{,}04}{0{,}2} = 20\\,\\text{V}$.'
  },
  rc: {
    tag: 'CKE · Obwody RC',
    prompt: 'Kondensator o pojemności $C = 50\\,\\mu\\text{F}$ ładuje się przez opornik $R = 40\\,\\text{k}\\Omega$. Po jakim czasie napięcie na kondensatorze osiągnie około $63{,}2\\%$ napięcia źródła?',
    solution: 'Poziom $1 - e^{-1} \\approx 63{,}2\\%$ odpowiada jednej stałej czasowej: $\\tau = RC = 40\\cdot 10^3\\,\\Omega \\cdot 50\\cdot 10^{-6}\\,\\text{F} = 2{,}0\\,\\text{s}$.'
  },
  wave: {
    tag: 'CKE · Fale i Optyka',
    prompt: 'Dwa spójne źródła $S_1, S_2$ wysyłają fale o długości $\\lambda = 4\\,\\text{cm}$ w zgodnych fazach. Punkt $P$ leży w odległości $r_1 = 26\\,\\text{cm}$ od $S_1$ i $r_2 = 32\\,\\text{cm}$ od $S_2$. Wzmocnienie czy wygaszenie?',
    solution: 'Różnica dróg $\\Delta r = |r_2 - r_1| = 6\\,\\text{cm} = \\frac{3}{2}\\lambda = (2\\cdot 1 + 1)\\frac{\\lambda}{2}$ — w punkcie $P$ zachodzi maksymalne wygaszenie interferencyjne.'
  },
  standing: {
    tag: 'CKE · Akustyka',
    prompt: 'Struna o długości $L = 0{,}8\\,\\text{m}$ zamocowana na obu końcach drga z częstotliwością podstawową $f_1 = 250\\,\\text{Hz}$. Oblicz prędkość rozchodzenia się fali w tej strunie.',
    solution: 'Dla tonu podstawowego ($n=1$) długość fali $\\lambda_1 = 2L = 1{,}6\\,\\text{m}$, skąd $v = \\lambda_1 f_1 = 1{,}6 \\cdot 250 = 400\\,\\text{m/s}$.'
  },
  bohr: {
    tag: 'CKE · Fizyka atomowa',
    prompt: 'Elektron w atomie wodoru przeskakuje z orbity $n = 3$ na orbitę $n = 2$ (seria Balmera). Oblicz energię wyemitowanego fotonu w elektronowoltach.',
    solution: 'Korzystamy ze wzoru $E_n = -\\frac{13{,}6\\,\\text{eV}}{n^2}$: $\\Delta E = E_3 - E_2 = 13{,}6\\left(\\frac{1}{4} - \\frac{1}{9}\\right) = 13{,}6 \\cdot \\frac{5}{36} \\approx 1{,}89\\,\\text{eV}$.'
  },
  photoelectric: {
    tag: 'CKE · Zjawisko fotoelektryczne',
    prompt: 'Praca wyjścia elektronu z metalu wynosi $W = 2{,}2\\,\\text{eV}$. Metal oświetlono fotonami o energii $E_f = 3{,}7\\,\\text{eV}$. Wyznacz napięcie hamowania $U_h$.',
    solution: 'Z równania Einsteina-Millikana $eU_h = E_{k,\\max} = E_f - W = 3{,}7\\,\\text{eV} - 2{,}2\\,\\text{eV} = 1{,}5\\,\\text{eV}$, zatem $U_h = 1{,}5\\,\\text{V}$.'
  }
};

function attachMaturaBridge(article, type) {
  if (!article || article.querySelector('.sim-exam-bridge')) return;
  const item = MATURA_SIM_BRIDGES[type];
  if (!item) return;

  const details = document.createElement('details');
  details.className = 'sim-exam-bridge';
  details.innerHTML = `
    <summary>
      <span>Sprawdź się na zadaniu maturalnym</span>
      <span class="sim-exam-tag">${item.tag}</span>
    </summary>
    <div class="sim-exam-body">
      <p>${item.prompt}</p>
      <div class="sim-exam-actions">
        <button type="button" class="sim-exam-btn" data-toggle-sol>Pokaż szkic rozwiązania CKE</button>
        <a class="sim-exam-btn" href="${siteHref('/zbiory-zadan/')}" data-route="/zbiory-zadan/">Więcej zadań w zbiorach →</a>
      </div>
      <div class="sim-exam-solution" hidden>${item.solution}</div>
    </div>
  `;

  const solBox = details.querySelector('.sim-exam-solution');
  const toggleBtn = details.querySelector('[data-toggle-sol]');
  if (toggleBtn && solBox) {
    toggleBtn.addEventListener('click', () => {
      solBox.hidden = !solBox.hidden;
      toggleBtn.textContent = solBox.hidden
          ? 'Pokaż szkic rozwiązania CKE'
          : 'Ukryj szkic rozwiązania CKE';
    });
  }

  article.appendChild(details);
  if (window.renderMathInElement) {
    window.renderMathInElement(details, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '$', right: '$', display: false }
      ]
    });
  }
}

const PhysicsAnimations = {
  init(root) {
    const canvases = Array.from(root.querySelectorAll('canvas[data-simulation]'));
    if (!canvases.length) return null;

    const cleanups = [];
    const instances = [];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = null;
    let simulationTime = 0;
    let lastFrameTime = null;

    const add = (el, type, fn, opt) => {
      el.addEventListener(type, fn, opt);
      cleanups.push(() => el.removeEventListener(type, fn, opt));
    };

    const read = (article, id) => {
      const el = article.querySelector('#' + id);
      return el ? Number(el.value) : 0;
    };

    const set = (article, id, value) => {
      const el = article.querySelector('#' + id);
      if (el) el.textContent = value;
    };

    const format = (value, digits = 2) => {
      if (!Number.isFinite(value)) return '—';
      const lang = typeof window.I18n !== 'undefined' && window.I18n.language ? window.I18n.language : 'pl';
      return new Intl.NumberFormat(lang, {
        maximumFractionDigits: digits,
        minimumFractionDigits: digits
      }).format(value);
    };

    const surface = (canvas) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return null;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;
      const pw = Math.round(w * dpr);
      const ph = Math.round(h * dpr);
      if (canvas.width !== pw || canvas.height !== ph) {
        canvas.width = pw;
        canvas.height = ph;
      }
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      return { ctx, w, h };
    };

    const grid = (ctx, w, h) => {
      ctx.strokeStyle = 'rgba(237,237,237,.08)';
      ctx.lineWidth = 1;
      for (let x = 20; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 20; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
    };

    const dot = (ctx, x, y, r, c) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    };

    const line = (ctx, x1, y1, x2, y2, c, width = 2) => {
      ctx.strokeStyle = c;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    };

    const arrow = (ctx, x1, y1, x2, y2, c = '#ff7a59', width = 2) => {
      const a = Math.atan2(y2 - y1, x2 - x1);
      const head = 7;
      line(ctx, x1, y1, x2, y2, c, width);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - head * Math.cos(a - 0.55), y2 - head * Math.sin(a - 0.55));
      ctx.lineTo(x2 - head * Math.cos(a + 0.55), y2 - head * Math.sin(a + 0.55));
      ctx.closePath();
      ctx.fill();
    };

    const label = (ctx, text, x, y, c = '#ededed', align = 'left') => {
      ctx.fillStyle = c;
      ctx.font = '11px JetBrains Mono, monospace';
      ctx.textAlign = align;
      ctx.fillText(text, x, y);
    };

    const pulse = (ctx, x, y, r, c, phase = 0) => {
      ctx.strokeStyle = c;
      ctx.globalAlpha = 0.35 + 0.25 * Math.sin(phase);
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.globalAlpha = 1;
    };

    const wavePacket = (ctx, x1, y1, x2, y2, color, amp = 4, waves = 3.5) => {
      const dx = x2 - x1;
      const dy = y2 - y1;
      const dist = Math.hypot(dx, dy);
      if (dist < 4) return;
      const ux = dx / dist;
      const uy = dy / dist;
      const nx = -uy;
      const ny = ux;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      const steps = 28;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const env = Math.sin(Math.PI * t);
        const offset = Math.sin(t * Math.PI * 2 * waves) * amp * env;
        const px = x1 + dx * t + nx * offset;
        const py = y1 + dy * t + ny * offset;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      arrow(ctx, x2 - ux * 6, y2 - uy * 6, x2, y2, color, 1.8);
    };

    const wavelengthToColor = (nm) => {
      if (nm < 380) return '#a78bfa';
      if (nm < 450) return '#818cf8';
      if (nm < 495) return '#38bdf8';
      if (nm < 570) return '#34d399';
      if (nm < 620) return '#fbbf24';
      if (nm <= 750) return '#ff5a5f';
      return '#ff7a59';
    };

    function drawAnimated(ctx, w, h, time, article, type) {
      grid(ctx, w, h);
      const coral = '#ff7a59';
      const blue = '#38bdf8';
      const green = '#34d399';
      const ink = '#ededed';

      if (type === 'projectile') {
        const a = (read(article, 'sim-launch-angle') * Math.PI) / 180;
        const v = read(article, 'sim-launch-speed');
        const g = read(article, 'sim-launch-gravity');
        const vy = v * Math.sin(a);
        const vx = v * Math.cos(a);
        const flight = (2 * vy) / g;
        const range = vx * flight;
        const height = (vy * vy) / (2 * g);
        const scale = Math.min((w - 55) / Math.max(range, 1), (h - 35) / Math.max(height, 1));
        const pt = (time % (flight + 1)) % flight;
        const x = 28 + vx * pt * scale;
        const y = h - 20 - Math.max(0, vy * pt - 0.5 * g * pt * pt) * scale;

        ctx.strokeStyle = coral;
        ctx.beginPath();
        for (let i = 0; i <= 60; i++) {
          const tt = (flight * i) / 60;
          const xx = 28 + vx * tt * scale;
          const yy = h - 20 - Math.max(0, vy * tt - 0.5 * g * tt * tt) * scale;
          if (!i) ctx.moveTo(xx, yy);
          else ctx.lineTo(xx, yy);
        }
        ctx.stroke();
        dot(ctx, x, y, 6, coral);

        const vv = vy - g * pt;
        const vlen = Math.max(18, Math.min(58, Math.sqrt(vx * vx + vv * vv) * 2));
        arrow(ctx, x, y, x + (vx / v) * Math.min(vlen, 55), y - (vv / v) * Math.min(vlen, 55), blue, 2);
        arrow(ctx, x, y, x, y + 34, '#a78bfa', 2);
        label(ctx, 'v', x + 10, y - 5, blue);
        label(ctx, 'g', x + 6, y + 46, '#a78bfa');

        set(article, 'sim-projectile-range', format(range, 1) + ' m');
        set(article, 'sim-projectile-height', format(height, 1) + ' m');
        set(article, 'sim-projectile-time', format(flight, 2) + ' s');
        set(article, 'sim-projectile-vx', format(vx, 2) + ' m/s');
        set(article, 'sim-projectile-vy', format(vy - g * pt, 2) + ' m/s');
        set(article, 'sim-projectile-ay', format(-g, 2) + ' m/s²');
      } else if (type === 'incline') {
        const a = (read(article, 'sim-incline-angle') * Math.PI) / 180;
        const m = read(article, 'sim-incline-mass');
        const mu = read(article, 'sim-incline-friction');
        const acc = Math.max(0, 9.81 * (Math.sin(a) - mu * Math.cos(a)));
        const N = m * 9.81 * Math.cos(a);
        const fr = acc > 0 ? mu * N : m * 9.81 * Math.sin(a);

        // Podstawa (lewy dół) -> Szczyt (prawa góra), klocek zsuwa się ZE SZCZYTU W DÓŁ
        const bx = 42;
        const by = h - 26;
        const lenPx = Math.min((w - 90) / Math.max(Math.cos(a), 0.35), (h - 56) / Math.max(Math.sin(a), 0.25));
        const tx = bx + lenPx * Math.cos(a);
        const ty = by - lenPx * Math.sin(a);

        ctx.fillStyle = 'rgba(255,122,89,.08)';
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(tx, ty);
        ctx.lineTo(tx, by);
        ctx.closePath();
        ctx.fill();

        line(ctx, bx, by, tx, by, 'rgba(237,237,237,.35)', 2);
        line(ctx, tx, by, tx, ty, 'rgba(237,237,237,.35)', 2);
        line(ctx, bx, by, tx, ty, coral, 3);

        ctx.strokeStyle = 'rgba(237,237,237,.45)';
        ctx.beginPath();
        ctx.arc(bx, by, 26, -a, 0);
        ctx.stroke();
        label(ctx, 'α', bx + 30, by - 6, ink);

        // Kinematyka zsuwania w dół równi (od p = 0 na szczycie do p = 1 u podstawy)
        const rampMeters = 4.0;
        const travelTime = acc > 0 ? Math.sqrt((2 * rampMeters) / acc) : Infinity;
        const cycle = Number.isFinite(travelTime) ? travelTime + 0.65 : 1;
        const elapsed = time % cycle;
        const sMeters = acc > 0 ? Math.min(rampMeters, 0.5 * acc * elapsed * elapsed) : 0;
        const p = acc > 0 ? sMeters / rampMeters : 0.32;

        const sx = tx + (bx - tx) * p;
        const sy = ty + (by - ty) * p;

        // Klocka nie zatapiamy w linii równi: środek masy przesunięty wzdłuż normalnej (-sin a, -cos a)
        const blockW = 24;
        const blockH = 16;
        const cmX = sx - (blockH * 0.5) * Math.sin(a);
        const cmY = sy - (blockH * 0.5) * Math.cos(a);

        ctx.save();
        ctx.translate(sx, sy);
        ctx.rotate(-a);
        ctx.fillStyle = 'rgba(255,122,89,.25)';
        ctx.strokeStyle = coral;
        ctx.lineWidth = 2;
        ctx.fillRect(-blockW / 2, -blockH, blockW, blockH);
        ctx.strokeRect(-blockW / 2, -blockH, blockW, blockH);
        ctx.restore();

        const forceScale = 16 + Math.min(18, m * 1.6);
        const nLen = forceScale * Math.cos(a);
        const fLen = Math.min(nLen * 1.15, forceScale * (acc > 0 ? mu * Math.cos(a) : Math.sin(a)));

        // mg: pionowo w dół
        arrow(ctx, cmX, cmY, cmX, cmY + forceScale, '#a78bfa', 2.2);
        label(ctx, 'mg', cmX + 6, cmY + forceScale + 4, '#a78bfa');

        // N: prostopadle w górę od równi
        const nx = cmX - nLen * Math.sin(a);
        const ny = cmY - nLen * Math.cos(a);
        arrow(ctx, cmX, cmY, nx, ny, blue, 2.2);
        label(ctx, 'N', nx - 12, ny - 4, blue);

        // T: siła tarcia skierowana w górę równi (przeciwnie do zsuwania)
        if (fLen > 2) {
          const fx = cmX + fLen * Math.cos(a);
          const fy = cmY - fLen * Math.sin(a);
          arrow(ctx, cmX, cmY, fx, fy, green, 2.2);
          label(ctx, 'T', fx + 5, fy - 4, green);
        }

        if (acc <= 0) {
          label(ctx, 'spoczynek (μ ≥ tg α)', w * 0.5, 22, green, 'center');
        }

        set(article, 'sim-incline-acceleration', format(acc, 2) + ' m/s²');
        set(article, 'sim-incline-normal', format(N, 1) + ' N');
        set(article, 'sim-incline-friction-force', format(fr, 1) + ' N');
      } else if (type === 'two-body') {
        const m1 = read(article, 'sim-two-mass1');
        const m2 = read(article, 'sim-two-mass2');
        const F = read(article, 'sim-two-force');
        const y = h * 0.5;
        const x1 = w * 0.28;
        const x2 = w * 0.72;
        const total = m1 + m2;
        const acc = F * (1 / m1 + 1 / m2);
        const phase = time * Math.sqrt(Math.max(acc, 0.01)) * 0.35;
        const shift = Math.sin(phase) * Math.min(w * 0.05, 18);
        const p1 = m2 / total;
        const p2 = m1 / total;

        dot(ctx, x1 - shift * p1, y, 12 + Math.min(6, m1), coral);
        dot(ctx, x2 + shift * p2, y, 12 + Math.min(6, m2), blue);
        arrow(ctx, x1 - shift * p1, y, x1 - shift * p1 + 28 + (F / m1) * 2, y, coral, 3);
        arrow(ctx, x2 + shift * p2, y, x2 + shift * p2 - 28 - (F / m2) * 2, y, blue, 3);
        label(ctx, 'F₁=' + format(F, 1) + ' N', x1, y - 18, coral);
        label(ctx, 'F₂=' + format(F, 1) + ' N', x2 - 70, y + 22, blue);

        set(article, 'sim-two-a1', format(F / m1, 2) + ' m/s²');
        set(article, 'sim-two-a2', format(F / m2, 2) + ' m/s²');
        set(article, 'sim-two-force-out', format(F, 1) + ' N');
      } else if (type === 'torque') {
        const F = read(article, 'sim-torque-force');
        const r = read(article, 'sim-torque-arm');
        const a = (read(article, 'sim-torque-angle') * Math.PI) / 180;
        const M = r * F * Math.sin(a);
        const arm = 25 + r * 24;
        const angularSpeed = Math.sign(M) * Math.min(1.6, Math.sqrt(Math.abs(M) / 40));

        ctx.save();
        ctx.translate(w * 0.5, h * 0.5);
        ctx.rotate(time * angularSpeed);
        ctx.strokeStyle = ink;
        ctx.beginPath();
        ctx.arc(0, 0, 35, 0, Math.PI * 2);
        ctx.stroke();
        arrow(ctx, 0, 0, arm, 0, coral, 4);
        dot(ctx, arm, 0, 6, coral);
        arrow(ctx, arm, 0, arm - Math.sin(a) * Math.min(35, F), -Math.cos(a) * Math.min(35, F), blue, 3);
        ctx.restore();
        label(ctx, 'r', w * 0.5 + 38, h * 0.5 - 20, coral);
        label(ctx, 'F', w * 0.5 + 75, h * 0.5 - 55, blue);

        set(article, 'sim-torque-value', format(M, 2) + ' N·m');
        set(article, 'sim-torque-force-out', format(F, 1) + ' N');
        set(article, 'sim-torque-direction', M >= 0 ? 'CCW / +' : 'CW / −');
      } else if (type === 'inertia') {
        const m = read(article, 'sim-inertia-mass');
        const R = read(article, 'sim-inertia-radius');
        const disk = 0.5 * m * R * R;
        const rod = (m * (2 * R) * (2 * R)) / 12;
        const diskScale = Math.min(1.35, Math.max(0.35, R / 0.5));
        const rodHalf = 50 * diskScale;
        const diskAngle = (time * 0.8) / Math.sqrt(Math.max(disk, 0.01));
        const rodAngle = (time * 0.8) / Math.sqrt(Math.max(rod, 0.01));

        ctx.save();
        ctx.translate(w * 0.35, h * 0.5);
        ctx.rotate(diskAngle);
        ctx.strokeStyle = ink;
        ctx.beginPath();
        ctx.arc(0, 0, 35 * diskScale, 0, Math.PI * 2);
        ctx.stroke();
        arrow(ctx, 0, 0, 35 * diskScale, 0, coral, 2);
        ctx.restore();

        ctx.save();
        ctx.translate(w * 0.72, h * 0.5);
        ctx.rotate(rodAngle);
        line(ctx, -rodHalf, 0, rodHalf, 0, coral, 8);
        dot(ctx, rodHalf, 0, 5, blue);
        ctx.restore();
        pulse(ctx, w * 0.35, h * 0.5, 42 * diskScale, blue, time * 2);

        set(article, 'sim-inertia-disk', format(disk, 3) + ' kg·m²');
        set(article, 'sim-inertia-rod', format(rod, 3) + ' kg·m²');
        set(article, 'sim-inertia-factor', format(disk / rod, 2));
      } else if (type === 'pendulum') {
        const L = read(article, 'sim-pendulum-length');
        const a = (read(article, 'sim-pendulum-angle') * Math.PI) / 180;
        const g = read(article, 'sim-pendulum-gravity');
        const T = 2 * Math.PI * Math.sqrt(L / g);
        const ang = a * Math.cos(time * Math.sqrt(g / L));
        const originX = w * 0.5;
        const originY = 25;
        const pend = Math.min(h * 0.7, L * 70);
        const px = originX + Math.sin(ang) * pend;
        const py = originY + Math.cos(ang) * pend;

        line(ctx, originX, originY, px, py, ink, 2);
        dot(ctx, px, py, 10, coral);
        arrow(ctx, px, py, px, py + 42, '#a78bfa', 2);
        arrow(ctx, px, py, originX + (px - originX) * 0.72, originY + (py - originY) * 0.72, blue, 2);
        label(ctx, 'mg', px + 8, py + 38, '#a78bfa');
        label(ctx, 'N', px - 14, py - 24, blue);

        set(article, 'sim-pendulum-period', format(T, 2) + ' s');
        set(article, 'sim-pendulum-frequency', format(1 / T, 3) + ' Hz');
        set(article, 'sim-pendulum-energy', format(0.5 * g * L * Math.sin(a) ** 2, 3) + ' J/kg');
      } else if (type === 'gas') {
        const T = read(article, 'sim-gas-temperature');
        const V = read(article, 'sim-gas-volume');
        const p = (0.01 * 8.314 * T) / V;
        const speed = 0.55 + Math.sqrt(T / 300);
        const volumeScale = 0.45 + 0.45 * Math.sqrt(V / 30);
        const cw = w * 0.76 * volumeScale;
        const ch = h * 0.72 * volumeScale;
        const x0 = (w - cw) / 2;
        const y0 = (h - ch) / 2;

        ctx.strokeStyle = 'rgba(237,237,237,.45)';
        ctx.strokeRect(x0, y0, cw, ch);
        for (let i = 0; i < 30; i++) {
          const x = x0 + ((i * 73 + time * 18 * speed * ((i % 2) + 1)) % cw);
          const y = y0 + ((i * 41 + time * 11 * speed * ((i % 3) + 1)) % ch);
          dot(ctx, x, y, 2.5, blue);
          arrow(ctx, x, y, x + (i % 2 ? -8 : 8), y + ((i % 3) - 1) * 5, 'rgba(56,189,248,.6)', 1);
        }

        set(article, 'sim-gas-pressure', format(p, 1) + ' kPa');
        set(article, 'sim-gas-amount', '0,010 mol');
        set(article, 'sim-gas-pv', format(p * V, 1) + ' kPa·L');
      } else if (type === 'heat') {
        const t1 = read(article, 'sim-heat-hot-temperature');
        const t2 = read(article, 'sim-heat-cold-temperature');
        const m1 = read(article, 'sim-heat-hot-mass');
        const teq = (m1 * t1 + t2) / (m1 + 1);
        const q = m1 * 4186 * (t1 - teq);
        const x1 = w * 0.32;
        const x2 = w * 0.68;
        const delta = t1 - t2;
        const flow = Math.abs(delta);
        const hotR = 26 + Math.min(14, m1 * 7);
        const hotLevel = Math.min(0.85, Math.max(0.15, t1 / 120));
        const coldLevel = Math.min(0.85, Math.max(0.15, t2 / 120));
        const direction = Math.sign(delta);
        const period = Math.max(0.35, 1.8 - flow / 100);

        dot(ctx, x1, h * 0.5, hotR, 'rgba(255,122,89,.28)');
        dot(ctx, x2, h * 0.5, 34, 'rgba(56,189,248,.22)');
        ctx.fillStyle = coral;
        ctx.fillRect(x1 - hotR * 0.55, h * 0.5 + hotR * 0.45 - hotLevel * hotR * 0.9, hotR * 1.1, hotLevel * hotR * 0.9);
        ctx.fillStyle = blue;
        ctx.fillRect(x2 - 22, h * 0.5 + 24 - coldLevel * 48, 44, coldLevel * 48);

        for (let i = 0; i < 5; i++) {
          const phase = (time / period + i * 0.2) % 1;
          const x = direction >= 0 ? x1 + 30 + (x2 - x1 - 60) * phase : x2 - 30 - (x2 - x1 - 60) * phase;
          dot(ctx, x, h * 0.5 + (i % 2 ? 8 : -8), 3, coral);
          arrow(ctx, x - 8 * direction, h * 0.5, x + 8 * direction, h * 0.5, coral, 1);
        }
        label(ctx, format(t1, 0) + ' °C', x1, h * 0.5 + hotR + 16, coral, 'center');
        label(ctx, format(t2, 0) + ' °C', x2, h * 0.5 + 52, blue, 'center');

        set(article, 'sim-heat-equilibrium', format(teq, 1) + ' °C');
        set(article, 'sim-heat-energy', format(q / 1000, 2) + ' kJ');
        set(article, 'sim-heat-cold-rise', format(teq - t2, 1) + ' °C');
      } else if (type === 'carnot') {
        const th = read(article, 'sim-carnot-hot');
        const tc = read(article, 'sim-carnot-cold');
        const eff = Math.max(0, 1 - tc / th);
        const x0 = w * 0.25;
        const y0 = h * 0.24;
        const cw = w * 0.5;
        const ch = h * 0.52;
        const speed = 0.12 + eff * 0.6;
        const ph = (time * speed) % 1;
        const pts = [[x0, y0], [x0 + cw, y0], [x0 + cw, y0 + ch], [x0, y0 + ch]];
        const idx = Math.floor(ph * 4);
        const u = ph * 4 - idx;
        const x = pts[idx][0] + (pts[(idx + 1) % 4][0] - pts[idx][0]) * u;
        const y = pts[idx][1] + (pts[(idx + 1) % 4][1] - pts[idx][1]) * u;
        const hotHeight = ch * Math.min(0.9, 0.25 + th / 1200);
        const coldHeight = ch * Math.min(0.9, 0.25 + tc / 800);

        ctx.fillStyle = 'rgba(255,122,89,.12)';
        ctx.fillRect(x0 - 32, y0 + ch - hotHeight, 22, hotHeight);
        ctx.fillStyle = 'rgba(56,189,248,.12)';
        ctx.fillRect(x0 + cw + 10, y0 + ch - coldHeight, 22, coldHeight);
        ctx.strokeStyle = coral;
        ctx.strokeRect(x0, y0, cw, ch);
        pulse(ctx, x, y, 10 + eff * 8, coral, time * 3);
        dot(ctx, x, y, 6, coral);
        arrow(ctx, x, y, x + (x > w * 0.5 ? -18 : 18), y + (y > h * 0.5 ? -18 : 18), blue, 2);
        label(ctx, 'η ' + format(eff * 100, 0) + '%', w * 0.5, h * 0.5, coral, 'center');

        set(article, 'sim-carnot-efficiency', format(eff * 100, 1) + ' %');
        set(article, 'sim-carnot-tempdrop', format(th - tc, 0) + ' K');
        set(article, 'sim-carnot-work', format(eff * 100, 1) + ' J/kg');
      } else if (type === 'orbit') {
        const r = read(article, 'sim-orbit-radius');
        const M = read(article, 'sim-orbit-mass');
        const mu = 398600 * M;
        const v = Math.sqrt(mu / r);
        const T = ((2 * Math.PI * r) / v) * 60;
        const R = Math.min(w, h) * (0.16 + (0.19 * (r - 100)) / 900);
        const angularSpeed = Math.min(2.4, 0.55 * Math.sqrt(M) * Math.pow(500 / r, 1.5));
        const ph = time * angularSpeed;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const x = cx + Math.cos(ph) * R;
        const y = cy + Math.sin(ph) * R;

        dot(ctx, cx, cy, 18, coral);
        ctx.strokeStyle = blue;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();
        dot(ctx, x, y, 6, green);
        arrow(ctx, x, y, x - Math.sin(ph) * 38, y + Math.cos(ph) * 38, blue, 2);
        arrow(ctx, x, y, cx + (x - cx) * 0.55, cy + (y - cy) * 0.55, coral, 2);
        label(ctx, 'v ' + format(v, 1) + ' km/s', x - Math.sin(ph) * 38, y + Math.cos(ph) * 38 + 12, blue);

        set(article, 'sim-orbit-speed', format(v, 2) + ' km/s');
        set(article, 'sim-orbit-period', format(T / 60, 1) + ' h');
        set(article, 'sim-orbit-relative', format(M, 1) + ' M⊕');
      } else if (type === 'escape') {
        const R = read(article, 'sim-escape-radius');
        const M = read(article, 'sim-escape-mass');
        const ve = 11.2 * Math.sqrt(M / R);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const rr = Math.min(50, 24 + R * 4);
        const p = (time * (0.05 + ve / 90)) % 1;
        const x = cx + w * 0.28 * p;
        const y = cy - h * 0.25 * p;

        dot(ctx, cx, cy, rr, coral);
        dot(ctx, x, y, 5, green);
        arrow(ctx, x, y, x + 36, y - 18, blue, 2);
        label(ctx, 'v_II ' + format(ve, 1) + ' km/s', x + 18, y - 30, blue);

        set(article, 'sim-escape-speed', format(ve, 2) + ' km/s');
        set(article, 'sim-escape-energy', format((0.5 * ve * ve) / 1000, 2) + ' kJ/kg');
        set(article, 'sim-escape-earth', format(ve / 11.2, 2) + ' vZ');
      } else if (type === 'kepler') {
        const e = read(article, 'sim-kepler-eccentricity');
        const a = read(article, 'sim-kepler-semi');
        const T = Math.sqrt(a * a * a);
        const R = Math.min(w * 0.36, h * 0.34) * (0.45 + (0.5 * (a - 0.5)) / 2.5);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const meanAnomaly = (time / (T * 4)) * Math.PI * 2;
        let eccentricAnomaly = meanAnomaly;
        for (let i = 0; i < 6; i++) {
          eccentricAnomaly -= (eccentricAnomaly - e * Math.sin(eccentricAnomaly) - meanAnomaly) / (1 - e * Math.cos(eccentricAnomaly));
        }
        const bodyX = cx + R * (Math.cos(eccentricAnomaly) - e);
        const bodyY = cy + R * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly);

        ctx.save();
        ctx.translate(cx, cy);
        ctx.strokeStyle = blue;
        ctx.beginPath();
        ctx.ellipse(-R * e, 0, R, R * Math.sqrt(1 - e * e), 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();

        ctx.fillStyle = 'rgba(255,122,89,.12)';
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + R * (Math.cos(eccentricAnomaly - 0.15) - e), cy + R * Math.sqrt(1 - e * e) * Math.sin(eccentricAnomaly - 0.15));
        ctx.lineTo(bodyX, bodyY);
        ctx.closePath();
        ctx.fill();

        dot(ctx, cx, cy, 5, coral);
        dot(ctx, bodyX, bodyY, 5, green);
        arrow(ctx, cx, cy, bodyX, bodyY, coral, 2);
        arrow(ctx, bodyX, bodyY, bodyX - R * Math.sin(eccentricAnomaly), bodyY + R * Math.sqrt(1 - e * e) * Math.cos(eccentricAnomaly), blue, 2);

        set(article, 'sim-kepler-period', format(T, 2) + ' lata');
        set(article, 'sim-kepler-areas', 'stała dA/dt');
        set(article, 'sim-kepler-distance', format(a * (1 - e), 2) + ' AU');
      } else if (type === 'magnetic') {
        const B = read(article, 'sim-magnetic-field') / 1000;
        const v = read(article, 'sim-magnetic-speed') * 1000;
        const m = 1.672e-27;
        const q = 1.602e-19;
        const r = (m * v) / (q * Math.max(B, 0.0001));
        const T = (2 * Math.PI * m) / (q * Math.max(B, 0.0001));
        const radiusFactor = Math.min(0.42, Math.max(0.1, (v / 200000) * (4 / (B * 1000))));
        const R = Math.min(w, h) * radiusFactor;
        const ph = time * 0.45 * ((B * 1000) / 4);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const x = cx + Math.cos(ph) * R;
        const y = cy + Math.sin(ph) * R;

        ctx.strokeStyle = blue;
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.stroke();
        dot(ctx, x, y, 7, coral);
        arrow(ctx, x, y, x - Math.sin(ph) * 35, y + Math.cos(ph) * 35, green, 2);
        arrow(ctx, x, y, x - Math.cos(ph) * 28, y - Math.sin(ph) * 28, coral, 2);
        label(ctx, 'v', x - Math.sin(ph) * 35, y + Math.cos(ph) * 35 + 12, green);
        label(ctx, 'F=qv×B', x - Math.cos(ph) * 28, y - Math.sin(ph) * 28 - 8, coral);

        set(article, 'sim-magnetic-radius', format(r / 1000, 1) + ' km');
        set(article, 'sim-magnetic-period', format(T * 1e6, 2) + ' μs');
        set(article, 'sim-magnetic-particle', 'proton (+e)');
      } else if (type === 'solenoid') {
        const n = read(article, 'sim-solenoid-turns');
        const I = read(article, 'sim-solenoid-current');
        const B = 1.256637e-6 * n * I;
        const turns = Math.min(14, Math.max(3, Math.round(3 + n / 250)));
        const speed = 0.25 + Math.min(1.4, B * 300);

        ctx.fillStyle = 'rgba(56,189,248,.12)';
        ctx.fillRect(w * 0.22, h * 0.32, w * 0.56, h * 0.36);
        ctx.strokeStyle = coral;
        for (let i = 0; i < turns; i++) {
          const x = w * 0.24 + i * ((w * 0.52) / (turns - 1));
          ctx.beginPath();
          ctx.ellipse(x, h * 0.5, Math.min(8, w * 0.025), 22, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let i = 0; i < 5; i++) {
          const x = w * 0.25 + i * ((w * 0.5) / 4) + ((time * 18 * speed) % 20);
          if (x < w * 0.75) arrow(ctx, x, h * 0.5, x + 18, h * 0.5, blue, 2);
        }
        label(ctx, 'B', w * 0.78, h * 0.5, blue);

        set(article, 'sim-solenoid-field', format(B * 1000, 3) + ' mT');
        set(article, 'sim-solenoid-flux', format(B * 0.01 * 1000, 3) + ' mWb·m²');
        set(article, 'sim-solenoid-amphere', 'idealny model');
      } else if (type === 'induction') {
        const A = read(article, 'sim-induction-area');
        const db = read(article, 'sim-induction-field');
        const N = read(article, 'sim-induction-turns');
        const emf = N * A * db;
        const cx = w * 0.5;
        const cy = h * 0.5;
        const size = 0.28 + 0.38 * Math.sqrt(A);
        const turns = Math.min(12, Math.max(2, Math.round(N / 8)));
        const speed = 0.2 + Math.min(1.5, emf * 0.08);

        ctx.strokeStyle = blue;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.25 * speed);
        ctx.strokeRect((-w * size) / 2, -h * 0.38, w * size, h * 0.76);
        for (let i = 1; i < turns; i++) {
          const offset = (-w * size) / 2 + (w * size * i) / turns;
          ctx.strokeRect(offset, -h * 0.38, 1, h * 0.76);
        }
        ctx.restore();

        for (let i = 0; i < 6; i++) {
          pulse(ctx, cx + ((i % 3) - 1) * 18, cy + (i < 3 ? -25 : 25), 10 + (i % 2) * 5, coral, time * speed * 2 + i);
        }
        arrow(ctx, cx - (w * size) / 2, cy, cx - (w * size) / 2, cy - 55, coral, 2);
        label(ctx, 'Φ', cx - (w * size) / 2 - 14, cy - 60, coral);

        set(article, 'sim-induction-emf', format(emf, 2) + ' V');
        set(article, 'sim-induction-flux', format(A * db, 3) + ' Wb/s');
        set(article, 'sim-induction-direction', '−dΦ/dt');
      } else if (type === 'coulomb') {
        const q1 = read(article, 'sim-coulomb-q1') * 1e-6;
        const q2 = read(article, 'sim-coulomb-q2') * 1e-6;
        const r = read(article, 'sim-coulomb-distance');
        const F = (8.987e9 * Math.abs(q1 * q2)) / (r * r);
        const V = (8.987e9 * q1) / r;
        const sep = Math.min(w * 0.52, 35 + r * 80);
        const x1 = w * 0.5 - sep / 2;
        const x2 = w * 0.5 + sep / 2;
        const y = h * 0.5;
        const forceLength = Math.min(62, 8 + Math.log1p(F) * 12);

        dot(ctx, x1, y, 10, q1 >= 0 ? coral : blue);
        dot(ctx, x2, y, 10, q2 >= 0 ? coral : blue);
        for (let i = 0; i < 7; i++) {
          const x = x1 + ((x2 - x1) * i) / 6;
          pulse(ctx, x, y, 12 + Math.abs(q1 * q2) * 0.6, blue, time * 1.5 + i * 0.3);
        }
        const same = q1 * q2 >= 0;
        arrow(ctx, x1, y, x1 + (same ? -forceLength : forceLength), y, coral, 3);
        arrow(ctx, x2, y, x2 + (same ? forceLength : -forceLength), y, blue, 3);
        label(ctx, 'F₁', x1 - 15, y - 18, coral);
        label(ctx, 'F₂', x2 - 10, y + 22, blue);

        set(article, 'sim-coulomb-force', format(F, 4) + ' N');
        set(article, 'sim-coulomb-kind', same ? 'odrzut' : 'przyciąganie');
        set(article, 'sim-coulomb-potential', format(V, 2) + ' V');
      } else if (type === 'capacitor') {
        const A = read(article, 'sim-capacitor-area');
        const d = read(article, 'sim-capacitor-distance');
        const U = read(article, 'sim-capacitor-voltage');
        const C = (8.854e-12 * A) / d;
        const Q = C * U;
        const E = U / d;
        const sep = w * (0.22 + (0.28 * (d - 0.001)) / 0.019);
        const cx = w * 0.5;
        const plateH = h * (0.38 + 0.34 * Math.sqrt(A / 0.5));
        const x1 = cx - sep / 2;
        const x2 = cx + sep / 2;
        const fieldLines = Math.min(12, Math.max(2, Math.round(E / 9000)));

        line(ctx, x1, h * 0.5 - plateH / 2, x1, h * 0.5 + plateH / 2, coral, 5);
        line(ctx, x2, h * 0.5 - plateH / 2, x2, h * 0.5 + plateH / 2, blue, 5);
        for (let i = 0; i < fieldLines; i++) {
          const y = h * 0.5 - plateH / 2 + (plateH * i) / Math.max(1, fieldLines - 1);
          const phase = (time * 18 + i * 5) % sep;
          arrow(ctx, x1 + phase * 0.06, y, x2, y, 'rgba(237,237,237,.4)', 1);
        }
        label(ctx, 'E = ' + format(E / 1000, 1) + ' kV/m', cx, h - 12, ink, 'center');

        set(article, 'sim-capacitor-c', format(C * 1e12, 2) + ' pF');
        set(article, 'sim-capacitor-q', format(Q * 1e9, 2) + ' nC');
        set(article, 'sim-capacitor-field', format(E / 1000, 2) + ' kV/m');
      } else if (type === 'dipole') {
        const q = read(article, 'sim-dipole-charge') * 1e-6;
        const d = read(article, 'sim-dipole-separation');
        const x = read(article, 'sim-dipole-position');
        const p = q * d;
        const V = (8.987e9 * p) / (x * x);
        const E = (2 * 8.987e9 * p) / (x * x * x);
        const sep = Math.min(w * 0.42, 30 + d * 90);
        const cx = w * 0.5;
        const cy = h * 0.5;
        const x1 = cx - sep / 2;
        const x2 = cx + sep / 2;
        const probeX = w * (0.2 + (0.65 * (x - 0.1)) / 1.9);
        const fieldScale = Math.min(1, Math.max(0.15, Math.abs(E) / 50000));

        dot(ctx, x1, cy, 7 + q * 1.2, coral);
        dot(ctx, x2, cy, 7 + q * 1.2, blue);
        for (let i = 0; i < 6; i++) {
          const xx = x1 + 20 + ((x2 - x1 + 80) * i) / 5;
          const dy = Math.sin(time * 1.5 + i) * 18 * fieldScale;
          arrow(ctx, xx, cy, xx, cy + dy, blue, 1 + fieldScale);
        }
        dot(ctx, probeX, cy, 4, '#facc15');
        label(ctx, 'x', probeX, cy - 12, '#facc15', 'center');
        label(ctx, 'p', cx - 8, cy - 18, coral);

        set(article, 'sim-dipole-moment', format(p * 1e12, 2) + ' pC·m');
        set(article, 'sim-dipole-potential', format(V, 2) + ' V');
        set(article, 'sim-dipole-field', format(E, 0) + ' V/m');
      } else if (type === 'circuit') {
        const U = read(article, 'sim-circuit-voltage');
        const R = read(article, 'sim-circuit-resistance');
        const I = U / R;
        const P = U * I;
        const x0 = w * 0.2;
        const y0 = h * 0.22;
        const ww = w * 0.6;
        const hh = h * 0.56;

        ctx.strokeStyle = ink;
        ctx.strokeRect(x0, y0, ww, hh);
        for (let i = 0; i < 16; i++) {
          const ph = (time * (0.08 + I * 0.03) + i / 16) % 1;
          const side = Math.floor(ph * 4);
          const u = ph * 4 - side;
          let xx = 0;
          let yy = 0;
          if (side === 0) {
            xx = x0 + ww * u;
            yy = y0;
          } else if (side === 1) {
            xx = x0 + ww;
            yy = y0 + hh * u;
          } else if (side === 2) {
            xx = x0 + ww - ww * u;
            yy = y0 + hh;
          } else {
            xx = x0;
            yy = y0 + hh - hh * u;
          }
          dot(ctx, xx, yy, 2.5, blue);
        }
        dot(ctx, x0, y0 + hh * 0.5, 12, coral);
        arrow(ctx, x0 + ww * 0.6, y0, x0 + ww * 0.75, y0, blue, 2);
        label(ctx, 'I', x0 + ww * 0.66, y0 - 10, blue);

        set(article, 'sim-circuit-current', format(I, 3) + ' A');
        set(article, 'sim-circuit-power', format(P, 2) + ' W');
        set(article, 'sim-circuit-charge', format(I, 3) + ' C/s');
      } else if (type === 'series') {
        const r1 = read(article, 'sim-series-r1');
        const r2 = read(article, 'sim-series-r2');
        const mode = read(article, 'sim-series-mode');
        const rs = r1 + r2;
        const rp = (r1 * r2) / (r1 + r2);
        const selected = mode ? rp : rs;
        const center = w * 0.5;
        const boxY = h * 0.5 - 14;
        const scale = 60 / (r1 + r2);
        const w1 = 22 + r1 * scale;
        const w2 = 22 + r2 * scale;

        ctx.strokeStyle = ink;
        if (mode) {
          line(ctx, w * 0.22, h * 0.3, w * 0.78, h * 0.3, ink, 2);
          line(ctx, w * 0.22, h * 0.7, w * 0.78, h * 0.7, ink, 2);
          line(ctx, w * 0.22, h * 0.3, w * 0.22, h * 0.7, ink, 2);
          line(ctx, w * 0.78, h * 0.3, w * 0.78, h * 0.7, ink, 2);
          ctx.strokeStyle = coral;
          ctx.strokeRect(center - w1 / 2, h * 0.3 - 9, w1, 18);
          ctx.strokeRect(center - w2 / 2, h * 0.7 - 9, w2, 18);
        } else {
          ctx.strokeRect(w * 0.2, h * 0.3, w * 0.6, h * 0.4);
          line(ctx, w * 0.2, h * 0.5, center - w1 / 2, h * 0.5, ink, 2);
          ctx.strokeStyle = coral;
          ctx.strokeRect(center - w1 / 2, boxY, w1, 28);
          ctx.strokeRect(center + w1 / 2, h * 0.5 - 9, w2, 18);
          line(ctx, center + w1 / 2 + w2, h * 0.5, w * 0.8, h * 0.5, ink, 2);
        }

        const flowSpeed = 0.08 + 1 / Math.max(selected, 0.1);
        for (let i = 0; i < 8; i++) {
          const p = (time * flowSpeed + i / 8) % 1;
          const x = w * 0.22 + w * 0.56 * p;
          const y = mode ? (i % 2 ? h * 0.7 : h * 0.3) : h * 0.5;
          dot(ctx, x, y, 3, blue);
        }
        label(ctx, 'R_z = ' + format(selected, 1) + ' Ω', w * 0.5, h * 0.9, coral, 'center');

        set(article, 'sim-series-rs', format(rs, 1) + ' Ω');
        set(article, 'sim-series-rp', format(rp, 1) + ' Ω');
        set(article, 'sim-series-selected', format(selected, 1) + ' Ω');
      } else if (type === 'rc') {
        const R = read(article, 'sim-rc-resistance');
        const C = read(article, 'sim-rc-capacitance') * 1e-6;
        const U = read(article, 'sim-rc-voltage');
        const tau = R * C;
        const period = 5 * tau;
        const maxVoltage = 12;

        ctx.strokeStyle = coral;
        ctx.beginPath();
        for (let i = 0; i <= 80; i++) {
          const tt = (i / 80) * period;
          const x = 25 + (i * (w - 50)) / 80;
          const y = h - 20 - ((U * (1 - Math.exp(-tt / tau))) / maxVoltage) * (h * 0.65);
          if (!i) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const pt = (time * 0.12 * period) % period;
        const x = 25 + (pt / period) * (w - 50);
        const y = h - 20 - ((U * (1 - Math.exp(-pt / tau))) / maxVoltage) * (h * 0.65);
        dot(ctx, x, y, 7, blue);
        arrow(ctx, x, y, x, y - 25, blue, 2);

        set(article, 'sim-rc-tau', format(tau * 1000, 2) + ' ms');
        set(article, 'sim-rc-one', format(U * (1 - Math.exp(-1)), 2) + ' V');
        set(article, 'sim-rc-five', format(U * (1 - Math.exp(-5)), 2) + ' V');
      } else if (type === 'bohr') {
        // Model Bohra: pojedynczy elektron przeskakujący n2 -> n1 z emisją fotonu hf = ΔE
        const rawN1 = read(article, 'sim-bohr-n1');
        const rawN2 = read(article, 'sim-bohr-n2');
        const low = Math.min(rawN1, rawN2);
        const high = Math.max(low + 1, rawN2);
        const dE = 13.6 * (1 / (low * low) - 1 / (high * high));
        const lam = 1239.84 / dE;
        const photonColor = wavelengthToColor(lam);
        const cx = w * 0.48;
        const cy = h * 0.52;
        const maxR = Math.min(w * 0.38, h * 0.42);
        const radiusFor = (n) => 14 + ((Math.pow(n, 1.35) - 1) / (Math.pow(5, 1.35) - 1)) * (maxR - 14);

        // Jądro atomowe (proton)
        pulse(ctx, cx, cy, 11, coral, time * 2.5);
        dot(ctx, cx, cy, 6.5, coral);
        label(ctx, 'p⁺', cx - 18, cy + 4, coral);

        // Powłoki elektronowe n = 1..5
        for (let n = 1; n <= 5; n++) {
          const r = radiusFor(n);
          const isLow = n === low;
          const isHigh = n === high;
          ctx.strokeStyle = isLow
              ? 'rgba(52,211,153,.75)'
              : isHigh
                  ? 'rgba(255,122,89,.75)'
                  : 'rgba(56,189,248,.22)';
          ctx.lineWidth = isLow || isHigh ? 1.6 : 1;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
          label(ctx, 'n=' + n, cx - r * 0.72 - 18, cy - r * 0.72, isLow ? green : isHigh ? coral : 'rgba(237,237,237,.45)');
        }

        // Cykl przeskoku kwantowego: orbita n2 -> przeskok + emisja fotonu -> orbita n1 -> wzbudzenie
        const cycle = 4.4;
        const ph = time % cycle;
        const jumpAngle = -Math.PI * 0.22;
        const rLow = radiusFor(low);
        const rHigh = radiusFor(high);
        let curR = rHigh;
        let angle = jumpAngle;

        if (ph < 1.8) {
          const omegaHigh = 3.4 / Math.pow(high, 1.4);
          curR = rHigh;
          angle = jumpAngle - (1.8 - ph) * omegaHigh;
        } else if (ph < 2.15) {
          const u = (ph - 1.8) / 0.35;
          curR = rHigh + (rLow - rHigh) * u;
          angle = jumpAngle;
        } else if (ph < 4.05) {
          const omegaLow = 3.4 / Math.pow(low, 1.4);
          curR = rLow;
          angle = jumpAngle + (ph - 2.15) * omegaLow;
        } else {
          const u = (ph - 4.05) / 0.35;
          curR = rLow + (rHigh - rLow) * u;
          angle = jumpAngle + 1.9 * (3.4 / Math.pow(low, 1.4)) * (1 - u);
        }

        // Strzałka przejścia energetycznego n2 -> n1
        ctx.save();
        ctx.setLineDash([3, 3]);
        arrow(
            ctx,
            cx + Math.cos(jumpAngle) * rHigh,
            cy + Math.sin(jumpAngle) * rHigh,
            cx + Math.cos(jumpAngle) * (rLow + 3),
            cy + Math.sin(jumpAngle) * (rLow + 3),
            photonColor,
            1.5
        );
        ctx.restore();

        // Wyemitowany foton (pakiet falowy biegnący na zewnątrz po przeskoku)
        if (ph >= 1.95 && ph < 4.05) {
          const emitU = (ph - 1.95) / 2.1;
          const startDist = rLow + 6;
          const endDist = startDist + emitU * (w * 0.46);
          const tailDist = Math.max(startDist, endDist - 36);
          const x1 = cx + Math.cos(jumpAngle) * tailDist;
          const y1 = cy + Math.sin(jumpAngle) * tailDist;
          const x2 = cx + Math.cos(jumpAngle) * endDist;
          const y2 = cy + Math.sin(jumpAngle) * endDist;
          wavePacket(ctx, x1, y1, x2, y2, photonColor, 4.5, 3);
          label(ctx, 'γ (hf)', x2 + 6, y2 - 4, photonColor);
        }

        // Pojedynczy elektron e⁻
        const ex = cx + Math.cos(angle) * curR;
        const ey = cy + Math.sin(angle) * curR;
        dot(ctx, ex, ey, 4.8, green);
        label(ctx, 'e⁻', ex + 7, ey - 5, green);

        set(article, 'sim-bohr-energy', format(Math.abs(dE), 3) + ' eV');
        set(article, 'sim-bohr-wavelength', format(lam, 1) + ' nm');
        set(article, 'sim-bohr-series', low === 1 ? 'Lyman (UV)' : low === 2 ? 'Balmer (widz.)' : 'Paschen (IR)');
      } else if (type === 'photoelectric') {
        // Zjawisko fotoelektryczne: padające fotony hf na katodę i wybijane fotoelektrony e⁻ (dla hf > W)
        const f = read(article, 'sim-photo-frequency');
        const W = read(article, 'sim-photo-work');
        const photon = 4.1357e-15 * f * 1e14;
        const K = Math.max(0, photon - W);
        const lamNm = 1239.84 / Math.max(photon, 0.1);
        const photonColor = wavelengthToColor(lamNm);

        const cathodeX = w * 0.34;
        const anodeX = w * 0.86;
        const plateTop = h * 0.16;
        const plateBot = h * 0.82;

        // Katoda (metal o pracy wyjścia W) i Anoda (kolektor)
        ctx.fillStyle = 'rgba(56,189,248,.18)';
        ctx.strokeStyle = blue;
        ctx.lineWidth = 2;
        ctx.fillRect(cathodeX - 10, plateTop, 10, plateBot - plateTop);
        ctx.strokeRect(cathodeX - 10, plateTop, 10, plateBot - plateTop);
        label(ctx, 'Katoda (W)', cathodeX - 5, plateBot + 15, blue, 'center');

        ctx.fillStyle = 'rgba(237,237,237,.16)';
        ctx.strokeStyle = 'rgba(237,237,237,.55)';
        ctx.fillRect(anodeX, plateTop + 8, 6, plateBot - plateTop - 16);
        ctx.strokeRect(anodeX, plateTop + 8, 6, plateBot - plateTop - 16);
        label(ctx, 'Anoda', anodeX + 3, plateBot + 15, ink, 'center');

        // Wiązka padających fotonów z lewej góry pod kątem na katodę
        const rows = 4;
        const electronSpeed = 0.28 + Math.min(0.85, Math.sqrt(K) * 0.34);
        for (let i = 0; i < rows; i++) {
          const hitY = plateTop + 24 + ((plateBot - plateTop - 48) * i) / (rows - 1);
          const ph = (time * 0.75 + i * 0.25) % 1;
          const distTotal = 95;
          const headDist = ph * distTotal;
          const tailDist = Math.max(0, headDist - 34);
          const cosA = Math.cos(0.45);
          const sinA = Math.sin(0.45);

          const x1 = cathodeX - 10 - (distTotal - tailDist) * cosA;
          const y1 = hitY - (distTotal - tailDist) * sinA;
          const x2 = cathodeX - 10 - (distTotal - headDist) * cosA;
          const y2 = hitY - (distTotal - headDist) * sinA;
          wavePacket(ctx, x1, y1, x2, y2, photonColor, 3.5, 2.5);

          if (K > 0) {
            const ePh = (time * electronSpeed + i * 0.25) % 1;
            const ex = cathodeX + 4 + ePh * (anodeX - cathodeX - 10);
            const ey = hitY + Math.sin(i * 1.7) * 5 * ePh;
            dot(ctx, ex, ey, 3.8, coral);
            const vVec = 12 + Math.min(26, Math.sqrt(K) * 11);
            arrow(ctx, ex, ey, Math.min(anodeX - 2, ex + vVec), ey, coral, 1.8);
          } else if (ph > 0.85) {
            pulse(ctx, cathodeX - 10, hitY, 7, photonColor, time * 8);
          }
        }

        if (K > 0) {
          label(ctx, 'hf > W → emisja e⁻ (Ek = ' + format(K, 2) + ' eV)', (cathodeX + anodeX) * 0.5, 18, green, 'center');
        } else {
          label(ctx, 'hf ≤ W → brak fotoemisji (f < f₀)', (cathodeX + anodeX) * 0.5, 18, coral, 'center');
        }

        set(article, 'sim-photo-photon', format(photon, 2) + ' eV');
        set(article, 'sim-photo-k', format(K, 2) + ' eV');
        set(article, 'sim-photo-threshold', format(W / 4.1357e-15 / 1e14, 2) + ' ×10¹⁴ Hz');
      } else if (type === 'rutherford') {
        // Rozpraszanie cząstek α na jądrze złota: dokładna hiperbola Coulomba
        const b = read(article, 'sim-rutherford-impact');
        const E = Math.max(0.5, read(article, 'sim-rutherford-energy'));
        const kCou = 6.0;
        const thetaRad = b <= 0.001 ? Math.PI : 2 * Math.atan(kCou / (E * b));
        const angle = (thetaRad * 180) / Math.PI;
        const cx = w * 0.54;
        const cy = h * 0.56;

        // Oś zderzenia czołowego i parametr zderzenia b
        ctx.save();
        ctx.setLineDash([4, 4]);
        line(ctx, 18, cy, w - 18, cy, 'rgba(237,237,237,.2)', 1);
        ctx.restore();

        const bPx = b * 16;
        const aHyp = (kCou * 16) / E;
        const cHyp = Math.hypot(aHyp, bPx);
        const psi = Math.atan2(aHyp, bPx);
        const bisAngle = Math.PI * 0.5 + psi;
        const cosB = Math.cos(bisAngle);
        const sinB = Math.sin(bisAngle);

        const pointAt = (tau) => {
          const u = cHyp * Math.cosh(tau) - aHyp;
          const v = -bPx * Math.sinh(tau);
          const X = u * cosB - v * sinB;
          const Y = u * sinB + v * cosB;
          return { x: cx + X, y: cy - Y };
        };

        // Rysowanie hiperbolicznego toru cząstki α
        const tauMax = 2.6;
        const steps = 90;
        ctx.strokeStyle = 'rgba(255,122,89,.65)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        let started = false;
        for (let i = 0; i <= steps; i++) {
          const tau = -tauMax + (2 * tauMax * i) / steps;
          const pt = pointAt(tau);
          if (pt.x >= 10 && pt.x <= w - 10 && pt.y >= 10 && pt.y <= h - 10) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          }
        }
        ctx.stroke();

        // Jądro atomowe (+Ze)
        pulse(ctx, cx, cy, 18, coral, time * 2.2);
        dot(ctx, cx, cy, 9, coral);
        label(ctx, '+Ze', cx + 12, cy + 14, coral);

        if (bPx > 4) {
          line(ctx, 26, cy, 26, cy - bPx, blue, 1.5);
          label(ctx, 'b', 16, cy - bPx * 0.5 + 4, blue);
        }

        // Ruch cząstki α wzdłuż hiperboli z wektorem prędkości stycznym do toru
        const ph = (time * 0.34) % 1;
        const curTau = -2.1 + 4.2 * ph;
        const cur = pointAt(curTau);
        const ahead = pointAt(curTau + 0.04);
        const vAng = Math.atan2(ahead.y - cur.y, ahead.x - cur.x);

        dot(ctx, cur.x, cur.y, 5, green);
        arrow(ctx, cur.x, cur.y, cur.x + Math.cos(vAng) * 28, cur.y + Math.sin(vAng) * 28, green, 2);
        label(ctx, 'α', cur.x - 10, cur.y - 8, green);
        label(ctx, 'θ = ' + format(angle, 1) + '°', w - 18, 22, ink, 'right');

        set(article, 'sim-rutherford-angle', format(angle, 1) + '°');
        set(article, 'sim-rutherford-hit', angle > 90 ? 'rozpraszanie wsteczne' : angle > 25 ? 'silne odchylenie' : 'małe odchylenie');
        set(article, 'sim-rutherford-model', 'hiperbola Coulomba');
      } else if (type === 'decay') {
        const half = read(article, 'sim-decay-half');
        const t = read(article, 'sim-decay-time');
        const n0 = read(article, 'sim-decay-n0');
        const ratio = Math.pow(0.5, t / half);
        const n = n0 * ratio;
        const rate = ((n0 * Math.LN2) / half) * ratio;
        const plotW = w - 45;
        const plotH = h * 0.72;
        const markerX = 25 + (Math.min(100, t) / 100) * plotW;
        const markerY = h - 20 - ratio * plotH;

        // Krzywa wykładnicza N(t)
        ctx.strokeStyle = coral;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        for (let i = 0; i <= 70; i++) {
          const tt = (i / 70) * 100;
          const x = 25 + (i * plotW) / 70;
          const y = h - 20 - Math.pow(0.5, tt / half) * plotH;
          if (!i) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        ctx.setLineDash([4, 4]);
        line(ctx, markerX, h - 20, markerX, markerY, 'rgba(237,237,237,.45)', 1);
        line(ctx, 25, markerY, markerX, markerY, 'rgba(237,237,237,.25)', 1);
        ctx.setLineDash([]);
        dot(ctx, markerX, markerY, 5.5, blue);
        label(ctx, 't=' + format(t, 0) + ' s', Math.min(w - 32, Math.max(42, markerX)), markerY - 10, blue, 'center');

        // Siatka 50 jąder w prawym górnym rogu (aktywne = koralowe, rozpadłe = przygaszone)
        const cols = 10;
        const rows = 5;
        const totalCells = cols * rows;
        const activeTarget = Math.round(totalCells * ratio);
        const gx0 = w - 142;
        const gy0 = 20;
        for (let idx = 0; idx < totalCells; idx++) {
          const r = Math.floor(idx / cols);
          const c = idx % cols;
          const rank = (idx * 19 + 7) % totalCells;
          const alive = rank < activeTarget;
          dot(ctx, gx0 + c * 12, gy0 + r * 11, 3.3, alive ? coral : 'rgba(56,189,248,.22)');
        }
        label(ctx, 'N(t)/N₀ = ' + format(ratio * 100, 0) + '%', gx0 + 54, gy0 + rows * 11 + 10, ink, 'center');

        set(article, 'sim-decay-n', format(n, 0));
        set(article, 'sim-decay-rate', format(rate, 1) + ' jądra/s');
        set(article, 'sim-decay-decayed', format(n0 - n, 0));
      } else if (type === 'binding') {
        const A = read(article, 'sim-binding-a');
        const Z = Math.min(read(article, 'sim-binding-z'), A);
        const N = A - Z;
        const av = 15.8;
        const as = 18.3;
        const ac = 0.714;
        const aa = 23.2;
        const pair =
            Z % 2 === 0 && N % 2 === 0
                ? 34 / Math.pow(A, 0.75)
                : Z % 2 === 1 && N % 2 === 1
                    ? -34 / Math.pow(A, 0.75)
                    : 0;
        const BE =
            av * A -
            as * Math.pow(A, 2 / 3) -
            (ac * Z * (Z - 1)) / Math.pow(A, 1 / 3) -
            (aa * Math.pow(A - 2 * Z, 2)) / A +
            pair;
        const per = BE / A;

        // Pełne skalowanie osi pionowej B/A dla zakresu 0..10 MeV
        const plotH = h - 46;
        const yScale = plotH / 10;
        const feY = h - 22 - 8.79 * yScale;
        ctx.save();
        ctx.setLineDash([4, 4]);
        line(ctx, 25, feY, w - 25, feY, 'rgba(52,211,153,.28)', 1);
        ctx.restore();
        label(ctx, 'maks. stabilność (⁵⁶Fe ≈ 8,8 MeV)', 28, feY - 5, green);

        ctx.strokeStyle = blue;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 2; i <= 240; i += 4) {
          const zz = Math.round(i * 0.46);
          const b =
              15.8 * i -
              18.3 * Math.pow(i, 2 / 3) -
              (0.714 * zz * (zz - 1)) / Math.pow(i, 1 / 3) -
              (23.2 * Math.pow(i - 2 * zz, 2)) / i;
          const x = 25 + (i / 240) * (w - 50);
          const y = h - 22 - Math.max(0, b / i) * yScale;
          if (i === 2) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        const bx = 25 + (A / 240) * (w - 50);
        const by = h - 22 - Math.max(0, per) * yScale;
        pulse(ctx, bx, by, 11, coral, time * 2.5);
        dot(ctx, bx, by, 5.5, coral);
        label(ctx, 'A=' + A + ', Z=' + Z, Math.min(w - 42, Math.max(45, bx)), Math.max(16, by - 12), coral, 'center');

        // Wizualizacja jądra (protony Z + neutrony N) w prawym dolnym rogu
        const nucX = w - 62;
        const nucY = h - 54;
        const shown = Math.min(28, A);
        const zShown = Math.round((Z / A) * shown);
        for (let i = 0; i < shown; i++) {
          const ang = i * 2.39996 + time * 0.25;
          const r = 3.2 * Math.sqrt(i);
          const isProton = (i * 7) % shown < zShown;
          dot(ctx, nucX + Math.cos(ang) * r, nucY + Math.sin(ang) * r, 3.1, isProton ? coral : blue);
        }
        label(ctx, 'p⁺:' + Z + ' n⁰:' + N, nucX, h - 10, ink, 'center');

        set(article, 'sim-binding-energy', format(BE, 1) + ' MeV');
        set(article, 'sim-binding-per', format(per, 2) + ' MeV/nukleon');
        set(article, 'sim-binding-defect', 'wzór Weizsäckera');
      } else if (type === 'detector') {
        // Licznik Geigera-Müllera: próbka promieniotwórcza -> kwanty/cząstki -> detektor
        const half = read(article, 'sim-detector-half');
        const n0 = read(article, 'sim-detector-sample');
        const lam = Math.LN2 / half;
        const tCycle = time % (5 * half);
        const count = n0 * lam * Math.exp(-lam * tCycle);

        const srcX = w * 0.2;
        const srcY = h * 0.52;
        const tubeX = w * 0.58;
        const tubeY = h * 0.34;
        const tubeW = w * 0.28;
        const tubeH = h * 0.36;

        // Próbka promieniotwórcza po lewej
        pulse(ctx, srcX, srcY, 24, coral, time * 3);
        dot(ctx, srcX, srcY, 13, 'rgba(255,122,89,.25)');
        dot(ctx, srcX, srcY, 7, coral);
        label(ctx, 'Próbka', srcX, srcY + 32, coral, 'center');

        // Rura Geigera-Müllera po prawej
        ctx.fillStyle = 'rgba(56,189,248,.12)';
        ctx.strokeStyle = blue;
        ctx.lineWidth = 2;
        ctx.fillRect(tubeX, tubeY, tubeW, tubeH);
        ctx.strokeRect(tubeX, tubeY, tubeW, tubeH);
        line(ctx, tubeX, tubeY + 4, tubeX, tubeY + tubeH - 4, green, 3);
        line(ctx, tubeX + 8, tubeY + tubeH * 0.5, tubeX + tubeW - 6, tubeY + tubeH * 0.5, coral, 1.5);
        label(ctx, 'Licznik G-M', tubeX + tubeW * 0.5, tubeY + tubeH + 16, blue, 'center');

        // Cząstki promieniowania lecące z próbki do okienka detektora
        const particleCount = Math.min(14, Math.max(2, Math.round(2 + Math.log10(Math.max(count, 1)) * 3)));
        const speed = 0.45 + Math.min(1.4, lam * 2.5);
        let hitFlash = false;
        for (let i = 0; i < particleCount; i++) {
          const ph = (time * (speed + (i % 3) * 0.08) + i / particleCount) % 1;
          const spread = ((i % 5) - 2) * 11;
          const x = srcX + 12 + ph * (tubeX - srcX - 10);
          const y = srcY + ph * (tubeY + tubeH * 0.5 + spread - srcY);
          dot(ctx, x, y, 2.5, green);
          if (ph > 0.9) hitFlash = true;
        }

        if (hitFlash) {
          ctx.fillStyle = 'rgba(52,211,153,.22)';
          ctx.fillRect(tubeX + 2, tubeY + 2, tubeW - 4, tubeH - 4);
        }

        set(article, 'sim-detector-count', format(count, 1));
        set(article, 'sim-detector-window', '1 s');
        set(article, 'sim-detector-lambda', format(lam, 4) + ' s⁻¹');
      } else if (type === 'oscillator') {
        const m = read(article, 'sim-spring-mass');
        const k = read(article, 'sim-spring-constant');
        const A = read(article, 'sim-spring-amplitude');
        const w0 = Math.sqrt(k / m);
        const T = (2 * Math.PI) / w0;
        const E = 0.5 * k * A * A;
        const x = A * Math.cos(w0 * time);
        const px = w * 0.5 + (x * w * 0.25) / 0.5;
        const cy = h * 0.5;

        line(ctx, 30, cy, w * 0.75, cy, 'rgba(237,237,237,.25)', 1);
        for (let i = 0; i < 8; i++) line(ctx, 30 + i * 12, cy - 8, 42 + i * 12, cy + 8, ink, 2);
        dot(ctx, px, cy, 12, coral);
        arrow(ctx, px, cy, px - ((x * w * 0.25) / 0.5) * 0.8, cy, blue, 3);
        arrow(ctx, px, cy, px - ((x * w * 0.25) / 0.5) * 0.5, cy - 38, coral, 2);
        label(ctx, 'F=-kx', px, cy + 28, blue, 'center');
        label(ctx, 'v', px + ((x * w * 0.25) / 0.5) * 0.5, cy - 45, coral);

        set(article, 'sim-oscillator-period', format(T, 2) + ' s');
        set(article, 'sim-oscillator-frequency', format(1 / T, 2) + ' Hz');
        set(article, 'sim-oscillator-energy', format(E, 3) + ' J');
      } else if (type === 'wave') {
        const f = read(article, 'sim-wave-frequency');
        const d = read(article, 'sim-wave-spacing');
        const v = 1.5;
        const lam = v / f;
        const c1 = w * 0.5 - d * 60;
        const c2 = w * 0.5 + d * 60;

        for (let r = 10; r < Math.min(w, h) * 0.7; r += 18) {
          const rr = (r + time * v * 20) % (Math.min(w, h) * 0.7);
          ctx.strokeStyle = 'rgba(56,189,248,.35)';
          ctx.beginPath();
          ctx.arc(c1, h * 0.5, rr, 0, Math.PI * 2);
          ctx.stroke();
          ctx.beginPath();
          ctx.arc(c2, h * 0.5, rr, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.strokeStyle = coral;
        ctx.beginPath();
        for (let i = 0; i <= w; i += 3) {
          const y = h * 0.5 + Math.sin((i / w) * Math.PI * 8 - time * f * 3) * 12;
          if (i === 0) ctx.moveTo(i, y);
          else ctx.lineTo(i, y);
        }
        ctx.stroke();

        set(article, 'sim-wave-wavelength', format(lam, 2) + ' m');
        set(article, 'sim-wave-frequency-readout', format(f, 1) + ' Hz');
        set(article, 'sim-wave-speed', format(v, 1) + ' m/s');
      } else if (type === 'standing') {
        const L = read(article, 'sim-standing-length');
        const v = read(article, 'sim-standing-speed');
        const n = read(article, 'sim-standing-mode');
        const fn = (n * v) / (2 * L);
        const lam = (2 * L) / n;
        const phase = time * 2 * Math.PI * Math.min(3, fn / 120);

        ctx.strokeStyle = coral;
        ctx.beginPath();
        for (let i = 0; i <= 100; i++) {
          const x = 20 + (i * (w - 40)) / 100;
          const y = h * 0.5 - Math.sin((n * Math.PI * i) / 100) * Math.cos(phase) * h * 0.28;
          if (!i) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();

        for (let i = 0; i <= n; i++) {
          const x = 20 + (i * (w - 40)) / n;
          dot(ctx, x, h * 0.5, 4, blue);
          label(ctx, 'węzeł', x, h * 0.5 + 18, blue, 'center');
        }
        for (let i = 0; i < n; i++) {
          const x = 20 + ((i + 0.5) * (w - 40)) / n;
          const y = h * 0.5 - Math.sin((n * Math.PI * (i + 0.5)) / 100) * Math.cos(phase) * h * 0.28;
          pulse(ctx, x, y, 8, coral, phase);
        }

        set(article, 'sim-standing-frequency', format(fn, 1) + ' Hz');
        set(article, 'sim-standing-nodes', format(n + 1, 0));
        set(article, 'sim-standing-wavelength', format(lam, 2) + ' m');
      }
    }

    const tabs = Array.from(root.querySelectorAll('[data-category]'));
    const activate = (tab, focus = false) => {
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.tabIndex = active ? 0 : -1;
        const panel = root.querySelector('#' + t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !active;
      });
      refreshVisibility();
      drawVisible();
      schedule();
      if (focus) tab.focus();
    };

    const precisionIds = [
      'sim-incline-friction',
      'sim-spring-amplitude',
      'sim-coulomb-q1',
      'sim-coulomb-q2',
      'sim-kepler-eccentricity'
    ];

    const suffixes = {
      'sim-launch-angle': '°',
      'sim-launch-speed': ' m/s',
      'sim-launch-gravity': ' m/s²',
      'sim-incline-angle': '°',
      'sim-incline-mass': ' kg',
      'sim-spring-mass': ' kg',
      'sim-spring-constant': ' N/m',
      'sim-spring-amplitude': ' m',
      'sim-wave-frequency': ' Hz',
      'sim-wave-spacing': ' m',
      'sim-gas-temperature': ' K',
      'sim-gas-volume': ' L',
      'sim-heat-hot-temperature': ' °C',
      'sim-heat-cold-temperature': ' °C',
      'sim-heat-hot-mass': ' kg',
      'sim-circuit-voltage': ' V',
      'sim-circuit-resistance': ' Ω',
      'sim-magnetic-field': ' mT',
      'sim-magnetic-speed': ' km/s'
    };

    canvases.forEach((canvas) => {
      const article = canvas.closest('.simulation-card');
      const type = canvas.dataset.simulation;
      const instance = {
        canvas,
        article,
        type,
        visible: false,
        draw(time) {
          const s = surface(canvas);
          if (s) drawAnimated(s.ctx, s.w, s.h, time, article, type);
        }
      };
      instances.push(instance);

      if (article) {
        attachMaturaBridge(article, type);
        article.querySelectorAll('input[type="range"]').forEach((input) => {
          const output = article.querySelector('#' + input.id + '-value');
          const update = () => {
            const v = Number(input.value);
            const digits = precisionIds.includes(input.id) ? 2 : 1;
            const unit = suffixes[input.id] || '';
            const text = format(v, digits) + unit;
            if (output) output.textContent = text;
            input.setAttribute('aria-valuetext', text);
          };
          update();
          add(input, 'input', () => {
            update();
            instance.draw(simulationTime);
          });
        });
      }

      if ('ResizeObserver' in window && canvas.parentElement) {
        const ro = new ResizeObserver(() => {
          if (instance.visible) instance.draw(simulationTime);
        });
        ro.observe(canvas.parentElement);
        cleanups.push(() => ro.disconnect());
      }
    });

    tabs.forEach((tab, i) => {
      add(tab, 'click', () => activate(tab));
      add(tab, 'keydown', (e) => {
        if (['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) {
          e.preventDefault();
          const next =
              e.key === 'Home'
                  ? 0
                  : e.key === 'End'
                      ? tabs.length - 1
                      : e.key === 'ArrowRight'
                          ? (i + 1) % tabs.length
                          : (i - 1 + tabs.length) % tabs.length;
          activate(tabs[next], true);
        }
      });
    });

    function isActive() {
      return !reducedMotion.matches && document.visibilityState !== 'hidden' && instances.some((i) => i.visible);
    }

    function refreshVisibility() {
      instances.forEach((i) => {
        const rect = i.canvas.getBoundingClientRect();
        i.visible =
            !i.canvas.closest('[hidden]') &&
            rect.width > 0 &&
            rect.height > 0 &&
            rect.bottom >= -100 &&
            rect.top <= window.innerHeight + 100 &&
            rect.right >= -100 &&
            rect.left <= window.innerWidth + 100;
      });
    }

    function drawVisible() {
      instances.forEach((i) => {
        if (i.visible && !i.canvas.closest('[hidden]')) i.draw(simulationTime);
      });
    }

    function schedule() {
      if (isActive() && frameId === null) {
        frameId = requestAnimationFrame(animate);
      }
      if (!isActive() && frameId !== null) {
        cancelAnimationFrame(frameId);
        frameId = null;
        lastFrameTime = null;
      }
    }

    function animate(now) {
      frameId = null;
      if (!isActive()) {
        lastFrameTime = null;
        return;
      }
      if (lastFrameTime !== null) {
        simulationTime += Math.min(0.05, Math.max(0, (now - lastFrameTime) / 1000));
      }
      lastFrameTime = now;
      drawVisible();
      frameId = requestAnimationFrame(animate);
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((e) => {
              const ins = instances.find((i) => i.canvas === e.target);
              if (ins) {
                const rect = ins.canvas.getBoundingClientRect();
                ins.visible = e.isIntersecting && !ins.canvas.closest('[hidden]') && rect.width > 0 && rect.height > 0;
              }
            });
            if (reducedMotion.matches) drawVisible();
            schedule();
          },
          { rootMargin: '100px' }
      );
      instances.forEach((i) => io.observe(i.canvas));
      cleanups.push(() => io.disconnect());
    } else {
      add(window, 'scroll', refreshVisibility, { passive: true });
    }

    add(document, 'visibilitychange', () => {
      refreshVisibility();
      drawVisible();
      schedule();
    });
    add(reducedMotion, 'change', () => {
      refreshVisibility();
      drawVisible();
      schedule();
    });
    add(window, 'resize', () => {
      refreshVisibility();
      drawVisible();
      schedule();
    });
    add(window, 'website-languagechange', drawVisible);

    refreshVisibility();
    drawVisible();
    schedule();

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      cleanups.forEach((fn) => fn());
    };
  }
};

window.PhysicsAnimations = PhysicsAnimations;