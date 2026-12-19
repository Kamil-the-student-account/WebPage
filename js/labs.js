'use strict';

const Labs = {
    bgIntensityMultiplier: 1.45,

    initGlobalScienceCanvas() {
        const canvas = document.getElementById('global-science-canvas');
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const formulaLayer = document.getElementById('global-science-formulas');
        if (!formulaLayer) return;

        let width = 0;
        let height = 0;
        let time = 0;
        const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
        const mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };

        const analysisFormulas = [
            { tex: '\\oint_{\\partial \\Sigma} \\mathbf{F} \\cdot d\\mathbf{r} = \\iint_{\\Sigma} (\\nabla \\times \\mathbf{F}) \\cdot d\\mathbf{S}', rx: 0.05, ry: 0.12, phase: 0.0, coral: true },
            { tex: '\\iiint_V (\\nabla \\cdot \\mathbf{F})\\,dV = \\oiint_{\\partial V} \\mathbf{F} \\cdot d\\mathbf{S}', rx: 0.65, ry: 0.10, phase: 1.1, coral: false },
            { tex: '\\hat{f}(\\xi) = \\int_{-\\infty}^{\\infty} f(x)e^{-2\\pi i x\\xi}\\,dx', rx: 0.58, ry: 0.34, phase: 2.2, coral: true },
            { tex: 'f(z_0) = \\frac{1}{2\\pi i} \\oint_{\\gamma} \\frac{f(z)}{z-z_0}\\,dz', rx: 0.04, ry: 0.42, phase: 3.1, coral: false },
            { tex: '\\int_{-\\infty}^{\\infty} e^{-x^2}\\,dx = \\sqrt{\\pi}', rx: 0.74, ry: 0.62, phase: 4.0, coral: true },
            { tex: '\\forall \\varepsilon > 0\\;\\exists \\delta > 0:\\;0 < |x-x_0| < \\delta \\Rightarrow |f(x)-L| < \\varepsilon', rx: 0.08, ry: 0.72, phase: 4.8, coral: false },
            { tex: 'i\\hbar\\frac{\\partial\\psi}{\\partial t} = \\left[-\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\mathbf{r},t)\\right]\\psi', rx: 0.35, ry: 0.22, phase: 1.7, coral: false },
            { tex: '\\nabla^2 u = \\frac{1}{c^2}\\frac{\\partial^2 u}{\\partial t^2}', rx: 0.38, ry: 0.56, phase: 2.9, coral: true },
            { tex: '\\frac{d}{dt}\\left(\\frac{\\partial L}{\\partial\\dot{q}_k}\\right) - \\frac{\\partial L}{\\partial q_k} = 0', rx: 0.62, ry: 0.86, phase: 5.4, coral: false },
            { tex: 'e^{i\\pi} + 1 = 0,\\quad \\zeta(s) = \\sum_{n=1}^{\\infty} \\frac{1}{n^s}', rx: 0.06, ry: 0.90, phase: 0.8, coral: true },
            { tex: '\\nabla \\times \\mathbf{E} = -\\frac{\\partial\\mathbf{B}}{\\partial t},\\quad \\nabla \\times \\mathbf{B} = \\mu_0\\mathbf{J} + \\mu_0\\varepsilon_0\\frac{\\partial\\mathbf{E}}{\\partial t}', rx: 0.34, ry: 0.82, phase: 3.6, coral: false },
            { tex: 'f(x) = \\sum_{n=0}^{\\infty} \\frac{f^{(n)}(a)}{n!}(x-a)^n', rx: 0.36, ry: 0.41, phase: 2.4, coral: false },
            { tex: '\\ddot{x} + 2\\beta\\dot{x} + \\omega_0^2x = 0', rx: 0.14, ry: 0.30, offsetX: -44, offsetY: -26, phase: 1.8, coral: false },
            { tex: '\\frac{dA}{dt} = \\frac{L}{2m} = \\mathrm{const}', rx: 0.82, ry: 0.76, offsetX: -52, offsetY: 58, phase: 3.2, coral: false },
            { tex: 'L = T - V', rx: 0.50, ry: 0.74, offsetX: -22, offsetY: -12, phase: 0.9, coral: false }
        ];

        const formulaElements = analysisFormulas.map((item) => {
            const element = document.createElement('span');
            element.className = 'background-formula';
            element.style.color = item.coral ? '#ff7a59' : '#ededed';
            formulaLayer.appendChild(element);
            return element;
        });

        function renderBackgroundFormulas(retriesLeft = 50) {
            if (typeof window.katex === 'undefined' || typeof window.katex.render !== 'function') {
                if (retriesLeft > 0) {
                    setTimeout(() => renderBackgroundFormulas(retriesLeft - 1), 100);
                } else {
                    console.error('KaTeX did not load; background formulas could not be formatted.');
                }
                return;
            }

            analysisFormulas.forEach((item, index) => {
                window.katex.render(item.tex, formulaElements[index], { throwOnError: false });
            });
        }

        renderBackgroundFormulas();

        function resize() {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width * dpr;
            canvas.height = height * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }

        window.addEventListener('resize', resize);
        window.addEventListener('mousemove', (e) => {
            mouse.targetX = (e.clientX / Math.max(width, 1) - 0.5) * 34;
            mouse.targetY = (e.clientY / Math.max(height, 1) - 0.5) * 34;
        });

        function a(baseAlpha) {
            return Math.min(0.85, baseAlpha * Labs.bgIntensityMultiplier);
        }

        function drawDipole(cx, cy, scale, t) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            const sep = 46;
            for (let k = -3; k <= 3; k++) {
                if (k === 0) continue;
                const bend = k * 30;
                ctx.beginPath();
                ctx.moveTo(-sep, 0);
                ctx.bezierCurveTo(-sep * 0.4, bend * 1.5, sep * 0.4, bend * 1.5, sep, 0);
                ctx.strokeStyle = Math.abs(k) === 2
                    ? `rgba(255, 122, 89, ${a(0.22)})`
                    : `rgba(237, 237, 237, ${a(0.12)})`;
                ctx.lineWidth = 1.2;
                ctx.setLineDash([6, 5]);
                ctx.lineDashOffset = -t * 18;
                ctx.stroke();
            }
            ctx.setLineDash([]);

            [18, 32].forEach((r) => {
                ctx.beginPath();
                ctx.arc(-sep, 0, r, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.10)})`;
                ctx.stroke();

                ctx.beginPath();
                ctx.arc(sep, 0, r, 0, Math.PI * 2);
                ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.08)})`;
                ctx.stroke();
            });

            ctx.beginPath();
            ctx.arc(-sep, 0, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.32)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(sep, 0, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.24)})`;
            ctx.fill();

            ctx.font = '10px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.42)})`;
            ctx.fillText('+q', -sep - 6, -12);
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.32)})`;
            ctx.fillText('-q', sep - 6, -12);
            ctx.restore();
        }

        function drawOscillator(cx, cy, scale, t) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            const disp = Math.sin(t * 1.9) * 28;
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.18)})`;
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(-68, -22);
            ctx.lineTo(-68, 22);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(-68, 0);
            const coils = 10;
            const endX = 12 + disp;
            for (let i = 1; i <= coils; i++) {
                const px = -68 + ((endX + 68) * i) / (coils + 1);
                const py = i % 2 === 0 ? -9 : 9;
                ctx.lineTo(px, py);
            }
            ctx.lineTo(endX, 0);
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.16)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();

            ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.35)})`;
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.11)})`;
            ctx.fillRect(endX, -13, 26, 26);
            ctx.strokeRect(endX, -13, 26, 26);

            ctx.beginPath();
            ctx.ellipse(0, 58, 38, 21, 0, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.12)})`;
            ctx.stroke();

            const phaseX = Math.sin(t * 1.9) * 38;
            const phaseY = -Math.cos(t * 1.9) * 21;
            ctx.beginPath();
            ctx.arc(phaseX, 58 + phaseY, 3.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.45)})`;
            ctx.fill();

            ctx.restore();
        }

        function drawKeplerOrbit(cx, cy, scale, t) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            const rx = 72;
            const ry = 44;
            const c = Math.sqrt(rx * rx - ry * ry);

            ctx.beginPath();
            ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.13)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();

            const theta1 = t * 0.85;
            const theta2 = theta1 + 0.58;
            ctx.beginPath();
            ctx.moveTo(-c, 0);
            for (let th = theta1; th <= theta2; th += 0.05) {
                ctx.lineTo(rx * Math.cos(th), ry * Math.sin(th));
            }
            ctx.closePath();
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.12)})`;
            ctx.fill();
            ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.26)})`;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(-c, 0, 5.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.42)})`;
            ctx.fill();

            const px = rx * Math.cos(theta2);
            const py = ry * Math.sin(theta2);
            ctx.beginPath();
            ctx.arc(px, py, 3.6, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.42)})`;
            ctx.fill();

            ctx.restore();
        }

        function drawInclinedPlane(cx, cy, scale) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            ctx.beginPath();
            ctx.moveTo(-64, 36);
            ctx.lineTo(64, 36);
            ctx.lineTo(64, -28);
            ctx.closePath();
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.15)})`;
            ctx.lineWidth = 1.15;
            ctx.stroke();

            ctx.save();
            ctx.translate(5, 2.5);
            const slopeAngle = -Math.atan2(64, 128);
            ctx.rotate(slopeAngle);
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.22)})`;
            ctx.strokeRect(-13, -17, 26, 17);

            ctx.beginPath();
            ctx.moveTo(0, -8);
            ctx.lineTo(0, -42);
            ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.35)})`;
            ctx.stroke();
            ctx.restore();

            ctx.beginPath();
            ctx.moveTo(5, -5);
            ctx.lineTo(5, 34);
            ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.32)})`;
            ctx.stroke();

            ctx.font = '9px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.26)})`;
            ctx.fillText('α', -36, 30);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.36)})`;
            ctx.fillText('mg', 10, 28);
            ctx.restore();
        }

        function draw3DLissajousKnot(cx, cy, scale, t) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            const R = 42;
            ctx.beginPath();
            for (let s = 0; s <= Math.PI * 2 + 0.05; s += 0.05) {
                const x = R * (Math.sin(s + t * 0.4) + 0.45 * Math.sin(3 * s - t * 0.6));
                const y = R * 0.72 * (Math.cos(s - t * 0.3) + 0.45 * Math.cos(2 * s + t * 0.5));
                if (s === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.strokeStyle = `rgba(255, 122, 89, ${a(0.18)})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            const sp = (t * 0.9) % (Math.PI * 2);
            const px = R * (Math.sin(sp + t * 0.4) + 0.45 * Math.sin(3 * sp - t * 0.6));
            const py = R * 0.72 * (Math.cos(sp - t * 0.3) + 0.45 * Math.cos(2 * sp + t * 0.5));
            ctx.beginPath();
            ctx.arc(px, py, 3.2, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.45)})`;
            ctx.fill();

            ctx.font = '9px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.22)})`;
            ctx.fillText('γ(t) ⊂ ℝ³ • κ(s), τ(s)', -46, 62);
            ctx.restore();
        }

        function drawDoublePendulum(cx, cy, scale, t) {
            ctx.save();
            ctx.translate(cx, cy);
            ctx.scale(scale, scale);

            const L1 = 36;
            const L2 = 34;
            const th1 = 0.65 * Math.sin(t * 1.4);
            const th2 = 0.95 * Math.sin(t * 2.1 + 0.7);

            const x1 = L1 * Math.sin(th1);
            const y1 = L1 * Math.cos(th1);
            const x2 = x1 + L2 * Math.sin(th2);
            const y2 = y1 + L2 * Math.cos(th2);

            ctx.beginPath();
            ctx.arc(0, 0, 3, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.26)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.strokeStyle = `rgba(237, 237, 237, ${a(0.18)})`;
            ctx.lineWidth = 1.2;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(x1, y1, 4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(237, 237, 237, ${a(0.32)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(x2, y2, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 122, 89, ${a(0.42)})`;
            ctx.fill();

            ctx.restore();
        }

        function renderLoop() {
            time += 0.013;
            mouse.x += (mouse.targetX - mouse.x) * 0.05;
            mouse.y += (mouse.targetY - mouse.y) * 0.05;

            ctx.clearRect(0, 0, width, height);

            const isMobile = width < 768;
            const diagScale = isMobile ? 0.82 : 1.08;

            drawDipole(width * 0.86 - mouse.x * 0.65, height * 0.22 - mouse.y * 0.65, diagScale, time);
            drawOscillator(width * 0.14 - mouse.x * 0.55, height * 0.30 - mouse.y * 0.55, diagScale, time);
            drawKeplerOrbit(width * 0.82 - mouse.x * 0.72, height * 0.76 - mouse.y * 0.72, diagScale, time);
            drawInclinedPlane(width * 0.16 - mouse.x * 0.45, height * 0.76 - mouse.y * 0.45, diagScale);
            draw3DLissajousKnot(width * 0.50 - mouse.x * 0.38, height * 0.18 - mouse.y * 0.38, diagScale * 0.92, time);
            drawDoublePendulum(width * 0.50 - mouse.x * 0.5, height * 0.74 - mouse.y * 0.5, diagScale, time);

            analysisFormulas.forEach((item, idx) => {
                const element = formulaElements[idx];
                const formulaWidth = element.offsetWidth;
                if (!formulaWidth) return;

                const driftX = Math.sin(time * 0.35 + item.phase) * 15 - mouse.x * (0.28 + (idx % 3) * 0.12);
                const driftY = Math.cos(time * 0.28 + item.phase) * 11 - mouse.y * (0.28 + (idx % 3) * 0.12);
                const cycle = (Math.sin(time * 0.44 + item.phase) + 1) * 0.5;
                const scale = Math.min(1, Math.max(0, width - 24) / formulaWidth);
                const scaledWidth = formulaWidth * scale;
                const desiredX = width * item.rx + (item.offsetX || 0) + driftX;
                const x = Math.max(12, Math.min(width - scaledWidth - 12, desiredX));
                const y = Math.max(16, Math.min(height - 16, height * item.ry + (item.offsetY || 0) + driftY));

                element.style.left = `${x}px`;
                element.style.top = `${y}px`;
                element.style.opacity = String(a(item.coral ? 0.15 + cycle * 0.10 : 0.11 + cycle * 0.08));
                element.style.transform = `translateY(-50%) scale(${scale})`;
            });

            if (!motionPreference.matches) requestAnimationFrame(renderLoop);
        }

        motionPreference.addEventListener('change', (event) => {
            if (!event.matches) requestAnimationFrame(renderLoop);
        });

        resize();
        renderLoop();
    },

    initIntegralCanvas() {
        const canvas = document.getElementById('integral-canvas');
        if (!canvas) return null;
        const ctx = canvas.getContext('2d');

        let currentFn = 'quad';
        let boundA = -1.0;
        let boundB = 2.0;
        let partitionsN = 14;

        const functions = {
            quad: (x) => 0.5 * x * x + 0.5,
            sin: (x) => Math.sin(x) + 1.5,
            gauss: (x) => 2.5 * Math.exp(-(x * x) / 2)
        };

        function evaluateIntegral(fn, a, b) {
            const steps = 400;
            const h = (b - a) / steps;
            let sum = 0.5 * (fn(a) + fn(b));
            for (let i = 1; i < steps; i++) {
                sum += fn(a + i * h);
            }
            return sum * h;
        }

        function evaluateMidpointRiemann(fn, a, b, n) {
            const dx = (b - a) / n;
            let sum = 0;
            for (let i = 0; i < n; i++) {
                const mid = a + (i + 0.5) * dx;
                sum += fn(mid) * dx;
            }
            return sum;
        }

        function draw() {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = rect.width;
            const h = rect.height;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            ctx.clearRect(0, 0, w, h);

            const xMin = -4;
            const xMax = 4;
            const yMin = -0.8;
            const yMax = 4.2;

            const toPxX = (x) => ((x - xMin) / (xMax - xMin)) * w;
            const toPxY = (y) => h - ((y - yMin) / (yMax - yMin)) * h;

            ctx.strokeStyle = 'rgba(237, 237, 237, 0.06)';
            ctx.lineWidth = 1;
            for (let gx = -3; gx <= 3; gx++) {
                const px = toPxX(gx);
                ctx.beginPath();
                ctx.moveTo(px, 0);
                ctx.lineTo(px, h);
                ctx.stroke();
            }
            for (let gy = 0; gy <= 4; gy++) {
                const py = toPxY(gy);
                ctx.beginPath();
                ctx.moveTo(0, py);
                ctx.lineTo(w, py);
                ctx.stroke();
            }

            const zeroY = toPxY(0);
            const zeroX = toPxX(0);
            ctx.strokeStyle = 'rgba(237, 237, 237, 0.28)';
            ctx.lineWidth = 1.4;
            ctx.beginPath();
            ctx.moveTo(0, zeroY);
            ctx.lineTo(w, zeroY);
            ctx.moveTo(zeroX, 0);
            ctx.lineTo(zeroX, h);
            ctx.stroke();

            ctx.fillStyle = '#8E8E93';
            ctx.font = '11px "JetBrains Mono", monospace';
            for (let gx = -3; gx <= 3; gx++) {
                if (gx !== 0) ctx.fillText(String(gx), toPxX(gx) - 4, zeroY + 15);
            }

            const fn = functions[currentFn];
            const left = Math.min(boundA, boundB);
            const right = Math.max(boundA, boundB);

            if (right - left > 0.02) {
                const dx = (right - left) / partitionsN;
                for (let i = 0; i < partitionsN; i++) {
                    const x0 = left + i * dx;
                    const mid = x0 + 0.5 * dx;
                    const yVal = fn(mid);
                    const px0 = toPxX(x0);
                    const px1 = toPxX(x0 + dx);
                    const pyTop = toPxY(yVal);

                    ctx.fillStyle = 'rgba(255, 122, 89, 0.22)';
                    ctx.fillRect(px0, pyTop, px1 - px0, zeroY - pyTop);
                    ctx.strokeStyle = 'rgba(255, 122, 89, 0.48)';
                    ctx.lineWidth = 1;
                    ctx.strokeRect(px0, pyTop, px1 - px0, zeroY - pyTop);
                }
            }

            [boundA, boundB].forEach((val, idx) => {
                const px = toPxX(val);
                const py = toPxY(fn(val));
                ctx.save();
                ctx.setLineDash([4, 4]);
                ctx.strokeStyle = '#FF7A59';
                ctx.lineWidth = 1.5;
                ctx.beginPath();
                ctx.moveTo(px, zeroY);
                ctx.lineTo(px, py);
                ctx.stroke();
                ctx.restore();

                ctx.fillStyle = '#FF7A59';
                ctx.fillText(idx === 0 ? `a=${val.toFixed(1)}` : `b=${val.toFixed(1)}`, px - 18, zeroY + 28);
            });

            ctx.beginPath();
            for (let px = 0; px <= w; px += 2) {
                const x = xMin + (px / w) * (xMax - xMin);
                const y = fn(x);
                const py = toPxY(y);
                if (px === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.strokeStyle = '#EDEDED';
            ctx.lineWidth = 2.4;
            ctx.stroke();

            const integralVal = evaluateIntegral(fn, boundA, boundB);
            const riemannVal = evaluateMidpointRiemann(fn, boundA, boundB, partitionsN);
            const readout = document.getElementById('integral-result-display');
            const riemannReadout = document.getElementById('riemann-result-display');
            if (readout) readout.textContent = integralVal.toFixed(3);
            if (riemannReadout) riemannReadout.textContent = riemannVal.toFixed(3);
        }

        const sliderA = document.getElementById('integral-a-slider');
        const sliderB = document.getElementById('integral-b-slider');
        const sliderN = document.getElementById('integral-n-slider');
        const valA = document.getElementById('integral-a-val');
        const valB = document.getElementById('integral-b-val');
        const valN = document.getElementById('integral-n-val');

        if (sliderA && sliderB && sliderN) {
            sliderA.addEventListener('input', () => {
                boundA = parseFloat(sliderA.value);
                if (valA) valA.textContent = boundA.toFixed(1);
                draw();
            });
            sliderB.addEventListener('input', () => {
                boundB = parseFloat(sliderB.value);
                if (valB) valB.textContent = boundB.toFixed(1);
                draw();
            });
            sliderN.addEventListener('input', () => {
                partitionsN = parseInt(sliderN.value, 10);
                if (valN) valN.textContent = String(partitionsN);
                draw();
            });
        }

        document.querySelectorAll('.fn-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                currentFn = btn.getAttribute('data-fn');
                document.querySelectorAll('.fn-btn').forEach((b) => {
                    b.className = 'fn-btn text-left px-4 py-2.5 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs sm:text-sm transition-all cursor-pointer';
                });
                btn.className = 'fn-btn text-left px-4 py-2.5 rounded-xl bg-coral text-obsidian font-mono text-xs sm:text-sm font-semibold transition-all cursor-pointer';
                draw();
            });
        });

        window.addEventListener('resize', draw);
        draw();

        return () => {
            window.removeEventListener('resize', draw);
        };
    },

    initProjectileCanvas() {
        const canvas = document.getElementById('projectile-canvas');
        if (!canvas) return null;
        const ctx = canvas.getContext('2d');

        let angleDeg = 45;
        let v0 = 28;
        let g = 9.81;
        let simTime = 0;
        let animId = null;

        function getPhysicsMetrics() {
            const rad = (angleDeg * Math.PI) / 180;
            const vx = v0 * Math.cos(rad);
            const vy0 = v0 * Math.sin(rad);
            const totalTime = (2 * vy0) / g;
            const maxRange = vx * totalTime;
            const maxHeight = (vy0 * vy0) / (2 * g);
            return { rad, vx, vy0, totalTime, maxRange, maxHeight };
        }

        function updateReadouts() {
            const m = getPhysicsMetrics();
            const elRange = document.getElementById('proj-range');
            const elHeight = document.getElementById('proj-height');
            const elTime = document.getElementById('proj-time');
            if (elRange) elRange.textContent = `${m.maxRange.toFixed(1)} m`;
            if (elHeight) elHeight.textContent = `${m.maxHeight.toFixed(1)} m`;
            if (elTime) elTime.textContent = `${m.totalTime.toFixed(2)} s`;
        }

        function drawArrow(fromX, fromY, toX, toY, color) {
            const headLen = 8;
            const dx = toX - fromX;
            const dy = toY - fromY;
            const angle = Math.atan2(dy, dx);

            ctx.strokeStyle = color;
            ctx.fillStyle = color;
            ctx.lineWidth = 2;

            ctx.beginPath();
            ctx.moveTo(fromX, fromY);
            ctx.lineTo(toX, toY);
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(toX, toY);
            ctx.lineTo(toX - headLen * Math.cos(angle - Math.PI / 6), toY - headLen * Math.sin(angle - Math.PI / 6));
            ctx.lineTo(toX - headLen * Math.cos(angle + Math.PI / 6), toY - headLen * Math.sin(angle + Math.PI / 6));
            ctx.closePath();
            ctx.fill();
        }

        function renderFrame() {
            const rect = canvas.parentElement.getBoundingClientRect();
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            const w = rect.width;
            const h = rect.height;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            ctx.clearRect(0, 0, w, h);

            const m = getPhysicsMetrics();
            const padLeft = 44;
            const padBottom = 38;
            const padTop = 46;
            const padRight = 36;

            const worldMaxX = Math.max(m.maxRange * 1.12, 85);
            const worldMaxY = Math.max(m.maxHeight * 1.25, 35);

            const scaleX = (w - padLeft - padRight) / worldMaxX;
            const scaleY = (h - padBottom - padTop) / worldMaxY;
            const scale = Math.min(scaleX, scaleY);

            const toPxX = (x) => padLeft + x * scale;
            const toPxY = (y) => h - padBottom - y * scale;

            ctx.strokeStyle = 'rgba(237, 237, 237, 0.05)';
            ctx.lineWidth = 1;
            for (let gx = 0; gx <= worldMaxX; gx += 20) {
                const px = toPxX(gx);
                ctx.beginPath();
                ctx.moveTo(px, padTop * 0.5);
                ctx.lineTo(px, h - padBottom);
                ctx.stroke();
            }

            const groundY = toPxY(0);
            ctx.strokeStyle = 'rgba(237, 237, 237, 0.28)';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(padLeft - 10, groundY);
            ctx.lineTo(w - 15, groundY);
            ctx.stroke();

            ctx.save();
            ctx.setLineDash([5, 5]);
            ctx.strokeStyle = 'rgba(255, 122, 89, 0.42)';
            ctx.lineWidth = 1.6;
            ctx.beginPath();
            const steps = 90;
            for (let i = 0; i <= steps; i++) {
                const t = (m.totalTime * i) / steps;
                const x = m.vx * t;
                const y = m.vy0 * t - 0.5 * g * t * t;
                const px = toPxX(x);
                const py = toPxY(y);
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.stroke();
            ctx.restore();

            const tClamped = Math.min(simTime, m.totalTime);
            const curX = m.vx * tClamped;
            const curY = Math.max(0, m.vy0 * tClamped - 0.5 * g * tClamped * tClamped);
            const curVy = m.vy0 - g * tClamped;

            const px = toPxX(curX);
            const py = toPxY(curY);

            const vecScale = 1.8;
            const vxPx = m.vx * vecScale;
            const vyPx = -curVy * vecScale;

            drawArrow(px, py, px + vxPx, py, '#38BDF8');
            if (Math.abs(vyPx) > 2) {
                drawArrow(px, py, px, py + vyPx, '#34D399');
            }
            drawArrow(px, py, px + vxPx, py + vyPx, '#FF7A59');

            ctx.beginPath();
            ctx.arc(px, py, 6.5, 0, Math.PI * 2);
            ctx.fillStyle = '#EDEDED';
            ctx.fill();
            ctx.lineWidth = 2.5;
            ctx.strokeStyle = '#FF7A59';
            ctx.stroke();

            simTime += 0.025;
            if (simTime > m.totalTime + 0.9) {
                simTime = 0;
            }

            animId = requestAnimationFrame(renderFrame);
        }

        const angleSlider = document.getElementById('proj-angle-slider');
        const v0Slider = document.getElementById('proj-v0-slider');
        const angleVal = document.getElementById('proj-angle-val');
        const v0Val = document.getElementById('proj-v0-val');
        const replayBtn = document.getElementById('proj-replay-btn');

        if (angleSlider) {
            angleSlider.addEventListener('input', () => {
                angleDeg = parseInt(angleSlider.value, 10);
                if (angleVal) angleVal.textContent = `${angleDeg}°`;
                simTime = 0;
                updateReadouts();
            });
        }

        if (v0Slider) {
            v0Slider.addEventListener('input', () => {
                v0 = parseInt(v0Slider.value, 10);
                if (v0Val) v0Val.textContent = `${v0} m/s`;
                simTime = 0;
                updateReadouts();
            });
        }

        document.querySelectorAll('.grav-btn').forEach((btn) => {
            btn.addEventListener('click', () => {
                g = parseFloat(btn.getAttribute('data-g'));
                document.querySelectorAll('.grav-btn').forEach((b) => {
                    b.className = 'grav-btn px-2.5 py-2 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs cursor-pointer';
                });
                btn.className = 'grav-btn px-2.5 py-2 rounded-xl bg-coral text-obsidian font-mono text-xs font-semibold cursor-pointer';
                simTime = 0;
                updateReadouts();
            });
        });

        if (replayBtn) {
            replayBtn.addEventListener('click', () => {
                simTime = 0;
            });
        }

        updateReadouts();
        renderFrame();

        return () => {
            cancelAnimationFrame(animId);
        };
    }
};