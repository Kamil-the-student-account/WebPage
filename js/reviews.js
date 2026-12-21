'use strict';

const ReviewsModule = {
    items: [
        {
            id: 'rev-ek-01',
            author: 'Mateusz P.',
            category: 'matura',
            rating: 5,
            date: '2026-06-18',
            dateLabel: '18 czerwca 2026',
            featured: true,
            text: 'Zajęcia były merytoryczne, dobrze zorganizowane i bardzo pomocne w przygotowaniu do matury z fizyki. Dzięki nim znacznie lepiej zrozumiałem materiał i czułem się pewniej na egzaminie. Polecam.'
        },
        {
            id: 'rev-ek-02',
            author: 'Wiktor S.',
            category: 'szkola',
            rating: 5,
            date: '2026-06-17',
            dateLabel: '17 czerwca 2026',
            featured: false,
            text: 'Polecam z całego serca. Super podejście, zero stresu i wszystko bardzo dobrze tłumaczone.'
        },
        {
            id: 'rev-ek-03',
            author: 'Konrad W.',
            category: 'matura',
            rating: 4,
            date: '2026-06-12',
            dateLabel: '12 czerwca 2026',
            featured: true,
            text: 'Zdecydowanie polecam korepetycje z Panem Kamilem. To naprawdę dobry nauczyciel który łączy w sobie pasję do fizyki i matematyki z ogromną wiedzą i otwartością na naukowe dygresje co było widać w trakcie zajęć. Wspólnie udało nam się przejść od podstaw fizyki do poziomu matury rozszerzonej w zaledwie 1 rok szkolny co uważam za duży sukces i najlepszy dowód na skuteczność jego metod. Warto podkreślić, że ma bardzo otwarty umysł i chętnie angażuje się w głębsze, naukowe dygresje wykraczające poza podręcznik. To świetna cecha, jeśli szuka się kogoś, kto naprawdę czuje fizykę i o niej chętnie dyskutuje choć wymaga to od ucznia pilnowania tempa lekcji, jeśli zależy nam na przerobieniu konkretnej partii materiału w danym czasie.'
        },
        {
            id: 'rev-ek-04',
            author: 'Zuzia M.',
            category: 'szkola',
            rating: 5,
            date: '2026-06-09',
            dateLabel: '9 czerwca 2026',
            featured: false,
            text: 'Dzięki świetnemu podejściu i ogromnej cierpliwości, skomplikowane tematy stały się w końcu zrozumiałe. Lekcje przebiegają w bezstresowej, przyjaznej atmosferze, a każde zagadnienie jest tłumaczone krok po kroku, aż do skutku. ;))))'
        },
        {
            id: 'rev-ek-05',
            author: 'Bartek K.',
            category: 'matura',
            rating: 5,
            date: '2026-06-09',
            dateLabel: '9 czerwca 2026',
            featured: true,
            text: 'Bardzo polecam. Jego sposób nauczania pomógł mi dobrze przygotować się do matury z fizyki i zdać ją z pozytywnym dla mnie wynikiem. Lekcje były merytoryczne omawialiśmy zarówno teorię, jak i zadania maturalne, które były tłumaczone jasno, zrozumiale i od podstaw. Zajęcia odbywały się w miłej i pozytywnej atmosferze, co sprzyjało nauce.'
        },
        {
            id: 'rev-ek-06',
            author: 'Jan N.',
            category: 'szkola',
            rating: 5,
            date: '2026-06-09',
            dateLabel: '9 czerwca 2026',
            featured: false,
            text: 'Super nauczyciel, bardzo dobrze uczy i tłumaczy. Pomoc Kamila bardzo pomogła mi pozytywnie napisać egzamin ósmoklasisty z matematyki i angielskiego. Polecam ;)'
        },
        {
            id: 'rev-11',
            author: 'Jakub W.',
            category: 'studia',
            rating: 5,
            date: '2026-10-19',
            dateLabel: '19 października 2026',
            featured: false,
            text: 'Ratunek przed pierwszym kolokwium z całek i granic na politechnice. Kamil ogarnia materiał akademicki bez zająknięcia i od razu pokazuje, gdzie najłatwiej się wyłożyć na rachunkach. Zaliczone w pierwszym terminie na 4.5.'
        },
        {
            id: 'rev-10',
            author: 'Magdalena S.',
            category: 'matura',
            rating: 5,
            date: '2026-07-11',
            dateLabel: '11 lipca 2026',
            featured: false,
            text: 'Syn pisał w maju maturę rozszerzoną z matematyki i osiągnął 88%, choć jeszcze jesienią próbne arkusze wychodziły w okolicach 45%. Świetny kontakt, punktualność i bardzo spokojne podejście, które zdjęło z syna mnóstwo stresu przed egzaminem.'
        },
        {
            id: 'rev-07',
            author: 'Michał T.',
            category: 'studia',
            rating: 5,
            date: '2026-01-28',
            dateLabel: '28 stycznia 2026',
            featured: false,
            text: 'Całki krzywoliniowe i powierzchniowe wytłumaczone krok po kroku na prostych przykładach geometrycznych. W dwie godziny zrozumiałem więcej niż przez pół semestru na ćwiczeniach.'
        },
        {
            id: 'rev-06',
            author: 'Karolina D.',
            category: 'szkola',
            rating: 5,
            date: '2025-11-12',
            dateLabel: '12 listopada 2025',
            featured: false,
            text: 'Trafiłam do Kamila z dużymi zaległościami z trygonometrii i wielomianów po zmianie szkoły. Po dwóch miesiącach regularnych zajęć wyszłam na mocną czwórkę ze sprawdzianów i przestałam bać się tablicy.'
        },
        {
            id: 'rev-05',
            author: 'Piotr L.',
            category: 'szkola',
            rating: 5,
            date: '2025-09-21',
            dateLabel: '21 września 2025',
            featured: false,
            text: 'Bardzo konkretna współpraca. Od pierwszych zajęć widać było plan działania i dobre przygotowanie merytoryczne. Syn sam pilnuje terminów lekcji i chętnie rozwiązuje zadania domowe.'
        },
        {
            id: 'rev-04',
            author: 'Wiktoria G.',
            category: 'matura',
            rating: 5,
            date: '2025-07-09',
            dateLabel: '9 lipca 2025',
            featured: false,
            text: '92% z matematyki rozszerzonej i dostałam się na wymarzony kierunek w Krakowie! Kamil ma ogromną cierpliwość i potrafi pokazać dwa albo trzy sposoby rozwiązania tego samego zadania, żeby wybrać najwygodniejszy.'
        },
        {
            id: 'rev-03',
            author: 'Szymon R.',
            category: 'matura',
            rating: 5,
            date: '2025-04-03',
            dateLabel: '3 kwietnia 2025',
            featured: false,
            text: 'Wspólne przygotowania pod kątem konkursu AGH i matury rozszerzonej z fizyki dały mi mega dużo. Zadania o podwyższonym stopniu trudności przestały mnie paraliżować.'
        },
        {
            id: 'rev-02',
            author: 'Aleksandra B.',
            category: 'szkola',
            rating: 5,
            date: '2024-12-14',
            dateLabel: '14 grudnia 2024',
            featured: false,
            text: 'Super podejście do ucznia i bardzo czytelne notatki z tablicy, do których można wrócić przed kartkówką. Polecam każdemu, kto chce faktycznie zrozumieć matematykę, a nie tylko zdać.'
        },
        {
            id: 'rev-01',
            author: 'Mateusz H.',
            category: 'studia',
            rating: 5,
            date: '2024-10-22',
            dateLabel: '22 października 2024',
            featured: false,
            text: 'Szybka, konkretna pomoc przy szeregach i granicach funkcji. Zero lania wody, od razu przechodzimy do zadań i wyłapujemy błędy w zapisie.'
        }
    ],

    getAverageRating() {
        if (!this.items.length) return '5.0';
        const sum = this.items.reduce((acc, item) => acc + (Number(item.rating) || 5), 0);
        return (sum / this.items.length).toFixed(1);
    },

    renderStars(count = 5) {
        const filled = Math.max(0, Math.min(5, Math.round(count)));
        const empty = 5 - filled;
        return `<span class="inline-flex items-center gap-0.5 text-sm" aria-label="Ocena ${filled} na 5"><span class="text-coral">${'★'.repeat(filled)}</span>${empty ? `<span class="text-muted/40">${'★'.repeat(empty)}</span>` : ''}</span>`;
    },

    renderCard(review) {
        return `
      <article data-review-card data-review-category="${review.category}" class="card-surface rounded-2xl p-6 flex flex-col justify-between gap-4 border border-white/10">
        <div class="space-y-3">
          <div class="flex items-center justify-between gap-2">
            ${this.renderStars(review.rating)}
          </div>
          <p class="text-sm text-ink/90 leading-relaxed">„${review.text}”</p>
        </div>

        <div class="pt-3 border-t border-white/[0.08] flex items-center justify-between gap-2">
          <div class="font-display font-bold text-sm text-ink">${review.author}</div>
          <time datetime="${review.date}" class="text-[11px] font-mono text-muted shrink-0">
            ${review.dateLabel}
          </time>
        </div>
      </article>
    `;
    },

    renderSummaryWidget() {
        const highlighted = this.items.filter((r) => r.featured).slice(0, 3);
        const avg = this.getAverageRating();
        return `
      <div class="space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Zweryfikowane wrażenia • Średnia ${avg} / 5</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Opinie uczniów i rodziców</h2>
          </div>
          <a href="#/opinie/" data-route="/opinie/" class="inline-flex items-center gap-2 text-xs font-mono text-coral hover:text-coralHover transition-colors">
            <span>Zobacz wszystkie opinie (${this.items.length})</span>
            <span>→</span>
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
          ${highlighted.map((rev) => this.renderCard(rev)).join('')}
        </div>
      </div>
    `;
    },

    renderPage() {
        const avg = this.getAverageRating();
        const filters = [
            { id: 'all', label: `Wszystkie (${this.items.length})` },
            { id: 'matura', label: 'Matura i konkursy' },
            { id: 'studia', label: 'Studia' },
            { id: 'szkola', label: 'E8 i szkoła średnia' }
        ];

        return `
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10">
        <header class="space-y-4 max-w-3xl stagger-item">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/opinie/ • ŚREDNIA ${avg} / 5 • RELACJE UCZNIÓW (2024–2026)</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
            Opinie uczniów i <span class="text-coral">rodziców</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed">
            Relacje uczniów, studentów i rodziców, z którymi pracowałem nad maturą z matematyki i fizyki, egzaminem ósmoklasisty oraz przedmiotami akademickimi.
          </p>
        </header>

        <div class="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtruj opinie">
          ${filters.map((f, idx) => `
            <button
              type="button"
              data-review-filter="${f.id}"
              aria-pressed="${idx === 0 ? 'true' : 'false'}"
              class="review-filter-btn px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer ${idx === 0 ? 'bg-coral text-obsidian font-semibold' : 'glass-inset text-muted hover:text-ink hover:border-coral/40'}"
            >
              ${f.label}
            </button>
          `).join('')}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${this.items.map((rev) => this.renderCard(rev)).join('')}
        </div>

        <div class="card-surface rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-coral/30">
          <div class="space-y-1.5">
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Chcesz dołączyć do grona uczniów?</span>
            <h2 class="font-display font-bold text-xl sm:text-2xl text-ink">Umów pierwsze zajęcia online</h2>
            <p class="text-sm text-muted">Sprawdź wolne terminy i opisz krótko, nad czym chcesz popracować.</p>
          </div>
          <a href="#/kontakt/" data-route="/kontakt/" class="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-semibold text-sm transition-all">
            <span>Przejdź do kontaktu</span>
            <span>→</span>
          </a>
        </div>
      </div>
    `;
    }
};

if (!window.__reviewsFilterBound) {
    window.__reviewsFilterBound = true;
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-review-filter]');
        if (!btn) return;
        const filter = btn.getAttribute('data-review-filter');

        document.querySelectorAll('[data-review-filter]').forEach((b) => {
            const active = b === btn;
            b.setAttribute('aria-pressed', String(active));
            b.className = active
                ? 'review-filter-btn px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer bg-coral text-obsidian font-semibold'
                : 'review-filter-btn px-4 py-2 rounded-xl text-xs font-mono transition-all cursor-pointer glass-inset text-muted hover:text-ink hover:border-coral/40';
        });

        document.querySelectorAll('[data-review-card]').forEach((card) => {
            const match = filter === 'all' || card.getAttribute('data-review-category') === filter;
            card.classList.toggle('hidden', !match);
        });
    });
}