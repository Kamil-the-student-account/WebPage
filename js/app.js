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
    document.getElementById('lightbox-tag').textContent = `${photo.tag} • POWIĘKSZENIE`;
    const img = document.getElementById('lightbox-img');
    img.onerror = () => {
        img.onerror = null;
        img.src = `https://placehold.co/800x600/151516/FF7A59?text=${encodeURIComponent(photo.tag)}`;
    };
    img.src = photo.src;
    img.alt = photo.title;
    document.getElementById('lightbox-title').textContent = photo.title;
    document.getElementById('lightbox-desc').textContent = photo.description;
    box.classList.remove('hidden');
    box.classList.add('flex');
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
            counterEl.textContent = `${currentVal}${suffix}`;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    });
}

const VALID_ROUTES = ['/', '/zbiory-zadan/', '/matematyka/', '/fizyka/', '/o-mnie/', '/kontakt/'];
let currentRoute = '/';
let activeCanvasCleanup = null;
let routeTransitionTimer = null;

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
    root.querySelectorAll('.filter-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            root.querySelectorAll('.filter-btn').forEach((b) => {
                b.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-medium card-surface text-muted hover:text-ink transition-all cursor-pointer';
            });
            btn.className = 'filter-btn px-4 py-2 rounded-xl text-xs sm:text-sm font-medium bg-coral text-obsidian font-semibold transition-all cursor-pointer';

            root.querySelectorAll('.problem-card').forEach((card) => {
                const cat = card.getAttribute('data-category');
                if (filter === 'all' || cat === filter) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });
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

            const submitBtn = root.querySelector('#contact-submit-btn');
            const submitText = root.querySelector('#contact-submit-text');

            const summary = [
                `Dzień dobry Panie Kamilu,`,
                `chciałbym/chciałabym umówić korepetycje online.`,
                `• Imię: ${name}`,
                `• E-mail zwrotny: ${email}`,
                contact ? `• Telefon / komunikator: ${contact}` : null,
                `• Przedmiot: ${subject}`,
                `• Poziom: ${level}`,
                `• Preferowany termin: ${slot}`,
                notes ? `• Wiadomość: ${notes}` : null
            ].filter(Boolean).join('\n');

            submitBtn.disabled = true;
            submitBtn.classList.add('opacity-75', 'cursor-wait');
            submitText.textContent = 'Wysyłanie wiadomości na e-mail...';

            const box = root.querySelector('#contact-summary-box');
            const statusBadge = root.querySelector('#contact-status-badge');
            const pre = root.querySelector('#contact-summary-text');
            const mailtoLink = root.querySelector('#mailto-direct-link');
            const smsLink = root.querySelector('#sms-direct-link');

            const mailSubject = `[Korepetycje] ${subject} (${level}) — ${name}`;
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
                        _replyto: email,
                        Imie: name,
                        Email_zwrotny: email,
                        Telefon_lub_komunikator: contact || 'Nie podano',
                        Przedmiot: subject,
                        Poziom: level,
                        Preferowany_termin: slot,
                        Wiadomosc: notes
                    })
                });

                if (!response.ok) throw new Error('Błąd odpowiedzi serwera pocztowego');

                statusBadge.textContent = '✓ Wysłano na kowalewski.kamil.korepetycje@gmail.com';
                box.classList.remove('hidden');
                form.reset();

                showToast(
                    'Wiadomość została wysłana!',
                    'Twoje zgłoszenie trafiło na adres kowalewski.kamil.korepetycje@gmail.com.'
                );
            } catch (_) {
                statusBadge.textContent = '⚠ Tryb awaryjny — wyślij przez swój program pocztowy lub SMS';
                box.classList.remove('hidden');

                showToast(
                    'Użyj przycisku mailto: lub SMS poniżej',
                    'Przygotowałem gotową wiadomość do wysłania jednym kliknięciem.'
                );
            } finally {
                submitBtn.disabled = false;
                submitBtn.classList.remove('opacity-75', 'cursor-wait');
                submitText.textContent = 'Wyślij wiadomość na e-mail';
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
    if (menu) menu.classList.add('hidden');
    if (iconOpen) iconOpen.classList.remove('hidden');
    if (iconClose) iconClose.classList.add('hidden');
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const iconOpen = document.getElementById('icon-menu-open');
    const iconClose = document.getElementById('icon-menu-close');
    if (!menu) return;
    const isHidden = menu.classList.contains('hidden');
    if (isHidden) {
        menu.classList.remove('hidden');
        iconOpen.classList.add('hidden');
        iconClose.classList.remove('hidden');
    } else {
        closeMobileMenu();
    }
}

window.addEventListener('DOMContentLoaded', () => {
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
                bgLabel.textContent = 'Subtelne';
                showToast('Tło naukowe: Subtelne', 'Zmniejszono intensywność wzorów i schematów w tle.');
            } else {
                Labs.bgIntensityMultiplier = 1.45;
                bgLabel.textContent = 'Intensywne';
                showToast('Tło naukowe: Intensywne', 'Zwiększono widoczność obliczeń z analizy wyższej i rysunków fizycznych.');
            }
        });
    }

    window.addEventListener('resize', () => {
        updateActiveNavLinks(currentRoute);
    });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    if (mobileBtn) mobileBtn.addEventListener('click', toggleMobileMenu);

    const modalCloseBtn = document.getElementById('modal-close-btn');
    const modalOverlay = document.getElementById('latex-modal');
    const modalDownloadBtn = document.getElementById('modal-download-btn');

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', PdfEngine.closePreview);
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
            '5': '/o-mnie/',
            '6': '/kontakt/'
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