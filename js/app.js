'use strict';

function showToast(title, message) {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'pointer-events-auto card-surface rounded-2xl p-4 border-coral/45 shadow-card-elevated flex items-start gap-3 animate-[pageReveal_0.28s_ease_forwards]';

    const dot = document.createElement('span');
    dot.className = 'w-2.5 h-2.5 rounded-full bg-coral mt-1.5 shrink-0';

    const body = document.createElement('div');
    body.className = 'space-y-0.5 min-w-0 flex-1';

    const heading = document.createElement('div');
    heading.className = 'font-display font-bold text-sm text-ink';
    heading.textContent = title;

    const text = document.createElement('p');
    text.className = 'text-xs text-muted leading-relaxed';
    text.textContent = message;

    body.append(heading, text);
    toast.append(dot, body);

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
    const photos = Array.isArray(DataStore?.galleryPhotos) ? DataStore.galleryPhotos : [];
    const photo = photos.find((p) => p.id === photoId);
    const box = document.getElementById('photo-lightbox');
    if (!photo || !box) return;

    const tagEl = document.getElementById('lightbox-tag');
    if (tagEl) {
        tagEl.textContent = '';
        const tagSpan = document.createElement('span');
        tagSpan.textContent = photo.tag;
        const zoomSpan = document.createElement('span');
        zoomSpan.textContent = 'POWIĘKSZENIE';
        tagEl.append(tagSpan, ' • ', zoomSpan);
    }

    const img = document.getElementById('lightbox-img');
    if (img) {
        img.onerror = () => {
            img.onerror = null;
            img.src = `https://placehold.co/800x600/151516/FF7A59?text=${encodeURIComponent(I18n.t(photo.tag))}`;
        };
        img.src = photo.src;
        img.alt = photo.title;
    }

    const titleEl = document.getElementById('lightbox-title');
    const descEl = document.getElementById('lightbox-desc');
    if (titleEl) titleEl.textContent = photo.title;
    if (descEl) descEl.textContent = photo.description;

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

const VALID_ROUTES = [
    '/',
    '/zbiory-zadan/',
    '/matematyka/',
    '/fizyka/',
    '/animacje-fizyka/',
    '/mapa-wiedzy/',
    '/opinie/',
    '/o-mnie/',
    '/kontakt/'
];

const ROUTE_METADATA = {
    '/': {
        pl: {
            title: 'Korepetycje online z matematyki i fizyki | Kamil Kowalewski',
            description: 'Indywidualne korepetycje online z matematyki i fizyki. Przygotowanie do matury rozszerzonej, olimpiad i studiów. Kamil Kowalewski, AGH Kraków.'
        },
        en: {
            title: 'Online Maths & Physics Tutoring | Kamil Kowalewski',
            description: 'One-to-one online maths and physics tutoring for school exams, Olympiads and university study. Learn with Kamil Kowalewski, AGH Krakow.'
        }
    },
    '/zbiory-zadan/': {
        pl: {
            title: 'Zbiory zadań maturalnych z matematyki i fizyki | Kamil Kowalewski',
            description: 'Autorskie zbiory zadań PDF z matematyki i fizyki rozszerzonej. Ćwicz zagadnienia maturalne, analizę i rozwiązywanie zadań krok po kroku.'
        },
        en: {
            title: 'Maths & Physics Exam Problem Sets | Kamil Kowalewski',
            description: 'Download original PDF problem sets for advanced mathematics and physics. Practise exam topics, calculus and step-by-step problem solving.'
        }
    },
    '/matematyka/': {
        pl: {
            title: 'Matematyka rozszerzona – materiały i wzory | Kamil Kowalewski',
            description: 'Materiały do matematyki rozszerzonej: teoria, wzory i przykłady z analizy, algebry, funkcji, geometrii oraz rachunku prawdopodobieństwa.'
        },
        en: {
            title: 'Advanced Mathematics Resources | Kamil Kowalewski',
            description: 'Study advanced mathematics with concise theory, formulas and examples in calculus, algebra, functions, geometry and probability.'
        }
    },
    '/fizyka/': {
        pl: {
            title: 'Fizyka rozszerzona – materiały i wzory | Kamil Kowalewski',
            description: 'Materiały do fizyki rozszerzonej z mechaniki, termodynamiki, elektryczności, magnetyzmu i fizyki atomowej. Teoria, wzory i przykłady.'
        },
        en: {
            title: 'Advanced Physics Resources | Kamil Kowalewski',
            description: 'Explore advanced physics resources in mechanics, thermodynamics, electricity, magnetism and atomic physics, with theory and worked examples.'
        }
    },
    '/animacje-fizyka/': {
        pl: {
            title: 'Interaktywne animacje i symulacje fizyki | Kamil Kowalewski',
            description: 'Poznaj fizykę przez interaktywne symulacje. Zmieniaj parametry i obserwuj ruch, drgania, fale, obwody oraz zjawiska elektromagnetyczne.'
        },
        en: {
            title: 'Interactive Physics Simulations | Kamil Kowalewski',
            description: 'Explore physics with interactive simulations. Change parameters and observe motion, oscillations, waves, circuits and electromagnetic effects.'
        }
    },
    '/mapa-wiedzy/': {
        pl: {
            title: 'Mapa zagadnień z matematyki i fizyki | Kamil Kowalewski',
            description: 'Interaktywna mapa działów i zagadnień z matematyki oraz fizyki rozszerzonej. Odkrywaj powiązania i planuj naukę.'
        },
        en: {
            title: 'Mathematics & Physics Topic Map | Kamil Kowalewski',
            description: 'An interactive map of advanced mathematics and physics sections. Explore topic relationships and plan your learning path.'
        }
    },
    '/opinie/': {
        pl: {
            title: 'Opinie uczniów i rodziców | Kamil Kowalewski',
            description: 'Sprawdź zweryfikowane opinie uczniów, maturzystów, studentów oraz rodziców po korepetycjach online z matematyki i fizyki.'
        },
        en: {
            title: 'Student & Parent Reviews | Kamil Kowalewski',
            description: 'Read verified reviews from high school students, university learners and parents after online mathematics and physics lessons.'
        }
    },
    '/o-mnie/': {
        pl: {
            title: 'O mnie – korepetycje z matematyki i fizyki | Kamil Kowalewski',
            description: 'Poznaj doświadczenie Kamila Kowalewskiego, studenta AGH i korepetytora matematyki oraz fizyki. Sprawdź opinie, galerię i podejście do nauki.'
        },
        en: {
            title: 'About Kamil – Maths & Physics Tutor | Kamil Kowalewski',
            description: 'Meet Kamil Kowalewski, an AGH student and mathematics and physics tutor. Read student reviews and learn about his teaching approach.'
        }
    },
    '/kontakt/': {
        pl: {
            title: 'Kontakt i terminy korepetycji online | Kamil Kowalewski',
            description: 'Skontaktuj się w sprawie korepetycji online z matematyki lub fizyki. Zapytaj o dostępne terminy, poziom zajęć i przygotowanie do matury.'
        },
        en: {
            title: 'Contact & Online Tutoring Availability | Kamil Kowalewski',
            description: 'Get in touch about online mathematics or physics tutoring. Ask about availability, lesson levels and exam preparation.'
        }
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
        const isActive = linkRoute === route;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
            link.classList.add('text-coral', 'font-semibold');
            link.classList.remove('text-muted', 'hover:text-ink');
            link.setAttribute('aria-current', 'page');
            activeDesktopLink = link;
        } else {
            link.classList.remove('text-coral', 'font-semibold');
            link.classList.add('text-muted', 'hover:text-ink');
            link.removeAttribute('aria-current');
        }
    });

    if (pill) {
        if (activeDesktopLink && activeDesktopLink.offsetWidth > 0) {
            pill.style.width = `${activeDesktopLink.offsetWidth}px`;
            pill.style.height = `${activeDesktopLink.offsetHeight}px`;
            pill.style.transform = `translate(${activeDesktopLink.offsetLeft}px, ${activeDesktopLink.offsetTop}px)`;
            pill.style.opacity = '1';
        } else {
            pill.style.opacity = '0';
        }
    }

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
        const linkRoute = normalizeRoute(link.getAttribute('data-route'));
        const isActive = linkRoute === route;
        link.classList.toggle('is-active', isActive);
        if (isActive) {
            link.classList.add('bg-coral/15', 'text-coral', 'border', 'border-coral/35');
            link.classList.remove('text-ink/85', 'hover:bg-white/5');
            link.setAttribute('aria-current', 'page');
        } else {
            link.classList.remove('bg-coral/15', 'text-coral', 'border', 'border-coral/35');
            link.classList.add('text-ink/85', 'hover:bg-white/5');
            link.removeAttribute('aria-current');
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

function getKnowledgeMapData() {
    if (Array.isArray(window.knowledgeMapNodes) && window.knowledgeMapNodes.length) {
        return window.knowledgeMapNodes;
    }
    if (typeof knowledgeMapNodes !== 'undefined' && Array.isArray(knowledgeMapNodes) && knowledgeMapNodes.length) {
        return knowledgeMapNodes;
    }
    return [];
}

function initKnowledgeMap(root) {
    const nodes = getKnowledgeMapData();
    if (!nodes.length) {
        console.warn('[Mapa wiedzy] Brak danych działów w pliku js/knowledge-map-data.js.');
        return null;
    }

    const mountOptions = {
        onNotify: showToast,
        onPreviewPdf: (pdfId) => PdfEngine.openPreview(pdfId),
        renderMath: renderMathIn
    };

    if (window.SkillTreeEngine && typeof window.SkillTreeEngine.mount === 'function') {
        return window.SkillTreeEngine.mount(root, nodes, mountOptions);
    }

    let cleanupFn = null;
    let cancelled = false;
    const existingScript = document.querySelector('script[src*="skill-tree.js"]');

    const tryMount = () => {
        if (cancelled) return;
        if (window.SkillTreeEngine && typeof window.SkillTreeEngine.mount === 'function') {
            cleanupFn = window.SkillTreeEngine.mount(root, nodes, mountOptions);
        }
    };

    if (existingScript) {
        existingScript.addEventListener('load', tryMount, { once: true });
    } else {
        const script = document.createElement('script');
        script.src = 'js/skill-tree.js';
        script.onload = tryMount;
        script.onerror = () => console.error('[Mapa wiedzy] Nie udało się załadować pliku js/skill-tree.js.');
        document.body.appendChild(script);
    }

    return () => {
        cancelled = true;
        if (typeof cleanupFn === 'function') cleanupFn();
    };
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
        case '/opinie/':
            root.innerHTML = Pages.ReviewsPage();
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
        const nextHash = '#' + normalized;
        if (window.location.hash !== nextHash) {
            try {
                window.history.pushState(null, '', nextHash);
            } catch (_) {
                window.location.hash = nextHash;
            }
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
        if (iconOpen) iconOpen.classList.add('hidden');
        if (iconClose) iconClose.classList.remove('hidden');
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
        updateActiveNavLinks(currentRoute);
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

    if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => updateActiveNavLinks(currentRoute));
    }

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

    const syncFromLocation = () => {
        const nextRoute = window.location.hash
            ? normalizeRoute(window.location.hash)
            : normalizeRoute(window.location.pathname);
        if (nextRoute !== currentRoute) {
            navigateTo(nextRoute, false);
        }
    };

    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            PdfEngine.closePreview();
            closePhotoLightbox();
            closeMobileMenu();
        }
    });

    const initialPath = window.location.hash
        ? normalizeRoute(window.location.hash)
        : normalizeRoute(window.location.pathname);

    navigateTo(initialPath, false);
});