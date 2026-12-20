'use strict';

function showToast(title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto card-surface rounded-2xl p-4 border-coral/45 shadow-card-elevated flex items-start gap-3 animate-[pageReveal_0.28s_ease_forwards]';
    toast.innerHTML = `
    <span class="w-2.5 h-2.5 rounded-full bg-coral mt-1.5 shrink-0"></span>
    <div class="space-y-0.5 min-w-0 flex-1">
      <div class="font-display font-bold text-sm text-ink">${title}</div>
      <p class="text-xs text-muted leading-relaxed">${message}</p>
    </div>
  `;
  I18n.apply(toast);
  container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        toast.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
        setTimeout(() => toast.remove(), 260);
    }, 4200);
}

function copyToClipboard(text, successTitle = 'Skopiowano do schowka') {
    const fallbackCopy = () => {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
            document.execCommand('copy');
            showToast(successTitle, text);
        } catch (_) {
            showToast('Nie udało się skopiować', 'Zaznacz tekst ręcznie i użyj Ctrl+C.');
        }
        ta.remove();
    };

    if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
            .then(() => showToast(successTitle, text))
            .catch(fallbackCopy);
    } else {
        fallbackCopy();
    }
}

function renderMathIn(container) {
    if (!container) return;
    const attemptRender = (retriesLeft) => {
        if (typeof window.renderMathInElement === 'function') {
            try {
                window.renderMathInElement(container, {
                    delimiters: [
                        { left: '$$', right: '$$', display: true },
                        { left: '$', right: '$', display: false },
                        { left: '\\(', right: '\\)', display: false },
                        { left: '\\[', right: '\\]', display: true }
                    ],
                    throwOnError: false
                });
            } catch (_) {}
        } else if (retriesLeft > 0) {
            setTimeout(() => attemptRender(retriesLeft - 1), 150);
        }
    };
    attemptRender(12);
}

function openPhotoLightbox(photoId) {
    const photo = DataStore.galleryPhotos.find((p) => p.id === photoId);
    if (!photo) return;
    const box = document.getElementById('photo-lightbox');
    document.getElementById('lightbox-tag').innerHTML = `<span>${photo.tag}</span> • <span>POWIĘKSZENIE</span>`;
    const img = document.getElementById('lightbox-img');
    img.onerror = () => {
        img.onerror = null;
        img.src = `https://placehold.co/800x600/151516/FF7A59?text=${encodeURIComponent(I18n.t(photo.tag))}`;
    };
    img.src = photo.src;
    img.alt = photo.title;
    document.getElementById('lightbox-title').textContent = photo.title;
    document.getElementById('lightbox-desc').textContent = photo.description;
    box.classList.remove('hidden');
    box.classList.add('flex');
    I18n.apply(box);
}

function closePhotoLightbox() {
    const box = document.getElementById('photo-lightbox');
    if (!box) return;
    box.classList.add('hidden');
    box.classList.remove('flex');
}

function initScrollAnimations(root) {
    if (!root) return;

    const revealItems = root.querySelectorAll('.reveal-item');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );
        revealItems.forEach((el) => observer.observe(el));
    } else {
        revealItems.forEach((el) => el.classList.add('is-visible'));
    }

    root.querySelectorAll('.counter-number').forEach((counterEl) => {
        const target = parseInt(counterEl.getAttribute('data-target') || '0', 10);
        const suffix = counterEl.getAttribute('data-suffix') || '';
        const duration = 900;
        const startTime = performance.now();

        const step = (now) => {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const currentVal = Math.round(eased * target);
            counterEl.textContent = `${currentVal}${suffix ? `${suffix.startsWith(' ') ? ' ' : ''}${I18n.t(suffix.trim())}` : ''}`;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

const VALID_ROUTES = ['/', '/zbiory-zadan/', '/matematyka/', '/fizyka/', '/animacje-fizyka/', '/mapa-wiedzy/', '/o-mnie/', '/kontakt/'];
const ROUTE_METADATA = {
    '/': {
        pl: { title: 'Korepetycje online z matematyki i fizyki | Kamil Kowalewski', description: 'Indywidualne korepetycje online z matematyki i fizyki. Przygotowanie do matury rozszerzonej, olimpiad i studiów. Kamil Kowalewski, AGH Kraków.' },
        en: { title: 'Online Maths & Physics Tutoring | Kamil Kowalewski', description: 'One-to-one online maths and physics tutoring for school exams, Olympiads and university study. Learn with Kamil Kowalewski, AGH Krakow.' }
    },
    '/zbiory-zadan/': {
        pl: { title: 'Zbiory zadań maturalnych z matematyki i fizyki | Kamil Kowalewski', description: 'Autorskie zbiory zadań PDF z matematyki i fizyki rozszerzonej. Ćwicz zagadnienia maturalne, analizę i rozwiązywanie zadań krok po kroku.' },
        en: { title: 'Maths & Physics Exam Problem Sets | Kamil Kowalewski', description: 'Download original PDF problem sets for advanced mathematics and physics. Practise exam topics, calculus and step-by-step problem solving.' }
    },
    '/matematyka/': {
        pl: { title: 'Matematyka rozszerzona – materiały i wzory | Kamil Kowalewski', description: 'Materiały do matematyki rozszerzonej: teoria, wzory i przykłady z analizy, algebry, funkcji, geometrii oraz rachunku prawdopodobieństwa.' },
        en: { title: 'Advanced Mathematics Resources | Kamil Kowalewski', description: 'Study advanced mathematics with concise theory, formulas and examples in calculus, algebra, functions, geometry and probability.' }
    },
    '/fizyka/': {
        pl: { title: 'Fizyka rozszerzona – materiały i wzory | Kamil Kowalewski', description: 'Materiały do fizyki rozszerzonej z mechaniki, termodynamiki, elektryczności, magnetyzmu i fizyki atomowej. Teoria, wzory i przykłady.' },
        en: { title: 'Advanced Physics Resources | Kamil Kowalewski', description: 'Explore advanced physics resources in mechanics, thermodynamics, electricity, magnetism and atomic physics, with theory and worked examples.' }
    },
    '/animacje-fizyka/': {
        pl: { title: 'Interaktywne animacje i symulacje fizyki | Kamil Kowalewski', description: 'Poznaj fizykę przez interaktywne symulacje. Zmieniaj parametry i obserwuj ruch, drgania, fale, obwody oraz zjawiska elektromagnetyczne.' },
        en: { title: 'Interactive Physics Simulations | Kamil Kowalewski', description: 'Explore physics with interactive simulations. Change parameters and observe motion, oscillations, waves, circuits and electromagnetic effects.' }
    },
    '/mapa-wiedzy/': {
        pl: { title: 'Mapa zagadnień z matematyki i fizyki | Kamil Kowalewski', description: 'Interaktywna mapa działów i zagadnień z matematyki oraz fizyki rozszerzonej. Odkrywaj powiązania i planuj naukę.' },
        en: { title: 'Mathematics & Physics Topic Map | Kamil Kowalewski', description: 'An interactive map of advanced mathematics and physics sections. Explore topic relationships and plan your learning path.' }
    },
    '/o-mnie/': {
        pl: { title: 'O mnie – korepetycje z matematyki i fizyki | Kamil Kowalewski', description: 'Poznaj doświadczenie Kamila Kowalewskiego, studenta AGH i korepetytora matematyki oraz fizyki. Sprawdź opinie, galerię i podejście do nauki.' },
        en: { title: 'About Kamil – Maths & Physics Tutor | Kamil Kowalewski', description: 'Meet Kamil Kowalewski, an AGH student and mathematics and physics tutor. Read student reviews and learn about his teaching approach.' }
    },
    '/kontakt/': {
        pl: { title: 'Kontakt i terminy korepetycji online | Kamil Kowalewski', description: 'Skontaktuj się w sprawie korepetycji online z matematyki lub fizyki. Zapytaj o dostępne terminy, poziom zajęć i przygotowanie do matury.' },
        en: { title: 'Contact & Online Tutoring Availability | Kamil Kowalewski', description: 'Get in touch about online mathematics or physics tutoring. Ask about availability, lesson levels and exam preparation.' }
    }
};
let currentRoute = '/';
let activeCanvasCleanup = null;
let routeTransitionTimer = null;

function updateRouteMetadata(route) {
    const metadata = ROUTE_METADATA[route] || ROUTE_METADATA['/'];
    const localized = metadata[I18n.language] || metadata.pl;
    const canonical = document.querySelector('link[rel="canonical"]')?.href || window.location.href.split('#')[0];
    document.title = localized.title;
    const values = [
        ['meta[name="description"]', localized.description],
        ['meta[property="og:title"]', localized.title],
        ['meta[property="og:description"]', localized.description],
        ['meta[property="og:url"]', canonical],
        ['meta[property="og:locale"]', I18n.language === 'en' ? 'en_GB' : 'pl_PL'],
        ['meta[property="og:locale:alternate"]', I18n.language === 'en' ? 'pl_PL' : 'en_GB'],
        ['meta[name="twitter:title"]', localized.title],
        ['meta[name="twitter:description"]', localized.description]
    ];
    values.forEach(([selector, content]) => {
        const element = document.querySelector(selector);
        if (element) element.setAttribute('content', content);
    });
}

function normalizeRoute(rawPath) {
    if (!rawPath) return '/';
    let cleaned = String(rawPath).trim();
    if (cleaned.startsWith('#')) cleaned = cleaned.slice(1);
    const queryIdx = cleaned.indexOf('?');
    if (queryIdx !== -1) cleaned = cleaned.slice(0, queryIdx);
    if (!cleaned.startsWith('/')) cleaned = '/' + cleaned;
    if (cleaned.length > 1 && !cleaned.endsWith('/')) cleaned += '/';
    return VALID_ROUTES.includes(cleaned) ? cleaned : '/';
}

function triggerProgressBar() {
    const bar = document.getElementById('route-progress-bar');
    if (!bar) return;
    bar.style.transition = 'none';
    bar.style.width = '0%';
    bar.style.opacity = '1';
    void bar.offsetWidth;
    bar.style.transition = 'width 0.36s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease';
    bar.style.width = '82%';
    setTimeout(() => {
        bar.style.width = '100%';
        setTimeout(() => {
            bar.style.opacity = '0';
        }, 220);
    }, 180);
}

function updateActiveNavLinks(route) {
    const desktopLinks = document.querySelectorAll('#desktop-nav .nav-link');
    const pill = document.getElementById('nav-active-pill');
    let activeDesktopLink = null;

    desktopLinks.forEach((link) => {
        const linkRoute = normalizeRoute(link.getAttribute('data-route'));
        if (linkRoute === route) {
            link.classList.add('text-coral', 'font-semibold');
            link.classList.remove('text-muted', 'hover:text-ink');
            activeDesktopLink = link;
        } else {
            link.classList.remove('text-coral', 'font-semibold');
            link.classList.add('text-muted', 'hover:text-ink');
        }
    });

    if (pill && activeDesktopLink && activeDesktopLink.offsetWidth > 0) {
        pill.style.width = `${activeDesktopLink.offsetWidth}px`;
        pill.style.height = `${activeDesktopLink.offsetHeight}px`;
        pill.style.transform = `translate(${activeDesktopLink.offsetLeft}px, ${activeDesktopLink.offsetTop}px)`;
        pill.style.opacity = '1';
    }

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        const linkRoute = normalizeRoute(link.getAttribute('data-route'));
        if (linkRoute === route) {
            link.classList.add('bg-coral/15', 'text-coral', 'border', 'border-coral/35');
            link.classList.remove('text-ink/85', 'hover:bg-white/5');
        } else {
            link.classList.remove('bg-coral/15', 'text-coral', 'border', 'border-coral/35');
            link.classList.add('text-ink/85', 'hover:bg-white/5');
        }
    });

    document.querySelectorAll('.quick-tab-btn').forEach((btn) => {
        const btnRoute = normalizeRoute(btn.getAttribute('data-route'));
        if (btnRoute === route) {
            btn.className = 'quick-tab-btn px-2.5 py-1 rounded-lg font-mono text-xs bg-coral text-obsidian font-semibold shadow-sm transition-all cursor-pointer';
        } else {
            btn.className = 'quick-tab-btn px-2.5 py-1 rounded-lg font-mono text-xs glass-inset text-muted hover:text-ink hover:border-coral/40 transition-all cursor-pointer';
        }
    });
}

function bindProblemSetsEvents(root) {
    const filterButtons = root.querySelectorAll('.filter-btn');
    const categorySections = root.querySelectorAll('[data-category-section]');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterButtons.forEach((button) => {
                const isSelected = button === btn;
                button.setAttribute('aria-pressed', String(isSelected));
                button.classList.toggle('is-active', isSelected);
            });

            categorySections.forEach((section) => {
                const isVisible = filter === 'all' || section.getAttribute('data-category-section') === filter;
                section.classList.toggle('hidden', !isVisible);

                if (isVisible) {
                    section.classList.remove('is-visible');
                    void section.offsetHeight;
                    requestAnimationFrame(() => {
                        if (!section.classList.contains('hidden')) section.classList.add('is-visible');
                    });
                }
            });
        });
    });
}

function buildContactSummary(submission) {
    const { name, email, contact, subject, level, slot, notes } = submission;
    return [
        I18n.t('Dzień dobry Panie Kamilu,'),
        I18n.t('chciałbym/chciałabym umówić korepetycje online.'),
        `${I18n.t('• Imię: ')}${name}`,
        `${I18n.t('• E-mail zwrotny: ')}${email}`,
        contact ? `${I18n.t('• Telefon / komunikator: ')}${contact}` : null,
        `${I18n.t('• Przedmiot: ')}${I18n.t(subject)}`,
        `${I18n.t('• Poziom: ')}${I18n.t(level)}`,
        `${I18n.t('• Preferowany termin: ')}${I18n.t(slot)}`,
        notes ? `${I18n.t('• Wiadomość: ')}${notes}` : null
    ].filter(Boolean).join('\n');
}

function refreshContactSubmission(form) {
    const submission = form && form.__submission;
    const elements = form && form.__submissionElements;
    if (!submission) return;

    const submitText = form.querySelector('#contact-submit-text');
    if (submitText) {
        submitText.textContent = I18n.t(submission.sending ? 'Wysyłanie wiadomości na e-mail...' : 'Wyślij wiadomość na e-mail');
    }
    if (!elements) return;

    const summary = buildContactSummary(submission);
    const mailSubject = `${I18n.t('[Korepetycje]')} ${I18n.t(submission.subject)} (${I18n.t(submission.level)}) - ${submission.name}`;
    elements.pre.textContent = summary;
    elements.mailtoLink.href = `mailto:kowalewski.kamil.korepetycje@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(summary)}`;
    elements.smsLink.href = `sms:+48517330464?body=${encodeURIComponent(summary)}`;

    if (submission.status === 'sent') {
        elements.statusBadge.textContent = I18n.t('✓ Wysłano na kowalewski.kamil.korepetycje@gmail.com');
    } else if (submission.status === 'fallback') {
        elements.statusBadge.textContent = I18n.t('⚠ Tryb awaryjny - wyślij przez swój program pocztowy lub SMS');
    }
}

function bindContactEvents(root) {
    const copyEmailBtn = root.querySelector('#copy-email-btn');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', () => {
            copyToClipboard('kowalewski.kamil.korepetycje@gmail.com', 'Skopiowano adres e-mail');
        });
    }

    const copyPhoneBtn = root.querySelector('#copy-phone-btn');
    if (copyPhoneBtn) {
        copyPhoneBtn.addEventListener('click', () => {
            copyToClipboard('+48 517 330 464', 'Skopiowano numer telefonu');
        });
    }

    const form = root.querySelector('#contact-form');
    if (form) {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const name = root.querySelector('#lead-name').value.trim();
            const email = root.querySelector('#lead-email').value.trim();
            const contact = root.querySelector('#lead-contact').value.trim();
            const subject = root.querySelector('input[name="subject"]:checked')?.value || 'Matematyka';
            const level = root.querySelector('#lead-level').value;
            const slot = root.querySelector('#lead-slot').value;
            const notes = root.querySelector('#lead-notes').value.trim();
            const honeypot = root.querySelector('#lead-honey').value;

            const submitBtn = root.querySelector('#contact-submit-btn');
            const submitText = root.querySelector('#contact-submit-text');

            const submission = { name, email, contact, subject, level, slot, notes };
            submission.sending = true;
            form.__submission = submission;
            const summary = buildContactSummary(submission);

            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-75', 'cursor-wait');
            submitText.textContent = I18n.t('Wysyłanie wiadomości na e-mail...');

            const box = root.querySelector('#contact-summary-box');
            const statusBadge = root.querySelector('#contact-status-badge');
            const pre = root.querySelector('#contact-summary-text');
            const mailtoLink = root.querySelector('#mailto-direct-link');
            const smsLink = root.querySelector('#sms-direct-link');
            form.__submissionElements = { pre, mailtoLink, smsLink, statusBadge };

            const mailSubject = `${I18n.t('[Korepetycje]')} ${I18n.t(subject)} (${I18n.t(level)}) - ${name}`;
            pre.textContent = summary;
            mailtoLink.href = `mailto:kowalewski.kamil.korepetycje@gmail.com?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(summary)}`;
            smsLink.href = `sms:+48517330464?body=${encodeURIComponent(summary)}`;

            try {
                const response = await fetch('https://formsubmit.co/ajax/kowalewski.kamil.korepetycje@gmail.com', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify({
                        _subject: mailSubject,
                        _template: 'table',
                        _captcha: 'false',
                        _honey: honeypot,
                        _replyto: email,
                        Imie: name,
                        Email_zwrotny: email,
                        Telefon_lub_komunikator: contact || I18n.t('Nie podano'),
                        Przedmiot: I18n.t(subject),
                        Poziom: I18n.t(level),
                        Preferowany_termin: I18n.t(slot),
                        Wiadomosc: notes
                    })
                });

                const result = await response.json();
                if (!response.ok || !result || (result.success !== true && result.success !== 'true')) {
                    throw new Error(result && typeof result.message === 'string'
                        ? result.message
                        : 'Serwer pocztowy nie potwierdził wysłania wiadomości');
                }

                form.__submission.status = 'sent';
                statusBadge.textContent = I18n.t('✓ Wysłano na kowalewski.kamil.korepetycje@gmail.com');
                box.classList.remove('hidden');
                form.reset();

                showToast(
                    'Wiadomość została wysłana!',
                    'Twoje zgłoszenie trafiło na adres kowalewski.kamil.korepetycje@gmail.com.'
                );
            } catch (error) {
                console.error('Nie udało się wysłać zgłoszenia przez FormSubmit:', error);
                form.__submission.status = 'fallback';
                statusBadge.textContent = I18n.t('⚠ Tryb awaryjny - wyślij przez swój program pocztowy lub SMS');
                box.classList.remove('hidden');

                showToast(
                    'Użyj przycisku mailto: lub SMS poniżej',
                    'Przygotowałem gotową wiadomość do wysłania jednym kliknięciem.'
                );
            } finally {
                submission.sending = false;
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-75', 'cursor-wait');
                submitText.textContent = I18n.t('Wyślij wiadomość na e-mail');
            }
        });
    }

    const copySummaryBtn = root.querySelector('#copy-summary-btn');
    if (copySummaryBtn) {
        copySummaryBtn.addEventListener('click', () => {
            const text = root.querySelector('#contact-summary-text')?.textContent || '';
            copyToClipboard(text, 'Skopiowano treść zgłoszenia');
        });
    }
}

const knowledgeMapNodes = window.knowledgeMapNodes;

function initKnowledgeMap(root) {
    const svg = root.querySelector('#knowledge-svg');
    if (!svg) return null;
    const lang = () => I18n.language;
    let selected = 'math-01';
    let filter = 'all';
    let scale = 1;
    let tx = 0;
    let ty = 0;
    let dragging = false;
    let last = null;
    let progress = {};
    let mobileLayout = window.matchMedia('(max-width: 900px)').matches;
    let viewWidth = mobileLayout ? 390 : 1320;
    let viewHeight = 880;
    const stageNames = [
        ['SZKOŁA PODSTAWOWA', 'SCHOOL BASICS'],
        ['LICEUM • PODSTAWA', 'HIGH SCHOOL • CORE'],
        ['MATURA ROZSZERZONA', 'ADVANCED MATURA'],
        ['OLIMPIADY • START STUDIÓW', 'OLYMPIADS • UNIVERSITY'],
        ['STUDIA', 'UNIVERSITY']
    ];
    const nodeDepths = new Map();
    const getDepth = (id, visiting = new Set()) => {
        if (nodeDepths.has(id)) return nodeDepths.get(id);
        const node = knowledgeMapNodes.find(item => item.id === id);
        if (!node) throw new Error(`Unknown knowledge-map node: ${id}`);
        if (visiting.has(id)) throw new Error(`Cyclic knowledge-map prerequisite: ${id}`);
        visiting.add(id);
        const depth = node.prerequisites.reduce((maxDepth, prerequisiteId) => Math.max(maxDepth, getDepth(prerequisiteId, visiting) + 1), 0);
        visiting.delete(id);
        nodeDepths.set(id, depth);
        return depth;
    };
    knowledgeMapNodes.forEach(node => getDepth(node.id));
    const maxDepth = Math.max(...nodeDepths.values());
    const stageOf = new Map(knowledgeMapNodes.map(node => [
        node.id,
        Math.min(stageNames.length - 1, Math.floor(nodeDepths.get(node.id) * stageNames.length / (maxDepth + 1)))
    ]));
    const nodesByStage = stageNames.map((_, stage) => knowledgeMapNodes
        .filter(node => stageOf.get(node.id) === stage)
        .sort((a, b) => a.subject === b.subject
            ? nodeDepths.get(a.id) - nodeDepths.get(b.id) || a.id.localeCompare(b.id)
            : a.subject === 'math' ? -1 : 1));
    const mobileStageTops = new Map();
    let nextMobileStageTop = 20;
    nodesByStage.forEach((stageNodes, stage) => {
        mobileStageTops.set(stage, nextMobileStageTop);
        nextMobileStageTop += stageNodes.length * 86 + 124;
    });
    const mobileViewHeight = nextMobileStageTop + 30;
    const getStageName = stage => stageNames[stage][lang() === 'en' ? 1 : 0];
    const desktopBands = () => stageNames.map((_, stage) => {
        const x = 8 + stage * 264;
        return `<rect x="${x}" y="32" width="248" height="816" rx="16"></rect><text x="${x + 18}" y="72">${getStageName(stage)}</text>`;
    }).join('');
    const mobileBands = () => nodesByStage.map((stageNodes, stage) => {
        const y = mobileStageTops.get(stage);
        const height = stageNodes.length * 86 + 100;
        return `<rect x="10" y="${y}" width="370" height="${height}" rx="16"></rect><text x="26" y="${y + 38}">${getStageName(stage)}</text>`;
    }).join('');
    const positionOf = node => {
        const stage = stageOf.get(node.id);
        const row = nodesByStage[stage].findIndex(item => item.id === node.id);
        return mobileLayout
            ? { x: 195, y: mobileStageTops.get(stage) + 92 + row * 86 }
            : { x: 132 + stage * 264, y: 140 + row * 110 };
    };
    const setLayout = () => {
        mobileLayout = window.matchMedia('(max-width: 900px)').matches;
        viewWidth = mobileLayout ? 390 : 1320;
        viewHeight = mobileLayout ? mobileViewHeight : 880;
        svg.setAttribute('viewBox', `0 0 ${viewWidth} ${viewHeight}`);
        svg.style.height = mobileLayout ? `${viewHeight}px` : '';
        const bands = svg.querySelector('.knowledge-bands');
        if (bands) bands.innerHTML = mobileLayout ? mobileBands() : desktopBands();
    };
    setLayout();
    try { progress = JSON.parse(localStorage.getItem('knowledge-map-progress') || '{}') || {}; } catch (_) {}

    const esc = (value) => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const nameOf = n => lang() === 'en' ? n.nameEn : n.name;
    const descOf = n => lang() === 'en' ? n.descEn : n.desc;

    const saveProgress = () => { try { localStorage.setItem('knowledge-map-progress', JSON.stringify(progress)); } catch (_) {} };
    const getPrereqClosure = id => { const out = new Set(); const visit = node => node.prerequisites.forEach(p => { if (!out.has(p)) { out.add(p); const parent = knowledgeMapNodes.find(n => n.id === p); if (parent) visit(parent); } }); const node = knowledgeMapNodes.find(n => n.id === id); if (node) visit(node); return out; };
    const getDependents = id => { const out = new Set(); knowledgeMapNodes.forEach(n => { if (n.prerequisites.includes(id)) out.add(n.id); }); return out; };

    const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
    const constrainTransform = () => {
        const scaledWidth = viewWidth * scale;
        const scaledHeight = viewHeight * scale;
        tx = scaledWidth <= viewWidth ? (viewWidth - scaledWidth) / 2 : clamp(tx, viewWidth - scaledWidth, 0);
        ty = scaledHeight <= viewHeight ? (viewHeight - scaledHeight) / 2 : clamp(ty, viewHeight - scaledHeight, 0);
    };
    const applyTransform = () => {
        const group = svg.querySelector('#knowledge-transform');
        if (!group) return;
        constrainTransform();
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
            x: (event.clientX - rect.left) / rect.width * viewWidth,
            y: (event.clientY - rect.top) / rect.height * viewHeight
        };
    };

    const panel = () => root.querySelector('#knowledge-detail');
    function renderDetail() {
        const node = knowledgeMapNodes.find(n => n.id === selected);
        const detail = panel();
        if (!node || !detail) return;
        const prereqs = node.prerequisites.map(id => knowledgeMapNodes.find(n => n.id === id)).filter(Boolean);
        const used = node.used.map(id => knowledgeMapNodes.find(n => n.id === id)).filter(Boolean);
        const routeLinks = node.subject === 'physics'
            ? [['#/fizyka/',lang()==='en'?'Physics resources':'Zasoby z fizyki'],['#/animacje-fizyka/',lang()==='en'?'Physics simulations':'Symulacje fizyki']]
            : [['#/matematyka/',lang()==='en'?'Math resources':'Zasoby z matematyki'],['#/zbiory-zadan/',lang()==='en'?'Problem sets':'Zbiory zadań']];
        const pdfSet = node.pdf ? DataStore.problemSets.find(s => s.id === node.pdf) : null;
        const subjectLabel = node.subject==='math' ? (lang()==='en'?'Mathematics':'Matematyka') : (lang()==='en'?'Physics':'Fizyka');
        const checked = progress[node.id] ? 'checked' : '';
        detail.innerHTML = `<div class="knowledge-detail-head"><span class="knowledge-subject-tag ${node.subject}">${subjectLabel}</span><label class="knowledge-progress"><input type="checkbox" data-node-progress="${node.id}" ${checked}><span>${lang()==='en'?'Studied':'Ukończono'}</span></label></div><h2 class="font-display font-bold text-2xl text-ink">${esc(nameOf(node))}</h2><p class="text-sm text-muted leading-relaxed">${esc(descOf(node))}</p><details class="knowledge-topics" open><summary>${lang()==='en'?'Topics in this section':'Zagadnienia w tym dziale'} <span>(${node.topics.length})</span></summary><ol>${node.topics.map(topic=>`<li>${esc(topic)}</li>`).join('')}</ol></details><div class="knowledge-detail-grid"><div><h3>${lang()==='en'?'Prerequisites':'Wymagania wstępne'}</h3>${prereqs.length?`<div class="knowledge-chip-row">${prereqs.map(n=>`<button type="button" data-select-node="${n.id}" class="knowledge-chip">${esc(nameOf(n))}</button>`).join('')}</div>`:`<p>${lang()==='en'?'Start here':'Start tutaj'}</p>`}</div><div><h3>${lang()==='en'?'Used in':'Wykorzystuje się w'}</h3>${used.length?`<div class="knowledge-chip-row">${used.map(n=>`<button type="button" data-select-node="${n.id}" class="knowledge-chip">${esc(nameOf(n))}</button>`).join('')}</div>`:`<p>—</p>`}</div></div><div class="knowledge-detail-links"><h3>${lang()==='en'?'Go to resources':'Przejdź do zasobów'}</h3>${routeLinks.map(r=>`<a href="#${r[0]}" data-route="${r[0].slice(1)}">${r[1]}</a>`).join('')}${pdfSet?`<button type="button" data-preview-latex="${pdfSet.id}">${lang()==='en'?'Preview PDF set':'Podgląd zbioru PDF'}</button>`:''}</div>`;
        I18n.apply(detail);
        renderMathIn(detail);
        detail.querySelectorAll('[data-select-node]').forEach(btn=>btn.addEventListener('click',()=>selectNode(btn.getAttribute('data-select-node'))));
        const progressBox = detail.querySelector('[data-node-progress]');
        if (progressBox) progressBox.addEventListener('change',()=>{ progress[node.id]=progressBox.checked; saveProgress(); updateProgress(); renderGraph(); renderDetail(); });
    }

    function renderRoadmap() {
        const node = knowledgeMapNodes.find(n=>n.id===selected);
        const host = root.querySelector('#knowledge-roadmap');
        if (!node || !host) return;
        const closure = Array.from(getPrereqClosure(selected)).map(id=>knowledgeMapNodes.find(n=>n.id===id)).filter(Boolean);
        const foundations = closure.slice(0, 2);
        if (!foundations.length && node.prerequisites.length === 0) foundations.push(node);
        if (!foundations.length) { const foundation=knowledgeMapNodes.find(n=>n.id==='math-01'); if (foundation) foundations.push(foundation); }
        const directNext = node.used.map(id=>knowledgeMapNodes.find(n=>n.id===id)).filter(Boolean);
        const dependentNext = Array.from(getDependents(selected)).map(id=>knowledgeMapNodes.find(n=>n.id===id)).filter(Boolean);
        const applications = [...directNext, ...dependentNext].filter((n,i,a)=>n && a.findIndex(x=>x.id===n.id)===i).slice(0,2);
        const items = [...foundations, node, ...applications].filter((n,i,a)=>n && a.findIndex(x=>x.id===n.id)===i);
        while (items.length < 5) {
            const filler = knowledgeMapNodes.find(n=>n.subject===node.subject && !items.some(x=>x.id===n.id));
            if (!filler) break;
            items.push(filler);
        }
        const plan = items.slice(0,5);
        host.innerHTML = plan.map((n,i)=>{
            const status = progress[n.id] ? (lang()==='en'?'Completed':'Ukończone') : n.id===selected ? (lang()==='en'?'Current':'Bieżące') : (lang()==='en'?'Next':'Dalej');
            const category = i===0 ? (lang()==='en'?'Foundation':'Materiał bazowy') : n.id===selected ? (lang()==='en'?'Current session goal':'Cel bieżącej sesji') : i===plan.length-1 ? (lang()==='en'?'Extend your knowledge':'Rozszerz wiedzę') : (lang()==='en'?'Apply and practise':'Zastosuj i przećwicz');
            const study = i===0 ? (lang()==='en'?'20–30 min • concepts & revision':'20–30 min • teoria i powtórka') : n.id===selected ? (lang()==='en'?'30–45 min • theory + examples':'30–45 min • teoria i przykłady') : (lang()==='en'?'25–40 min • practice problems':'25–40 min • zadania i ćwiczenia');
            return `<button type="button" data-select-node="${n.id}" class="knowledge-roadmap-step ${n.id===selected?'is-current':''} ${progress[n.id]?'is-complete':''}" aria-label="${i+1}. ${esc(nameOf(n))} – ${status}"><span class="knowledge-step-number">${i+1}</span><div><small class="knowledge-step-category">${category}</small><strong>${esc(nameOf(n))}</strong><em>${study}</em><b>${status}</b></div></button>`;
        }).join('');
        host.querySelectorAll('[data-select-node]').forEach(btn=>btn.addEventListener('click',()=>selectNode(btn.getAttribute('data-select-node'))));
    }

    function updateProgress() {
        const done = knowledgeMapNodes.filter(n=>progress[n.id]).length;
        const pct = Math.round(done/knowledgeMapNodes.length*100);
        root.querySelector('#knowledge-progress-count').textContent = `${done}/${knowledgeMapNodes.length}`;
        root.querySelector('#knowledge-progress-pct').textContent = `${pct}%`;
        const circle = root.querySelector('#knowledge-progress-ring');
        if (circle) circle.style.strokeDashoffset = String(176 - 176*pct/100);
        root.querySelector('#knowledge-next-step').textContent = done===0?(lang()==='en'?'Start with the first section, then choose a topic to study.':'Zacznij od pierwszego działu, a potem wybierz zagadnienie do nauki.'):(lang()==='en'?'Review the selected section, then continue with the next one.':'Powtórz wybrany dział, a następnie przejdź do kolejnego.');
        const continueBtn=root.querySelector('#knowledge-continue');
        if (continueBtn) continueBtn.textContent=progress[selected]?(lang()==='en'?'Review selected section':'Powtórz wybrany dział'):(lang()==='en'?'Continue learning':'Kontynuuj naukę');
    }

    function selectNode(id) {
        selected=id;
        renderDetail(); renderRoadmap(); renderGraph();
    }

    function renderGraph() {
        const nodes = svg.querySelector('#knowledge-nodes');
        const edges = svg.querySelector('#knowledge-edges');
        if (!nodes || !edges) return;
        const prereq = getPrereqClosure(selected); const dependents = getDependents(selected);
        const query=(root.querySelector('#knowledge-search')?.value||'').trim().toLowerCase();
        const nodeHalfWidth = mobileLayout ? 145 : 110;
        const nodeHalfHeight = 34;
        edges.innerHTML = knowledgeMapNodes.flatMap(node => node.prerequisites.map(prerequisiteId => {
            const prerequisite = knowledgeMapNodes.find(item => item.id === prerequisiteId);
            if (!prerequisite) return '';
            const from = positionOf(prerequisite);
            const to = positionOf(node);
            const dx = to.x - from.x;
            const dy = to.y - from.y;
            const distance = Math.hypot(dx, dy) || 1;
            const edgeFactor = Math.min(
                nodeHalfWidth / Math.abs(dx || 1),
                nodeHalfHeight / Math.abs(dy || 1)
            );
            const sx = from.x + dx * edgeFactor;
            const sy = from.y + dy * edgeFactor;
            const ex = to.x - dx * edgeFactor;
            const ey = to.y - dy * edgeFactor;
            const bend = Math.min(34, distance * .08);
            const cross = node.subject !== prerequisite.subject;
            const highlight = (prereq.has(prerequisiteId) && (node.id === selected || prereq.has(node.id)))
                || node.prerequisites.includes(selected);
            return `<path d="M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${((sx + ex) / 2 - dy / distance * bend).toFixed(1)} ${((sy + ey) / 2 + dx / distance * bend).toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}" class="knowledge-edge ${cross ? 'cross' : ''} ${highlight ? 'highlight' : ''}" marker-end="url(#${highlight ? 'knowledge-arrow-highlight' : 'knowledge-arrow'})" />`;
        }).join(''));
        nodes.innerHTML = knowledgeMapNodes.map(node => {
            const matches = !query || (nameOf(node) + ' ' + descOf(node) + ' ' + node.topics.join(' ')).toLowerCase().includes(query);
            const subjectVisible = filter === 'all' || node.subject === filter;
            const related = prereq.has(node.id) || dependents.has(node.id) || node.id === selected;
            const hidden = !matches || !subjectVisible;
            const labelLines = node.graphLabel.split('|');
            const chapterNumber = `${node.subject === 'math' ? 'M' : 'F'}${node.id.slice(-2)}`;
            const position = positionOf(node);
            return `<g data-node="${node.id}" class="knowledge-node ${node.subject} ${node.id === selected ? 'selected' : ''} ${related ? 'related' : ''} ${hidden ? 'filtered' : ''} ${progress[node.id] ? 'completed' : ''}" role="button" tabindex="0" aria-label="${esc(nameOf(node))}" transform="translate(${position.x} ${position.y})"><rect class="knowledge-node-frame" x="${-nodeHalfWidth}" y="${-nodeHalfHeight}" width="${nodeHalfWidth * 2}" height="${nodeHalfHeight * 2}" rx="14"></rect><rect class="knowledge-node-inset" x="${-nodeHalfWidth + 5}" y="${-nodeHalfHeight + 5}" width="${nodeHalfWidth * 2 - 10}" height="${nodeHalfHeight * 2 - 10}" rx="10"></rect><text text-anchor="middle"><tspan x="0" y="-15" class="knowledge-node-index">${chapterNumber}</tspan><tspan x="0" y="8" class="knowledge-node-title">${esc(labelLines[0])}</tspan>${labelLines.slice(1).map((line, index) => `<tspan x="0" y="${22 + index * 14}">${esc(line)}</tspan>`).join('')}${progress[node.id] ? `<tspan x="${nodeHalfWidth - 18}" y="-15" class="knowledge-check">✓</tspan>` : ''}</text></g>`;
        }).join('');
        nodes.querySelectorAll('[data-node]').forEach(el=>{const activate=()=>selectNode(el.getAttribute('data-node')); el.addEventListener('click',e=>{e.stopPropagation();activate();}); el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();activate();}});});
    }

    root.querySelectorAll('[data-map-filter]').forEach(btn=>btn.addEventListener('click',()=>{filter=btn.getAttribute('data-map-filter');root.querySelectorAll('[data-map-filter]').forEach(b=>b.classList.toggle('is-active',b===btn));renderGraph();}));
    const search=root.querySelector('#knowledge-search'); if(search) search.addEventListener('input',renderGraph);
    const resetView=()=>{scale=1;tx=0;ty=0;applyTransform();};
    root.querySelector('#knowledge-reset').addEventListener('click',resetView);
    root.querySelector('#knowledge-zoom-in').addEventListener('click',()=>{scale=Math.min(2.2,scale*1.15);applyTransform();});
    root.querySelector('#knowledge-zoom-out').addEventListener('click',()=>{scale=Math.max(.45,scale/.85);applyTransform();});
    root.querySelector('#knowledge-clear-progress').addEventListener('click',()=>{progress={};saveProgress();updateProgress();renderGraph();renderDetail();renderRoadmap();});
    root.querySelector('#knowledge-continue')?.addEventListener('click',()=>{const detail=panel();detail?.scrollIntoView({behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'});detail?.querySelector('[data-node-progress]')?.focus();});

    svg.addEventListener('wheel',e=>{if(mobileLayout&&!e.ctrlKey)return;e.preventDefault();const point=svgPoint(e),old=scale;scale=Math.max(.45,Math.min(2.2,scale*(e.deltaY<0?1.1:.9)));tx=point.x-(point.x-tx)*(scale/old);ty=point.y-(point.y-ty)*(scale/old);applyTransform();},{passive:false});
    svg.addEventListener('pointerdown',e=>{if(e.target.closest?.('[data-node]')||(mobileLayout&&e.pointerType==='touch'))return;dragging=true;last=svgPoint(e);svg.setPointerCapture(e.pointerId);});
    svg.addEventListener('pointermove',e=>{if(!dragging)return;const point=svgPoint(e);tx+=point.x-last.x;ty+=point.y-last.y;last=point;applyTransform();});
    svg.addEventListener('pointerup',()=>{dragging=false;last=null;});
    svg.addEventListener('pointercancel',()=>{dragging=false;last=null;});
    svg.addEventListener('pointerleave',()=>{dragging=false;last=null;});

    const resizeHandler=()=>{const wasMobile=mobileLayout;setLayout();if(wasMobile!==mobileLayout){scale=1;tx=0;ty=0;renderGraph();applyTransform();}};
    const languageHandler=()=>{setLayout();renderGraph();renderDetail();renderRoadmap();updateProgress();}; window.addEventListener('website-languagechange',languageHandler); window.addEventListener('resize',resizeHandler);
    renderGraph();renderDetail();renderRoadmap();updateProgress();applyTransform();
    return ()=>{window.removeEventListener('website-languagechange',languageHandler);window.removeEventListener('resize',resizeHandler);};
}

function renderCurrentRoute() {
    const root = document.getElementById('app-root');
    if (!root) return;

    switch (currentRoute) {
        case '/zbiory-zadan/':
            root.innerHTML = Pages.ProblemSetsPage();
            bindProblemSetsEvents(root);
            break;
        case '/matematyka/':
            root.innerHTML = Pages.MathPage();
            activeCanvasCleanup = Labs.initIntegralCanvas();
            break;
        case '/fizyka/':
            root.innerHTML = Pages.PhysicsPage();
            activeCanvasCleanup = Labs.initProjectileCanvas();
            break;
        case '/animacje-fizyka/':
            root.innerHTML = Pages.PhysicsAnimationsPage();
            break;
        case '/mapa-wiedzy/':
            root.innerHTML = Pages.KnowledgeMapPage();
            activeCanvasCleanup = initKnowledgeMap(root);
            break;
        case '/o-mnie/':
            root.innerHTML = Pages.AboutPage();
            break;
        case '/kontakt/':
            root.innerHTML = Pages.ContactPage();
            bindContactEvents(root);
            break;
        case '/':
        default:
            root.innerHTML = Pages.HomePage();
            break;
    }

    I18n.apply(root);
    updateRouteMetadata(currentRoute);
    if (currentRoute === '/animacje-fizyka/') {
        activeCanvasCleanup = PhysicsAnimations.init(root);
    }
    renderMathIn(root);
    initScrollAnimations(root);

    root.querySelectorAll('[data-download-pdf]').forEach((btn) => {
        btn.addEventListener('click', () => {
            PdfEngine.download(btn.getAttribute('data-download-pdf'));
        });
    });

    root.querySelectorAll('[data-preview-latex]').forEach((btn) => {
        btn.addEventListener('click', () => {
            PdfEngine.openPreview(btn.getAttribute('data-preview-latex'));
        });
    });

    root.querySelectorAll('[data-lightbox-photo]').forEach((el) => {
        el.addEventListener('click', () => {
            openPhotoLightbox(el.getAttribute('data-lightbox-photo'));
        });
    });
}

function navigateTo(targetRoute, updateHash = true) {
    const normalized = normalizeRoute(targetRoute);
    closeMobileMenu();
    triggerProgressBar();
    updateActiveNavLinks(normalized);

    if (updateHash) {
        try {
            window.history.replaceState(null, '', '#' + normalized);
        } catch (_) {
            window.location.hash = '#' + normalized;
        }
    }

    const root = document.getElementById('app-root');
    if (!root) return;

    if (routeTransitionTimer) {
        clearTimeout(routeTransitionTimer);
        routeTransitionTimer = null;
    }

    const performRender = () => {
        if (typeof activeCanvasCleanup === 'function') {
            activeCanvasCleanup();
            activeCanvasCleanup = null;
        }
        currentRoute = normalized;
        renderCurrentRoute();
        updateActiveNavLinks(normalized);
    };

    if (root.innerHTML.trim() !== '' && normalized !== currentRoute) {
        const currentWrapper = root.firstElementChild;
        if (currentWrapper) {
            currentWrapper.classList.remove('view-enter');
            currentWrapper.classList.add('view-exit');
        }
        routeTransitionTimer = setTimeout(() => {
            performRender();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 170);
    } else {
        performRender();
        if (updateHash) window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

function closeMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-menu-open');
    const iconClose = document.getElementById('icon-menu-close');
    const button = document.getElementById('mobile-menu-btn');
    if (menu) menu.classList.add('hidden');
    if (iconOpen) iconOpen.classList.remove('hidden');
    if (iconClose) iconClose.classList.add('hidden');
    if (button) {
        button.setAttribute('aria-expanded', 'false');
        button.setAttribute('aria-label', I18n.t('Otwórz menu'));
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-menu-open');
    const iconClose = document.getElementById('icon-menu-close');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (!menu) return;
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
        menu.classList.remove('hidden');
        iconOpen.classList.add('hidden');
        iconClose.classList.remove('hidden');
        if (mobileBtn) {
            mobileBtn.setAttribute('aria-expanded', 'true');
            mobileBtn.setAttribute('aria-label', I18n.t('Zamknij menu'));
        }
    } else {
        closeMobileMenu();
    }
}

window.addEventListener('DOMContentLoaded', () => {
    I18n.init();
    Labs.initGlobalScienceCanvas();

    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    document.addEventListener('click', (e) => {
        const routeTrigger = e.target.closest('[data-route]');
        if (routeTrigger) {
            e.preventDefault();
            navigateTo(routeTrigger.getAttribute('data-route'), true);
        }
    });

    const bgBtn = document.getElementById('bg-intensity-btn');
    const bgLabel = document.getElementById('bg-intensity-label');
    if (bgBtn && bgLabel) {
        bgBtn.addEventListener('click', () => {
            if (Labs.bgIntensityMultiplier > 1.1) {
                Labs.bgIntensityMultiplier = 0.72;
                bgLabel.textContent = I18n.t('Subtelne');
                showToast('Tło naukowe: Subtelne', 'Zmniejszono intensywność wzorów i schematów w tle.');
            } else {
                Labs.bgIntensityMultiplier = 1.45;
                bgLabel.textContent = I18n.t('Intensywne');
                showToast('Tło naukowe: Intensywne', 'Zwiększono widoczność obliczeń z analizy wyższej i rysunków fizycznych.');
            }
        });
    }

    window.addEventListener('website-languagechange', () => {
        updateRouteMetadata(currentRoute);
        const bgLabel = document.getElementById('bg-intensity-label');
        if (bgLabel) bgLabel.textContent = I18n.t(Labs.bgIntensityMultiplier > 1.1 ? 'Intensywne' : 'Subtelne');
        const menuButton = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('mobile-menu');
        if (menuButton) {
            menuButton.setAttribute('aria-label', I18n.t(menu && !menu.classList.contains('hidden') ? 'Zamknij menu' : 'Otwórz menu'));
        }
        document.querySelectorAll('.counter-number').forEach((counterEl) => {
            const target = counterEl.getAttribute('data-target');
            const suffix = counterEl.getAttribute('data-suffix') || '';
            counterEl.textContent = `${target}${suffix ? `${suffix.startsWith(' ') ? ' ' : ''}${I18n.t(suffix.trim())}` : ''}`;
        });
        refreshContactSubmission(document.getElementById('contact-form'));
    });

    window.addEventListener('resize', () => {
        updateActiveNavLinks(currentRoute);
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileMenu);

    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('latex-modal');
    const modalDownloadBtn = document.getElementById('modal-download-btn');
    const modalHintBtn = document.getElementById('modal-hint-btn');
    const modalHintBox = document.getElementById('modal-hint-box');

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', PdfEngine.closePreview);
    if (modalHintBtn && modalHintBox) {
        modalHintBtn.addEventListener('click', () => modalHintBox.classList.toggle('hidden'));
    }
    if (modalOverlay) {
        modalOverlay.addEventListener('click', (e) => {
            if (e.target === modalOverlay) PdfEngine.closePreview();
        });
    }
    if (modalDownloadBtn) {
        modalDownloadBtn.addEventListener('click', () => {
            if (PdfEngine.currentModalSetId) PdfEngine.download(PdfEngine.currentModalSetId);
        });
    }

    const lightboxCloseBtn = document.getElementById('lightbox-close-btn');
    const lightboxOverlay = document.getElementById('photo-lightbox');
    if (lightboxCloseBtn) lightboxCloseBtn.addEventListener('click', closePhotoLightbox);
    if (lightboxOverlay) {
        lightboxOverlay.addEventListener('click', (e) => {
            if (e.target === lightboxOverlay) closePhotoLightbox();
        });
    }

    window.addEventListener('hashchange', () => {
        const hashRoute = normalizeRoute(window.location.hash || '/');
        if (hashRoute !== currentRoute) {
            navigateTo(hashRoute, false);
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            PdfEngine.closePreview();
            closePhotoLightbox();
            closeMobileMenu();
            return;
        }

        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

        const routeMap = {
            '1': '/',
            '2': '/zbiory-zadan/',
            '3': '/matematyka/',
            '4': '/fizyka/',
            '5': '/animacje-fizyka/',
            '6': '/mapa-wiedzy/',
            '7': '/o-mnie/',
            '8': '/kontakt/'
        };
        if (routeMap[e.key]) {
            navigateTo(routeMap[e.key], true);
        }
    });

    const initialPath = window.location.hash
        ? normalizeRoute(window.location.hash)
        : normalizeRoute(window.location.pathname);

    navigateTo(initialPath, false);
});