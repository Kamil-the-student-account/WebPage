'use strict';

const Pages = {
    renderPdfDownloadsBlock(items, kicker, heading) {
        const list = Array.isArray(items) ? items : [];
        if (!list.length) return '';

        return `
      <section class="reveal-item space-y-6">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">${kicker}</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">${heading}</h2>
          </div>
          <span class="text-xs font-mono text-muted">Katalog /zadania/ (${list.length} plików PDF)</span>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${list.map((item) => {
            const safeHref = typeof PdfEngine !== 'undefined'
                ? PdfEngine.resolveUrl(item.file)
                : encodeURI(item.file);
            const fileNameOnly = item.file.split('/').pop();
            return `
              <a
                href="${safeHref}"
                download="${fileNameOnly}"
                class="card-surface card-interactive rounded-2xl p-4 flex items-center justify-between gap-3 group"
              >
                <div class="min-w-0 space-y-1">
                  <div class="font-display font-bold text-sm text-ink group-hover:text-coral transition-colors truncate">
                    ${item.title}
                  </div>
                  <div class="text-[11px] font-mono text-muted truncate">
                    ${fileNameOnly}
                  </div>
                </div>
                <span class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-coral/15 border border-coral/35 text-xs font-mono text-coral group-hover:bg-coral group-hover:text-obsidian transition-colors">
                  <span>PDF</span>
                  <span>↓</span>
                </span>
              </a>
            `;
        }).join('')}
        </div>
      </section>
    `;
    },

    HomePage() {
        const sets = Array.isArray(DataStore.problemSets) ? DataStore.problemSets : [];
        const highlightedSets = [sets[0], sets[1]].filter(Boolean);

        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16 sm:space-y-24">
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div class="lg:col-span-7 space-y-6 stagger-item" style="animation-delay: 40ms;">
            <div class="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-inset border border-coral/35 text-xs font-mono text-coral">
              <span class="w-2 h-2 rounded-full bg-coral animate-ping"></span>
              <span>KOREPETYCJE ONLINE • MATEMATYKA & FIZYKA</span>
            </div>

            <h1 class="font-display font-extrabold text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] tracking-tight text-ink">
              Matematyka i fizyka <span class="text-coral">bez stresu</span> – od podstaw po olimpiady.
            </h1>

            <p class="text-base sm:text-lg text-muted leading-relaxed max-w-2xl">
              Cześć, nazywam się <strong class="text-ink font-semibold">Kamil Karol Kowalewski</strong>. Studiuję <strong class="text-ink font-medium">Informatykę Stosowaną na WFiIS AGH</strong> w Krakowie, działam w sekcji olimpijskiej SKM i od 4 lat pomagam uczniom oraz studentom zrozumieć nauki ścisłe na głębokim, intuicyjnym poziomie.
            </p>

            <div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <a href="/kontakt/" data-route="/kontakt/" class="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-semibold text-sm sm:text-base transition-all shadow-coral-glow active:scale-[0.98]">
                <span>Umów lekcję próbną</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </a>
              <a href="/zbiory-zadan/" data-route="/zbiory-zadan/" class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl card-surface text-ink font-medium text-sm sm:text-base hover:text-coral transition-all">
                <span>Darmowe zbiory zadań (PDF)</span>
              </a>
            </div>

            ${highlightedSets.length ? `
              <div class="space-y-2.5">
                ${highlightedSets.map((set) => `
                  <div class="card-surface rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 border-white/10">
                    <div class="space-y-0.5 min-w-0">
                      <div class="flex items-center gap-2 flex-wrap">
                        <span class="text-[11px] font-mono uppercase tracking-wider text-coral">Nowy zbiór LaTeX</span>
                        <span class="text-[11px] font-mono text-muted">• ${set.tasksCount} <span>zadań</span></span>
                      </div>
                      <div class="font-display font-bold text-sm sm:text-base text-ink truncate">${set.title}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <button type="button" data-preview-latex="${set.id}" class="px-3 py-2 rounded-xl glass-inset hover:border-coral/45 text-xs font-mono text-ink transition-all cursor-pointer">
                        Podgląd
                      </button>
                      <button type="button" data-download-pdf="${set.id}" class="px-3.5 py-2 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-semibold text-xs transition-all cursor-pointer">
                        Pobierz PDF
                      </button>
                    </div>
                  </div>
                `).join('')}
              </div>
            ` : ''}
          </div>

          <div class="lg:col-span-5 stagger-item" style="animation-delay: 140ms;">
            <div class="card-surface rounded-3xl p-4 sm:p-5 space-y-4 relative overflow-hidden">
              <div data-lightbox-photo="photo-me" class="group relative rounded-2xl overflow-hidden aspect-[4/4] bg-[#0F0F10] cursor-pointer border border-white/10">
                <img
                  src="/img/kamil-kowalewski-korepetytor.jpg"
                  fetchpriority="high"
                  alt="Kamil Karol Kowalewski – korepetytor matematyki i fizyki"
                  onerror="this.onerror=null;this.src='https://placehold.co/600x600/151516/FF7A59?text=Kamil+Kowalewski';"
                  class="w-full h-full object-cover object-center photo-card-img"
                />
                <div class="absolute inset-0 bg-gradient-to-t from-[#0C0C0D] via-[#0C0C0D]/20 to-transparent opacity-85"></div>
                <div class="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2">
                  <div>
                    <span class="inline-block px-2.5 py-0.5 rounded-md bg-coral text-obsidian font-mono font-semibold text-[11px]">
                      2× Laureat • 4× Finalista
                    </span>
                    <p class="font-display font-bold text-base text-ink mt-1.5">Kamil Karol Kowalewski</p>
                    <p class="text-xs font-mono text-muted">WFiIS AGH Kraków • Sekcja Olimpijska SKM</p>
                  </div>
                  <span class="px-2.5 py-1.5 rounded-lg glass-inset text-[11px] font-mono text-ink/90 group-hover:border-coral/50 transition-colors">
                    Powiększ ↗
                  </span>
                </div>
              </div>

              <div class="grid grid-cols-3 gap-2.5 text-center">
                <div class="p-3 rounded-xl glass-inset">
                  <div class="font-display font-bold text-lg sm:text-xl text-coral">
                    <span class="counter-number" data-target="4" data-suffix=" lata">4 lata</span>
                  </div>
                  <div class="text-[11px] font-mono text-muted mt-0.5">doświadczenia</div>
                </div>
                <div class="p-3 rounded-xl glass-inset">
                  <div class="font-display font-bold text-lg sm:text-xl text-ink">
                    <span class="counter-number" data-target="100" data-suffix="+">100+</span>
                  </div>
                  <div class="text-[11px] font-mono text-muted mt-0.5">uczniów</div>
                </div>
                <div class="p-3 rounded-xl glass-inset">
                  <div class="font-display font-bold text-lg sm:text-xl text-coral">100%</div>
                  <div class="text-[11px] font-mono text-muted mt-0.5">zajęcia online</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="reveal-item space-y-5">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Skuteczność potwierdzona wynikami</span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Mediana wyników moich podopiecznych</h2>
            </div>
            <span class="text-xs font-mono text-muted">Dane z egzaminów CKE (E8 & Matura)</span>
          </div>

          <div class="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="card-surface rounded-2xl p-5 space-y-1.5">
              <span class="text-xs font-mono text-muted">Egzamin ósmoklasisty</span>
              <div class="font-display font-extrabold text-3xl sm:text-4xl text-coral">
                <span class="counter-number" data-target="95" data-suffix="%">95%</span>
              </div>
              <p class="text-xs text-muted">Matematyka (mediana)</p>
            </div>
            <div class="card-surface rounded-2xl p-5 space-y-1.5">
              <span class="text-xs font-mono text-muted">Matura Podstawowa</span>
              <div class="font-display font-extrabold text-3xl sm:text-4xl text-ink">
                <span class="counter-number" data-target="90" data-suffix="%">90%</span>
              </div>
              <p class="text-xs text-muted">Matematyka (mediana)</p>
            </div>
            <div class="card-surface rounded-2xl p-5 space-y-1.5">
              <span class="text-xs font-mono text-muted">Matura Rozszerzona</span>
              <div class="font-display font-extrabold text-3xl sm:text-4xl text-coral">
                <span class="counter-number" data-target="87" data-suffix="%">87%</span>
              </div>
              <p class="text-xs text-muted">Fizyka (mediana)</p>
            </div>
            <div class="card-surface rounded-2xl p-5 space-y-1.5">
              <span class="text-xs font-mono text-muted">Matura Rozszerzona</span>
              <div class="font-display font-extrabold text-3xl sm:text-4xl text-ink">
                <span class="counter-number" data-target="85" data-suffix="%">85%</span>
              </div>
              <p class="text-xs text-muted">Matematyka (mediana)</p>
            </div>
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Nawigacja po serwisie</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Skróty do wszystkich sekcji</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${Components.ShortcutCard({
            route: '/zbiory-zadan/',
            label: '/zbiory-zadan/',
            title: 'Zbiory zadań (PDF)',
            description: 'Autorskie zestawy zadań składane w systemie LaTeX z analizy matematycznej (całki powierzchniowe, krzywoliniowe, podstawianie, granice) oraz matury PR i linki do arkusze.pl.',
            footer: `${sets.length} zbiorów gotowych do pobrania • PDF`
        })}
            ${Components.ShortcutCard({
            route: '/matematyka/',
            label: '/matematyka/',
            title: 'Materiały z matematyki',
            description: 'Interaktywne laboratorium całki oznaczonej i sum Riemanna oraz kompendium wzorów od E8 po analizę na studiach.',
            footer: 'Symulacja całki + wzory KaTeX'
        })}
            ${Components.ShortcutCard({
            route: '/fizyka/',
            label: '/fizyka/',
            title: 'Materiały z fizyki',
            description: 'Symulator rzutu ukośnego z wektorami prędkości dla Ziemi, Księżyca i Marsa oraz najważniejsze prawa fizyki.',
            footer: 'Symulator balistyczny + kompendium'
        })}
            ${Components.ShortcutCard({
            route: '/opinie/',
            label: '/opinie/',
            title: 'Opinie uczniów i rodziców',
            description: 'Zweryfikowane wrażenia maturzystów, uczniów szkoły podstawowej, studentów oraz rodziców po wspólnych zajęciach online.',
            footer: 'Średnia 5.0 / 5 • Wyniki i relacje'
        })}
            ${Components.ShortcutCard({
            route: '/o-mnie/',
            label: '/o-mnie/',
            title: 'O mnie i doświadczenie',
            description: 'Moja droga od VIII LO w Katowicach i olimpiad przedmiotowych po Informatykę Stosowaną na AGH, galeria i oś czasu.',
            footer: 'Biografia • Galeria • Oś czasu'
        })}
            ${Components.ShortcutCard({
            route: '/kontakt/',
            label: '/kontakt/ • Cennik i rezerwacja',
            title: 'Kontakt, cennik (100 zł / 60 min) i wolne terminy',
            description: 'Wyślij wiadomość bezpośrednio na mój e-mail kowalewski.kamil.korepetycje@gmail.com, sprawdź zasady współpracy online i zarezerwuj termin.',
            footer: 'Formularz bezpośredni + szybki kontakt telefoniczny',
            highlight: true
        })}
          </div>
        </section>

        <section class="reveal-item">
          ${typeof ReviewsModule !== 'undefined' && typeof ReviewsModule.renderSummaryWidget === 'function'
            ? ReviewsModule.renderSummaryWidget()
            : Components.ReviewsSection()}
        </section>
      </div>
    `;
    },

    ProblemSetsPage() {
        const sets = Array.isArray(DataStore.problemSets) ? DataStore.problemSets : [];
        const categories = [
            {
                id: 'analiza',
                number: '01',
                title: 'Analiza matematyczna',
                description: 'Autorskie zestawy z całek, metod całkowania i granic dla studentów.'
            },
            {
                id: 'matura-mat',
                number: '02',
                title: 'Matura rozszerzona – matematyka',
                description: 'Zadania maturalne z algebry, geometrii, trygonometrii i kombinatoryki.'
            },
            {
                id: 'matura-fiz',
                number: '03',
                title: 'Matura rozszerzona – fizyka',
                description: 'Zbiory z mechaniki, ruchu, grawitacji i pozostałych działów fizyki.'
            }
        ].map((category) => ({
            ...category,
            sets: sets.filter((set) => set.category === category.id)
        }));
        const totalTasks = sets.reduce((total, set) => total + (Number(set.tasksCount) || 0), 0);

        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-10 sm:space-y-14">
        <header class="problem-sets-hero stagger-item">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/zbiory-zadan/ • SKŁAD LATEX & ARKUSZE CKE</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight mt-4">
            Autorskie zbiory zadań <span class="text-coral">(PDF)</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed mt-4">
            Wszystkie arkusze przygotowuję osobiście w systemie <span class="font-mono text-ink">LaTeX</span> – w tym 4 obszerne zbiory po 100 zadań z analizy matematycznej (Wrzesień 2026) oraz zestawy maturalne. Poniżej znajdziesz też bezpośrednie odnośniki do oficjalnych arkuszy na <a href="https://arkusze.pl/" target="_blank" rel="noopener noreferrer" class="text-coral underline hover:text-coralHover">arkusze.pl</a>.
          </p>
          <div class="problem-sets-summary" aria-label="Podsumowanie zbiorów">
            <div class="problem-sets-stat">
              <span class="problem-sets-stat-value">${sets.length}</span>
              <span class="problem-sets-stat-label">zestawów PDF</span>
            </div>
            <div class="problem-sets-stat">
              <span class="problem-sets-stat-value">${totalTasks}</span>
              <span class="problem-sets-stat-label">zadań do przećwiczenia</span>
            </div>
            <div class="problem-sets-stat">
              <span class="problem-sets-stat-value">LaTeX</span>
              <span class="problem-sets-stat-label">autorski skład</span>
            </div>
          </div>
        </header>

        <div class="problem-filter-panel stagger-item">
          <div class="problem-filter-intro">
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Wybierz zakres</span>
            <span class="text-xs text-muted">Każdy zestaw możesz podejrzeć lub pobrać.</span>
          </div>
          <div class="problem-filter-list" role="group" aria-label="Filtruj zbiory zadań">
            <button type="button" data-filter="all" aria-pressed="true" class="filter-btn problem-filter-btn">
              <span>Wszystkie zbiory</span><span class="problem-filter-count">${sets.length}</span>
            </button>
            ${categories.map((category) => `
              <button type="button" data-filter="${category.id}" aria-pressed="false" class="filter-btn problem-filter-btn">
                <span>${category.title}</span><span class="problem-filter-count">${category.sets.length}</span>
              </button>
            `).join('')}
          </div>
        </div>

        ${categories.map((category) => {
            const taskCount = category.sets.reduce((total, set) => total + (Number(set.tasksCount) || 0), 0);
            return `
          <section class="problem-category reveal-item" data-category-section="${category.id}" aria-labelledby="problem-category-${category.id}">
            <header class="problem-category-heading">
              <div class="problem-category-title-group">
                <span class="problem-category-number">${category.number}</span>
                <div>
                  <h2 id="problem-category-${category.id}" class="font-display font-bold text-xl sm:text-2xl text-ink">${category.title}</h2>
                  <p class="text-sm text-muted mt-1">${category.description}</p>
                </div>
              </div>
              <span class="problem-category-count"><span>Zbiory</span><strong>${category.sets.length}</strong><span aria-hidden="true">·</span><span>Zadań</span><strong>${taskCount}</strong></span>
            </header>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              ${category.sets.map((set, idx) => Components.ProblemSetCard(set, idx)).join('')}
            </div>
          </section>
        `;
        }).join('')}

        <section class="reveal-item space-y-6 pt-4">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Zewnętrzne bazy arkuszy</span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Oficjalne arkusze CKE (arkusze.pl) i olimpiady</h2>
            </div>
            <span class="text-xs font-mono text-muted">Otwierają się w nowej karcie</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            ${(DataStore.externalResources || []).map((res) => Components.ExternalResourceCard(res)).join('')}
          </div>
        </section>

        <div class="reveal-item card-surface rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-coral/30">
          <div class="space-y-2 max-w-2xl">
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Dedykowane materiały dla uczniów</span>
            <h3 class="font-display font-bold text-xl sm:text-2xl text-ink">Potrzebujesz zbioru pod konkretny dział lub kolokwium?</h3>
            <p class="text-sm text-muted leading-relaxed">
              W ramach współpracy przygotowuję spersonalizowane zestawy zadań w LaTeX-u dopasowane dokładnie do Twoich braków, wymarzonego kierunku studiów lub konkretnego egzaminu.
            </p>
          </div>
          <a href="/kontakt/" data-route="/kontakt/" class="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-semibold text-sm transition-all">
            <span>Zapytaj o współpracę</span>
            <span>→</span>
          </a>
        </div>
      </div>
    `;
    },

    MathPage() {
        const mathLinks = (DataStore.externalResources || []).filter(
            (r) => r.category === 'matura-mat' || r.category === 'e8' || r.id === 'om-mimuw'
        );

        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
        <div class="space-y-4 max-w-3xl stagger-item" style="animation-delay: 40ms;">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/matematyka/ • ANALIZA & KOMPENDIUM</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
            Materiały z <span class="text-coral">matematyki</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed">
            Zrozumienie matematyki zaczyna się tam, gdzie wzór przestaje być ciągiem znaczków, a staje się obrazem geometrycznym. Przetestuj poniższe laboratorium całki oznaczonej i sprawdź kluczowe twierdzenia.
          </p>
        </div>

        ${Pages.renderPdfDownloadsBlock(
            DataStore.pdfFiles?.math,
            'Zbiory PDF z matematyki',
            'Pobierz arkusze PDF z katalogu /zadania/'
        )}

        <section class="stagger-item card-surface rounded-3xl p-5 sm:p-8 space-y-6" style="animation-delay: 110ms;">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Interaktywne laboratorium • Analiza I</span>
              <h2 class="font-display font-bold text-xl sm:text-2xl text-ink mt-1">
                Całka oznaczona $\\int_{a}^{b} f(x)\\,dx$ i sumy całkowe Riemanna
              </h2>
            </div>
            <div class="flex flex-wrap items-center gap-3 font-mono text-xs">
              <div class="px-3.5 py-2 rounded-xl glass-inset">
                <span class="text-muted">Całka dokładna: </span>
                <span id="integral-result-display" class="text-coral font-bold">3.000</span>
              </div>
              <div class="px-3.5 py-2 rounded-xl glass-inset">
                <span class="text-muted">Suma Riemanna ($n$): </span>
                <span id="riemann-result-display" class="text-ink font-bold">2.992</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-4 space-y-5">
              <div class="space-y-2">
                <label class="block text-xs font-mono uppercase tracking-wider text-muted">1. Wybierz funkcję podcałkową $f(x)$</label>
                <div class="flex flex-col gap-2">
                  <button type="button" data-fn="quad" class="fn-btn text-left px-4 py-2.5 rounded-xl bg-coral text-obsidian font-mono text-xs sm:text-sm font-semibold transition-all cursor-pointer">
                    f(x) = 0.5x² + 0.5
                  </button>
                  <button type="button" data-fn="sin" class="fn-btn text-left px-4 py-2.5 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs sm:text-sm transition-all cursor-pointer">
                    f(x) = sin(x) + 1.5
                  </button>
                  <button type="button" data-fn="gauss" class="fn-btn text-left px-4 py-2.5 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs sm:text-sm transition-all cursor-pointer">
                    f(x) = 2.5·exp(-x²/2)
                  </button>
                </div>
              </div>

              <div class="space-y-3 p-4 rounded-2xl glass-inset">
                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-muted">Dolna granica $a$:</span>
                    <span id="integral-a-val" class="text-coral font-semibold">-1.0</span>
                  </div>
                  <input id="integral-a-slider" type="range" min="-3.5" max="3.5" step="0.1" value="-1.0" />
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-muted">Górna granica $b$:</span>
                    <span id="integral-b-val" class="text-coral font-semibold">2.0</span>
                  </div>
                  <input id="integral-b-slider" type="range" min="-3.5" max="3.5" step="0.1" value="2.0" />
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-muted">Liczba prostokątów $n$:</span>
                    <span id="integral-n-val" class="text-ink font-semibold">14</span>
                  </div>
                  <input id="integral-n-slider" type="range" min="2" max="60" step="1" value="14" />
                </div>
              </div>
            </div>

            <div class="lg:col-span-8">
              <div class="relative w-full h-72 sm:h-80 rounded-2xl glass-inset overflow-hidden border border-white/10">
                <canvas id="integral-canvas" class="w-full h-full block"></canvas>
              </div>
              <p class="text-xs text-muted mt-2.5 font-mono">
                Zwiększaj $n \\to \\infty$, aby zaobserwować zbieżność sumy pól prostokątów do wartości całki oznaczonej.
              </p>
            </div>
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Karta wzorów i pojęć</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Kluczowe działy matematyki</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${(DataStore.mathCompendium || []).map((topic) => Components.FormulaTopicCard(topic)).join('')}
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Arkusze i zadania zewnętrzne</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Arkusze CKE i Olimpiada Matematyczna</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${mathLinks.map((res) => Components.ExternalResourceCard(res)).join('')}
          </div>
        </section>
      </div>
    `;
    },

    PhysicsPage() {
        const physicsLinks = (DataStore.externalResources || []).filter(
            (r) => r.category === 'matura-fiz' || r.id === 'diament-agh'
        );

        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-14">
        <div class="space-y-4 max-w-3xl stagger-item" style="animation-delay: 40ms;">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/fizyka/ • MECHANIKA & POLA FIZYCZNE</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
            Materiały z <span class="text-coral">fizyki</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed">
            Fizyka nie polega na wkuwaniu dziesiątek wzorów, lecz na umiejętności rozpisania sił, zasad zachowania i symetrii układu. Sprawdź symulator rzutu ukośnego z rozkładem wektorów prędkości.
          </p>
        </div>

        ${Pages.renderPdfDownloadsBlock(
            DataStore.pdfFiles?.physics,
            'Zbiory PDF z fizyki',
            'Pobierz arkusze PDF z katalogu /zadania/'
        )}

        <section class="stagger-item card-surface rounded-3xl p-5 sm:p-8 space-y-6" style="animation-delay: 110ms;">
          <div class="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Symulator kinematyki 2D • Rozkład wektorów</span>
              <h2 class="font-display font-bold text-xl sm:text-2xl text-ink mt-1">
                Rzut ukośny w jednorodnym polu grawitacyjnym
              </h2>
            </div>
            <div class="flex flex-wrap items-center gap-2.5 font-mono text-xs">
              <div class="px-3 py-2 rounded-xl glass-inset">
                <span class="text-muted">Zasięg $Z$: </span>
                <span id="proj-range" class="text-coral font-bold">79.9 m</span>
              </div>
              <div class="px-3 py-2 rounded-xl glass-inset">
                <span class="text-muted">Wysokość $H_{\\max}$: </span>
                <span id="proj-height" class="text-ink font-bold">20.0 m</span>
              </div>
              <div class="px-3 py-2 rounded-xl glass-inset">
                <span class="text-muted">Czas lotu $t_c$: </span>
                <span id="proj-time" class="text-ink font-bold">4.04 s</span>
              </div>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-4 space-y-4">
              <div class="p-4 rounded-2xl glass-inset space-y-4">
                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-muted">Kąt wyrzutu $\\alpha$:</span>
                    <span id="proj-angle-val" class="text-coral font-semibold">45°</span>
                  </div>
                  <input id="proj-angle-slider" type="range" min="10" max="85" step="1" value="45" />
                </div>

                <div>
                  <div class="flex justify-between text-xs font-mono mb-1.5">
                    <span class="text-muted">Prędkość początkowa $v_0$:</span>
                    <span id="proj-v0-val" class="text-coral font-semibold">28 m/s</span>
                  </div>
                  <input id="proj-v0-slider" type="range" min="10" max="50" step="1" value="28" />
                </div>

                <div class="space-y-1.5">
                  <span class="block text-xs font-mono text-muted">Przyspieszenie grawitacyjne $g$:</span>
                  <div class="grid grid-cols-3 gap-2">
                    <button type="button" data-g="9.81" class="grav-btn px-2.5 py-2 rounded-xl bg-coral text-obsidian font-mono text-xs font-semibold cursor-pointer">
                      Ziemia 9.81
                    </button>
                    <button type="button" data-g="1.62" class="grav-btn px-2.5 py-2 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs cursor-pointer">
                      Księżyc 1.62
                    </button>
                    <button type="button" data-g="3.72" class="grav-btn px-2.5 py-2 rounded-xl glass-inset text-ink hover:border-coral/40 font-mono text-xs cursor-pointer">
                      Mars 3.72
                    </button>
                  </div>
                </div>
              </div>

              <div class="flex items-center justify-between gap-3">
                <div class="flex items-center gap-3 text-[11px] font-mono text-muted">
                  <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[#38BDF8] inline-block"></i>$v_x$</span>
                  <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-[#34D399] inline-block"></i>$v_y$</span>
                  <span class="inline-flex items-center gap-1"><i class="w-2 h-2 rounded-full bg-coral inline-block"></i>$\\vec{v}$</span>
                </div>
                <button id="proj-replay-btn" type="button" class="px-3.5 py-2 rounded-xl glass-inset hover:border-coral/50 text-xs font-mono text-coral transition-all cursor-pointer">
                  ↻ Powtórz rzut
                </button>
              </div>
            </div>

            <div class="lg:col-span-8">
              <div class="relative w-full h-72 sm:h-80 rounded-2xl glass-inset overflow-hidden border border-white/10">
                <canvas id="projectile-canvas" class="w-full h-full block"></canvas>
              </div>
              <p class="text-xs text-muted mt-2.5 font-mono">
                Składowa pozioma $v_x = v_0\\cos\\alpha$ pozostaje stała, natomiast $v_y(t) = v_0\\sin\\alpha - gt$ zmienia się liniowo.
              </p>
            </div>
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Kompendium maturalne i akademickie</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Główne działy fizyki</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            ${(DataStore.physicsCompendium || []).map((topic) => Components.FormulaTopicCard(topic)).join('')}
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Arkusze i olimpiady z fizyki</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Oficjalne arkusze CKE i Diamentowy Indeks AGH</h2>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${physicsLinks.map((res) => Components.ExternalResourceCard(res)).join('')}
          </div>
        </section>
      </div>
    `;
    },

    PhysicsAnimationsPage() {
        const range = (id, label, min, max, step, value, unit) => `
          <label class="simulation-control" for="${id}">
            <span class="simulation-control-heading">
              <span>${label}</span>
              <output id="${id}-value" aria-live="polite">${value}${unit}</output>
            </span>
            <input id="${id}" type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${value}" />
          </label>
        `;

        const readout = (label, id) => `
          <div class="simulation-readout">
            <span>${label}</span>
            <output id="${id}">—</output>
          </div>
        `;

        const card = (title, description, id, controls, outputs, formula) => `
          <article class="simulation-card card-surface rounded-2xl p-4 sm:p-5 space-y-4">
            <div>
              <h3 class="font-display font-bold text-lg text-ink">${title}</h3>
              <p class="text-sm text-muted leading-relaxed mt-1">${description}</p>
            </div>
            <div class="grid grid-cols-1 xl:grid-cols-[minmax(12rem,0.8fr)_minmax(0,1.2fr)] gap-4 items-stretch">
              <div class="simulation-controls">${controls}</div>
              <div class="min-w-0">
                <div class="simulation-canvas-wrap">
                  <canvas data-simulation="${id}" role="img" aria-label="${title}"></canvas>
                </div>
                <div class="simulation-readouts">${outputs}</div>
              </div>
            </div>
            <p class="text-xs font-mono text-muted border-t border-white/[0.08] pt-3">${formula}</p>
          </article>
        `;

        const categories = [
            {
                id: 'dynamics',
                n: '01',
                title: 'Dynamika',
                lead: 'Ruch i siły',
                cards: [
                    card(
                        'Rzut ukośny',
                        'Tor bez oporu w jednorodnym polu grawitacyjnym.',
                        'projectile',
                        range('sim-launch-angle', 'Kąt wyrzutu α', 15, 75, 1, 45, '°') +
                        range('sim-launch-speed', 'Prędkość początkowa v₀', 8, 32, 1, 20, ' m/s') +
                        range('sim-launch-gravity', 'Przyspieszenie g', 2, 15, 0.1, 9.8, ' m/s²'),
                        readout('Zasięg', 'sim-projectile-range') +
                        readout('Wysokość maks.', 'sim-projectile-height') +
                        readout('Czas lotu', 'sim-projectile-time') +
                        readout('Prędkość pozioma vx', 'sim-projectile-vx') +
                        readout('Prędkość pionowa vy', 'sim-projectile-vy') +
                        readout('Przyspieszenie ay', 'sim-projectile-ay'),
                        'x = v₀ cos(α)t, y = v₀ sin(α)t − gt²/2'
                    ),
                    card(
                        'Równia pochyła',
                        'Składowe ciężaru i tarcie wyznaczają przyspieszenie.',
                        'incline',
                        range('sim-incline-angle', 'Kąt nachylenia α', 5, 60, 1, 30, '°') +
                        range('sim-incline-friction', 'Współczynnik tarcia μ', 0, 0.8, 0.01, 0.2, '') +
                        range('sim-incline-mass', 'Masa klocka m', 1, 20, 0.5, 5, ' kg'),
                        readout('Przyspieszenie', 'sim-incline-acceleration') +
                        readout('Siła nacisku N', 'sim-incline-normal') +
                        readout('Siła tarcia', 'sim-incline-friction-force'),
                        'a = max(0, g(sin α − μ cos α)), N = mg cos α'
                    ),
                    card(
                        'Układ dwóch ciał',
                        'Oddziaływanie dwóch mas przez środkową siłę sprężynową.',
                        'two-body',
                        range('sim-two-mass1', 'Masa 1 m₁', 1, 10, 0.5, 4, ' kg') +
                        range('sim-two-mass2', 'Masa 2 m₂', 1, 10, 0.5, 6, ' kg') +
                        range('sim-two-force', 'Siła F', 1, 30, 1, 12, ' N'),
                        readout('Przyspieszenie m₁', 'sim-two-a1') +
                        readout('Przyspieszenie m₂', 'sim-two-a2') +
                        readout('Siła w układzie', 'sim-two-force-out'),
                        'a₁ = F/m₁, a₂ = F/m₂'
                    )
                ]
            },
            {
                id: 'rigid',
                n: '02',
                title: 'Bryła sztywna',
                lead: 'Moment i obrót',
                cards: [
                    card(
                        'Moment siły',
                        'Wypadkowa momentów zależy od ramienia i kąta działania siły.',
                        'torque',
                        range('sim-torque-force', 'Siła F', 1, 50, 1, 20, ' N') +
                        range('sim-torque-arm', 'Ramię r', 0.1, 2, 0.1, 0.8, ' m') +
                        range('sim-torque-angle', 'Kąt φ', 0, 90, 1, 60, '°'),
                        readout('Moment M', 'sim-torque-value') +
                        readout('Wypadkowa siła', 'sim-torque-force-out') +
                        readout('Kierunek', 'sim-torque-direction'),
                        'M = rF sin φ'
                    ),
                    card(
                        'Moment bezwładności',
                        'Porównanie tarczy i pręta o tej samej masie i wymiarze.',
                        'inertia',
                        range('sim-inertia-mass', 'Masa m', 0.5, 10, 0.5, 2, ' kg') +
                        range('sim-inertia-radius', 'Promień R', 0.1, 1, 0.1, 0.5, ' m'),
                        readout('I tarczy', 'sim-inertia-disk') +
                        readout('I pręta', 'sim-inertia-rod') +
                        readout('Współczynnik', 'sim-inertia-factor'),
                        'I_tarczy = ½mR², I_pręta = 1/12 mL²'
                    ),
                    card(
                        'Wahadło matematyczne',
                        'Małe wychylenie, bez tłumienia i przyspieszenia g.',
                        'pendulum',
                        range('sim-pendulum-length', 'Długość L', 0.2, 3, 0.1, 1, ' m') +
                        range('sim-pendulum-angle', 'Amplituda α', 1, 30, 1, 12, '°') +
                        range('sim-pendulum-gravity', 'Grawitacja g', 2, 15, 0.1, 9.81, ' m/s²'),
                        readout('Okres T', 'sim-pendulum-period') +
                        readout('Częstość f', 'sim-pendulum-frequency') +
                        readout('Energia', 'sim-pendulum-energy'),
                        'T ≈ 2π√(L/g), model małych wychyleń'
                    )
                ]
            },
            {
                id: 'thermodynamics',
                n: '03',
                title: 'Termodynamika',
                lead: 'Gaz i ciepło',
                cards: [
                    card(
                        'Gaz doskonały',
                        'Zależność p–V dla stałej ilości substancji.',
                        'gas',
                        range('sim-gas-temperature', 'Temperatura T', 150, 600, 5, 300, ' K') +
                        range('sim-gas-volume', 'Objętość V', 5, 30, 0.5, 15, ' L'),
                        readout('Ciśnienie p', 'sim-gas-pressure') +
                        readout('Ilość n', 'sim-gas-amount') +
                        readout('Iloczyn pV', 'sim-gas-pv'),
                        'pV = nRT, n = 0,010 mol'
                    ),
                    card(
                        'Wymiana ciepła',
                        'Dwie części wody dążą do równowagi bez strat ciepła.',
                        'heat',
                        range('sim-heat-hot-temperature', 'Temperatura ciepłej T₁', 50, 100, 1, 80, ' °C') +
                        range('sim-heat-cold-temperature', 'Temperatura chłodnej T₂', 0, 40, 1, 20, ' °C') +
                        range('sim-heat-hot-mass', 'Masa ciepłej m₁', 0.25, 2, 0.05, 1, ' kg'),
                        readout('Temperatura równowagi', 'sim-heat-equilibrium') +
                        readout('Ciepło oddane', 'sim-heat-energy') +
                        readout('Przyrost chłodnej', 'sim-heat-cold-rise'),
                        'Tᵣ = (m₁T₁+m₂T₂)/(m₁+m₂), c = 4186 J/(kg·K)'
                    ),
                    card(
                        'Cykl Carnota',
                        'Porównanie sprawności cyklu silnikowego między zbiornikami.',
                        'carnot',
                        range('sim-carnot-hot', 'Temperatura ciepła Tₙ', 400, 900, 10, 600, ' K') +
                        range('sim-carnot-cold', 'Temperatura zimna T_z', 200, 400, 10, 300, ' K'),
                        readout('Sprawność η', 'sim-carnot-efficiency') +
                        readout('Strata temperatury', 'sim-carnot-tempdrop') +
                        readout('Praca idealna/kg', 'sim-carnot-work'),
                        'η = 1 − T_z/Tₙ (górna granica, cykl odwracalny)'
                    )
                ]
            },
            {
                id: 'gravitation',
                n: '04',
                title: 'Grawitacja',
                lead: 'Orbity i pola',
                cards: [
                    card(
                        'Orbita kołowa',
                        'Satelitarny ruch w przybliżeniu punktowej masy centralnej.',
                        'orbit',
                        range('sim-orbit-radius', 'Promień orbity r', 100, 1000, 10, 500, ' km') +
                        range('sim-orbit-mass', 'Masa planety M', 0.1, 10, 0.1, 1, ' M⊕'),
                        readout('Prędkość kołowa', 'sim-orbit-speed') +
                        readout('Okres', 'sim-orbit-period') +
                        readout('Względem Ziemi', 'sim-orbit-relative'),
                        'v = √(GM/r), T = 2πr/v'
                    ),
                    card(
                        'Prędkość ucieczki',
                        'Minimalna prędkość w modelu bez oporu i rotacji.',
                        'escape',
                        range('sim-escape-radius', 'Promień planety R', 0.5, 10, 0.1, 1, ' R⊕') +
                        range('sim-escape-mass', 'Masa planety M', 0.1, 10, 0.1, 1, ' M⊕'),
                        readout('Prędkość ucieczki', 'sim-escape-speed') +
                        readout('Energia/kg', 'sim-escape-energy') +
                        readout('Względem Ziemi', 'sim-escape-earth'),
                        'vₑ = √(2GM/R)'
                    ),
                    card(
                        'II prawo Keplera',
                        'Promień zakreśla równe powierzchnie w równych czasach.',
                        'kepler',
                        range('sim-kepler-eccentricity', 'Mimośród e', 0, 0.8, 0.05, 0.3, '') +
                        range('sim-kepler-semi', 'Półoś wielka a', 0.5, 3, 0.1, 1, ' AU'),
                        readout('Okres T', 'sim-kepler-period') +
                        readout('Stała pól', 'sim-kepler-areas') +
                        readout('Odległość', 'sim-kepler-distance'),
                        'T² ∝ a³; model ilustruje prawo pól'
                    )
                ]
            },
            {
                id: 'magnetism',
                n: '05',
                title: 'Magnetyzm',
                lead: 'Ładunek i indukcja',
                cards: [
                    card(
                        'Ładunek w polu B',
                        'Cząstka porusza się prostopadle do jednorodnego pola.',
                        'magnetic',
                        range('sim-magnetic-field', 'Indukcja B', 1, 12, 0.5, 4, ' mT') +
                        range('sim-magnetic-speed', 'Szybkość v', 50, 500, 10, 200, ' km/s'),
                        readout('Promień r', 'sim-magnetic-radius') +
                        readout('Okres T', 'sim-magnetic-period') +
                        readout('Cząstka', 'sim-magnetic-particle'),
                        'r = mv/(|q|B), T = 2πm/(|q|B)'
                    ),
                    card(
                        'Prosty solenoid',
                        'Pole wewnątrz idealnego, długiego solenoidu.',
                        'solenoid',
                        range('sim-solenoid-turns', 'Zwoje na metr n', 100, 3000, 100, 1000, ' 1/m') +
                        range('sim-solenoid-current', 'Prąd I', 0.1, 10, 0.1, 2, ' A'),
                        readout('Indukcja B', 'sim-solenoid-field') +
                        readout('Strumień rel.', 'sim-solenoid-flux') +
                        readout('Moc Amp.', 'sim-solenoid-amphere'),
                        'B = μ₀nI'
                    ),
                    card(
                        'Indukcja Faradaya',
                        'Prędkość zmiany strumienia indukuje SEM.',
                        'induction',
                        range('sim-induction-area', 'Powierzchnia A', 0.01, 1, 0.01, 0.2, ' m²') +
                        range('sim-induction-field', 'dB/dt', 0.1, 10, 0.1, 2, ' T/s') +
                        range('sim-induction-turns', 'Liczba zwojów N', 1, 100, 1, 20, ''),
                        readout('SEM', 'sim-induction-emf') +
                        readout('Strumień', 'sim-induction-flux') +
                        readout('Zwrot', 'sim-induction-direction'),
                        'ℰ = −N dΦ/dt'
                    )
                ]
            },
            {
                id: 'electrostatics',
                n: '06',
                title: 'Elektrostatyka',
                lead: 'Ładunki i pola',
                cards: [
                    card(
                        'Siła dwóch ładunków',
                        'Prawo Coulomba dla dwóch punktowych ładunków.',
                        'coulomb',
                        range('sim-coulomb-q1', 'Ładunek q₁', -5, 5, 0.1, 2, ' μC') +
                        range('sim-coulomb-q2', 'Ładunek q₂', -5, 5, 0.1, 1, ' μC') +
                        range('sim-coulomb-distance', 'Odległość r', 0.1, 2, 0.1, 0.5, ' m'),
                        readout('Siła F', 'sim-coulomb-force') +
                        readout('Oddziaływanie', 'sim-coulomb-kind') +
                        readout('Potencjał', 'sim-coulomb-potential'),
                        'F = k|q₁q₂|/r²'
                    ),
                    card(
                        'Płaski kondensator',
                        'Jednorodne przybliżenie pola między dwiema płytkami.',
                        'capacitor',
                        range('sim-capacitor-area', 'Powierzchnia A', 0.01, 0.5, 0.01, 0.1, ' m²') +
                        range('sim-capacitor-distance', 'Odległość d', 0.001, 0.02, 0.001, 0.005, ' m') +
                        range('sim-capacitor-voltage', 'Napięcie U', 1, 100, 1, 12, ' V'),
                        readout('Pojemność C', 'sim-capacitor-c') +
                        readout('Ładunek Q', 'sim-capacitor-q') +
                        readout('Pole E', 'sim-capacitor-field'),
                        'C = ε₀A/d, Q = CU, E = U/d'
                    ),
                    card(
                        'Dipol elektryczny',
                        'Potencjał i składowe pola dwóch przeciwnych ładunków.',
                        'dipole',
                        range('sim-dipole-charge', 'Ładunek ±q', 0.1, 5, 0.1, 1, ' μC') +
                        range('sim-dipole-separation', 'Rozstaw d', 0.1, 1, 0.05, 0.4, ' m') +
                        range('sim-dipole-position', 'Pozycja x', 0.1, 2, 0.1, 0.8, ' m'),
                        readout('Moment p', 'sim-dipole-moment') +
                        readout('Potencjał', 'sim-dipole-potential') +
                        readout('Pole osiowe', 'sim-dipole-field'),
                        'p = qd, V ≈ kp/r²; E ≈ 2kp/r³'
                    )
                ]
            },
            {
                id: 'current',
                n: '07',
                title: 'Prąd',
                lead: 'Obwody elektryczne',
                cards: [
                    card(
                        'Prawo Ohma',
                        'Napięcie, prąd i moc opornika w obwodzie prostym.',
                        'circuit',
                        range('sim-circuit-voltage', 'Napięcie U', 1, 24, 0.5, 9, ' V') +
                        range('sim-circuit-resistance', 'Opór R', 2, 100, 1, 18, ' Ω'),
                        readout('Natężenie I', 'sim-circuit-current') +
                        readout('Moc P', 'sim-circuit-power') +
                        readout('Ładunek w 1 s', 'sim-circuit-charge'),
                        'I = U/R, P = UI'
                    ),
                    card(
                        'Szereg / równolegle',
                        'Porównanie zastępczego oporu dwóch rezystorów.',
                        'series',
                        range('sim-series-r1', 'R₁', 1, 100, 1, 20, ' Ω') +
                        range('sim-series-r2', 'R₂', 1, 100, 1, 30, ' Ω') +
                        range('sim-series-mode', 'Tryb', 0, 1, 1, 0, ''),
                        readout('R szeregowe', 'sim-series-rs') +
                        readout('R równoległe', 'sim-series-rp') +
                        readout('Wybrany R', 'sim-series-selected'),
                        'R_s = R₁+R₂, 1/R_p=1/R₁+1/R₂'
                    ),
                    card(
                        'Ładowanie RC',
                        'Ładowanie kondensatora przez opornik od źródła stałego.',
                        'rc',
                        range('sim-rc-resistance', 'Opór R', 100, 10000, 100, 1000, ' Ω') +
                        range('sim-rc-capacitance', 'Pojemność C', 1, 100, 1, 10, ' μF') +
                        range('sim-rc-voltage', 'Napięcie U', 1, 12, 0.5, 5, ' V'),
                        readout('Stała τ', 'sim-rc-tau') +
                        readout('Po 1τ', 'sim-rc-one') +
                        readout('Po 5τ', 'sim-rc-five'),
                        'U_C(t)=U(1−e⁻ᵗ⁄ᵗᵃᵘ), τ=RC'
                    )
                ]
            },
            {
                id: 'atomic',
                n: '08',
                title: 'Fizyka atomowa',
                lead: 'Poziomy i fotony',
                cards: [
                    card(
                        'Poziomy wodoru',
                        'Poziomy energii i przejście elektronowe w modelu Bohra.',
                        'bohr',
                        range('sim-bohr-n1', 'Poziom końcowy n₁', 1, 5, 1, 2, '') +
                        range('sim-bohr-n2', 'Poziom początkowy n₂', 2, 6, 1, 3, ''),
                        readout('Energia fotonu', 'sim-bohr-energy') +
                        readout('Długość fali', 'sim-bohr-wavelength') +
                        readout('Seria', 'sim-bohr-series'),
                        'E = 13,6 eV(1/n₁²−1/n₂²)'
                    ),
                    card(
                        'Efekt fotoelektryczny',
                        'Energia kinetyczna fotoelektronu zależy od częstotliwości.',
                        'photoelectric',
                        range('sim-photo-frequency', 'Częstotliwość f', 3, 12, 0.1, 7, ' ×10¹⁴ Hz') +
                        range('sim-photo-work', 'Praca wyjścia W', 1, 5, 0.1, 2.3, ' eV'),
                        readout('Energia fotonu', 'sim-photo-photon') +
                        readout('Kinetyczna', 'sim-photo-k') +
                        readout('Próg', 'sim-photo-threshold'),
                        'K = hf − W, emisja gdy hf > W'
                    ),
                    card(
                        'Rozpraszanie Rutherforda',
                        'Kąt rozpraszania maleje przy większym parametrze zderzenia.',
                        'rutherford',
                        range('sim-rutherford-impact', 'Parametr zderzenia b', 0.1, 2, 0.1, 0.8, ' fm') +
                        range('sim-rutherford-energy', 'Energia cząstki', 1, 20, 1, 5, ' MeV'),
                        readout('Kąt', 'sim-rutherford-angle') +
                        readout('Trafienia', 'sim-rutherford-hit') +
                        readout('Model', 'sim-rutherford-model'),
                        'Ilustracja jakościowa: większe b → mniejsze odchylenie'
                    )
                ]
            },
            {
                id: 'nuclear',
                n: '09',
                title: 'Fizyka jądrowa',
                lead: 'Rozpad i wiązanie',
                cards: [
                    card(
                        'Krzywa rozpadu',
                        'Rozpad wykładniczy z ustaloną liczbą początkową jąder.',
                        'decay',
                        range('sim-decay-half', 'Czas połowiczny T½', 1, 20, 1, 5, ' s') +
                        range('sim-decay-time', 'Czas t', 0, 100, 1, 20, ' s') +
                        range('sim-decay-n0', 'N₀', 100, 10000, 100, 1000, ''),
                        readout('Pozostałe jądra', 'sim-decay-n') +
                        readout('Aktywność', 'sim-decay-rate') +
                        readout('Rozpadło', 'sim-decay-decayed'),
                        'N(t)=N₀ 2⁻ᵗ⁄ᵀ½'
                    ),
                    card(
                        'Energia wiązania',
                        'Energia wiązania na nukleon według przybliżenia półempirycznego.',
                        'binding',
                        range('sim-binding-a', 'Liczba nukleonów A', 2, 240, 1, 56, '') +
                        range('sim-binding-z', 'Liczba protonów Z', 1, 110, 1, 26, ''),
                        readout('Energia wiązania', 'sim-binding-energy') +
                        readout('Na nukleon', 'sim-binding-per') +
                        readout('Defekt', 'sim-binding-defect'),
                        'Model półempiryczny Bethego-Weizsäckera'
                    ),
                    card(
                        'Detektor połowicznego czasu',
                        'Prosty detektor zlicza rozpad z losowością jakościową.',
                        'detector',
                        range('sim-detector-half', 'T½', 1, 10, 0.5, 4, ' s') +
                        range('sim-detector-sample', 'Próba', 100, 5000, 100, 1000, ''),
                        readout('Zliczenia/s', 'sim-detector-count') +
                        readout('Okno', 'sim-detector-window') +
                        readout('λ', 'sim-detector-lambda'),
                        'N(t)=N₀e⁻λt, λ=ln2/T½'
                    )
                ]
            },
            {
                id: 'waves',
                n: '10',
                title: 'Fale',
                lead: 'Drgania i propagacja',
                cards: [
                    card(
                        'Masa na sprężynie',
                        'Harmoniczny oscylator bez tłumienia i wymuszenia.',
                        'oscillator',
                        range('sim-spring-mass', 'Masa m', 0.2, 5, 0.1, 1, ' kg') +
                        range('sim-spring-constant', 'Stała sprężyny k', 2, 30, 1, 12, ' N/m') +
                        range('sim-spring-amplitude', 'Amplituda A', 0.05, 0.5, 0.01, 0.25, ' m'),
                        readout('Okres T', 'sim-oscillator-period') +
                        readout('Częstość f', 'sim-oscillator-frequency') +
                        readout('Energia E', 'sim-oscillator-energy'),
                        'T = 2π√(m/k), E = ½kA²'
                    ),
                    card(
                        'Interferencja fal',
                        'Suma wychyleń dwóch źródeł w fazie.',
                        'wave',
                        range('sim-wave-frequency', 'Częstotliwość f', 0.5, 3, 0.1, 1.5, ' Hz') +
                        range('sim-wave-spacing', 'Odległość źródeł d', 0.5, 2.5, 0.1, 1.2, ' m'),
                        readout('Długość fali λ', 'sim-wave-wavelength') +
                        readout('Częstotliwość', 'sim-wave-frequency-readout') +
                        readout('Prędkość v', 'sim-wave-speed'),
                        'y₁+y₂, v = 1,5 m/s, λ=v/f'
                    ),
                    card(
                        'Fala stojąca',
                        'Przyrost częstotliwości od pierwszego do wyższych harmoników.',
                        'standing',
                        range('sim-standing-length', 'Długość struny L', 0.2, 2, 0.1, 1, ' m') +
                        range('sim-standing-speed', 'Prędkość fali v', 50, 500, 10, 200, ' m/s') +
                        range('sim-standing-mode', 'Tryb n', 1, 5, 1, 3, ''),
                        readout('Częstość fn', 'sim-standing-frequency') +
                        readout('Węzły', 'sim-standing-nodes') +
                        readout('Długość fali', 'sim-standing-wavelength'),
                        'fₙ = nv/(2L), λₙ = 2L/n'
                    )
                ]
            }
        ];

        return `
      <div class="view-enter physics-lab-page max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <header class="max-w-3xl space-y-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/animacje-fizyka/ • FIZYKA INTERAKTYWNA</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
            Fizyka w <span class="text-coral">ruchu</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed">
            Zmieniaj parametry i obserwuj, jak zmienia się model. Każda symulacja pokazuje wielkości obliczone z podanych zależności; to dydaktyczne modele, a nie pomiary rzeczywistych układów.
          </p>
          <p class="text-xs font-mono text-muted">
            Animacje zatrzymują się poza ekranem. Przy włączonej opcji ograniczenia ruchu rysunki pozostają statyczne, ale reagują na zmianę parametrów.
          </p>
        </header>

        <nav class="physics-category-nav" aria-label="Kategorie animacji">
          <div role="tablist" aria-label="Kategoria fizyki">
            ${categories.map((cat, i) => `
              <button
                type="button"
                role="tab"
                id="tab-${cat.id}"
                aria-controls="panel-${cat.id}"
                aria-selected="${i === 0 ? 'true' : 'false'}"
                tabindex="${i === 0 ? '0' : '-1'}"
                data-category="${cat.id}"
                class="physics-category-tab ${i === 0 ? 'is-active' : ''}"
              >
                <span>${cat.n}</span>${cat.title}
              </button>
            `).join('')}
          </div>
        </nav>

        ${categories.map((cat, i) => `
          <section
            id="panel-${cat.id}"
            role="tabpanel"
            aria-labelledby="tab-${cat.id}"
            data-category-panel="${cat.id}"
            ${i ? 'hidden' : ''}
            class="physics-category-panel space-y-5"
          >
            <div class="simulation-section-heading">
              <div>
                <span class="text-xs font-mono uppercase tracking-wider text-coral">${cat.n} • ${cat.title.toUpperCase()}</span>
                <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">${cat.lead}</h2>
              </div>
              <span class="physics-count">3 symulacje</span>
            </div>
            <div class="grid grid-cols-1 gap-5">
              ${cat.cards.join('')}
            </div>
          </section>
        `).join('')}
      </div>
    `;
    },

    KnowledgeMapPage() {
        return `
      <div class="view-enter knowledge-map-page max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-7">
        <header class="knowledge-map-header">
          <div class="space-y-3">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
              <span>/mapa-wiedzy/ • MATEMATYKA & FIZYKA</span>
            </div>
            <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
              Mapa <span class="text-coral">wiedzy</span>
            </h1>
            <p class="text-base text-muted leading-relaxed max-w-3xl">
              Przeglądaj zależności między działami. Kliknij dział, aby otworzyć listę zagadnień oraz zobaczyć jego powiązania i zasoby do nauki.
            </p>
          </div>
          <div class="knowledge-legend card-surface">
            <span><i class="math"></i>Matematyka</span>
            <span><i class="physics"></i>Fizyka</span>
            <span><i class="cross"></i>Połączenie międzydziałowe</span>
          </div>
        </header>

        <section class="knowledge-toolbar card-surface" aria-label="Narzędzia mapy">
          <label class="knowledge-search">
            <span aria-hidden="true">🔎</span>
            <input id="knowledge-search" type="search" placeholder="Szukaj tematu" autocomplete="off" />
          </label>
          <div class="knowledge-filters" role="group" aria-label="Filtruj dziedzinę">
            <button type="button" data-map-filter="all" class="is-active">Wszystko</button>
            <button type="button" data-map-filter="math">Matematyka</button>
            <button type="button" data-map-filter="physics">Fizyka</button>
          </div>
          <div class="knowledge-map-actions" role="group" aria-label="Kontrola widoku">
            <button type="button" id="knowledge-zoom-out" class="knowledge-zoom" aria-label="Pomniejsz">−</button>
            <button type="button" id="knowledge-zoom-in" class="knowledge-zoom" aria-label="Powiększ">+</button>
            <button type="button" id="knowledge-reset" class="knowledge-reset">↺ Resetuj widok</button>
          </div>
        </section>

        <section class="knowledge-layout">
          <div class="knowledge-graph-card card-surface">
            <svg id="knowledge-svg" viewBox="0 0 1240 840" role="application" aria-label="Interaktywna mapa zależności matematyki i fizyki">
              <defs>
                <pattern id="knowledge-grid" width="28" height="28" patternUnits="userSpaceOnUse">
                  <circle cx="2" cy="2" r="1" fill="#aab4ca" fill-opacity=".12"></circle>
                </pattern>
                <radialGradient id="knowledge-math-node" cx="30%" cy="24%" r="85%">
                  <stop stop-color="#294366"></stop>
                  <stop offset="1" stop-color="#111923"></stop>
                </radialGradient>
                <radialGradient id="knowledge-physics-node" cx="30%" cy="24%" r="85%">
                  <stop stop-color="#593c32"></stop>
                  <stop offset="1" stop-color="#1b1515"></stop>
                </radialGradient>
                <marker id="knowledge-arrow" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
                  <path d="M0,0 L0,7 L8,3.5 z" fill="#8992a4"></path>
                </marker>
                <marker id="knowledge-arrow-highlight" markerWidth="9" markerHeight="9" refX="7" refY="3.5" orient="auto">
                  <path d="M0,0 L0,7 L8,3.5 z" fill="#ff9d72"></path>
                </marker>
              </defs>
              <g id="knowledge-transform">
                <rect class="knowledge-canvas-grid" x="0" y="0" width="1240" height="840" fill="url(#knowledge-grid)"></rect>
                <g class="knowledge-bands" aria-hidden="true">
                  <rect x="24" y="36" width="640" height="768" rx="28"></rect>
                  <rect x="680" y="36" width="540" height="768" rx="28"></rect>
                  <text x="52" y="72">MATEMATYKA</text>
                  <text x="708" y="72">FIZYKA</text>
                </g>
                <g id="knowledge-edges"></g>
                <g id="knowledge-nodes"></g>
              </g>
            </svg>
          </div>

          <aside id="knowledge-detail" class="knowledge-detail card-surface" aria-live="polite"></aside>
        </section>

        <section class="knowledge-companion grid grid-cols-1 lg:grid-cols-12 gap-5">
          <div class="lg:col-span-9 card-surface knowledge-roadmap-card">
            <div class="knowledge-section-heading">
              <div>
                <span>Spersonalizowany plan</span>
                <h2>Ścieżka nauki</h2>
              </div>
              <button type="button" id="knowledge-clear-progress">Wyczyść postęp</button>
            </div>
            <div id="knowledge-roadmap" class="knowledge-roadmap"></div>
          </div>

          <div class="lg:col-span-3 card-surface knowledge-progress-card">
            <div class="knowledge-section-heading">
              <div>
                <span>Postęp</span>
                <h2>Twój roadmap</h2>
              </div>
            </div>
            <div class="knowledge-progress-summary">
              <svg viewBox="0 0 64 64" aria-hidden="true">
                <circle cx="32" cy="32" r="28" class="ring-track"></circle>
                <circle id="knowledge-progress-ring" cx="32" cy="32" r="28" class="ring-value"></circle>
              </svg>
              <div>
                <strong id="knowledge-progress-pct">0%</strong>
                <span><b id="knowledge-progress-count">0/0</b> działów ukończono</span>
              </div>
            </div>
            <div class="knowledge-next">
              <span>Następny krok</span>
              <p id="knowledge-next-step"></p>
            </div>
            <button id="knowledge-continue" class="knowledge-continue" type="button">Kontynuuj naukę</button>
          </div>
        </section>
      </div>
    `;
    },

    ReviewsPage() {
        if (typeof ReviewsModule !== 'undefined' && typeof ReviewsModule.renderPage === 'function') {
            return `<div class="view-enter">${ReviewsModule.renderPage()}</div>`;
        }
        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        ${Components.ReviewsSection()}
      </div>
    `;
    },

    AboutPage() {
        const examsList = [
            'Matura z matematyki (poziom rozszerzony i podstawowy)',
            'Matura z fizyki (poziom rozszerzony)',
            'Analiza Matematyczna (I–III) oraz Mechanika na studiach',
            'Olimpiada o Diamentowy Indeks AGH / Złoty Indeks PŚ, PW, PG',
            'Olimpiada Matematyczna Juniorów (OMJ) i konkursy przedmiotowe',
            'Egzaminy wstępne na uczelnie zagraniczne oraz IMAT',
            'Egzamin ósmoklasisty (E8) z matematyki',
            'Egzaminy poprawkowe, bieżące sprawdziany i nadrabianie zaległości'
        ];

        const olympiadsBadges = [
            { label: '2× Laureat olimpiad przedmiotowych' },
            { label: '4× Finalista finałów ogólnopolskich' },
            { label: 'Olimpiada o Diamentowy Indeks AGH ↗', url: 'https://www.diament.agh.edu.pl/' },
            { label: 'Olimpiada o Złoty Indeks PŚ / PW / PG' },
            { label: 'Olimpiada Matematyczna & Fizyczna ↗', url: 'https://om.mimuw.edu.pl/' },
            { label: 'Olimpiada Chemiczna & Statystyczna' },
            { label: 'Olimpiada Przedsiębiorczości' },
            { label: 'Kangur Matematyczny & Lwiątko' },
            { label: 'Śląski Konkurs Matematyczny' },
            { label: 'Kurs naukowy Explory' }
        ];

        const aboutPhotos = (DataStore.galleryPhotos || []).filter((p) => p.showInAbout !== false);

        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-16">
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div class="lg:col-span-7 space-y-5 stagger-item" style="animation-delay: 40ms;">
            <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
              <span>/o-mnie/ • KAMIL KAROL KOWALEWSKI</span>
            </div>

            <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight leading-[1.1]">
              Zaangażowanie w nauki ścisłe, <span class="text-coral">cierpliwość</span> i jasny system nauki.
            </h1>

            <div class="space-y-4 text-sm sm:text-base text-ink/90 leading-relaxed">
              <p>
                Nazywam się <strong class="text-ink">Kamil Karol Kowalewski</strong> i zajmuję się matematyką, fizyką oraz naukami informatycznymi i wokółekonomicznymi. Obecnie studiuję <strong class="text-coral">Informatykę Stosowaną</strong> na Wydziale Fizyki i Informatyki Stosowanej <strong class="text-ink">Akademii Górniczo-Hutniczej im. Stanisława Staszica w Krakowie</strong>, gdzie działam również w sekcji olimpijskiej Matematycznego Koła Studenckiego (SKM).
              </p>
              <p>
                Wcześniej uczęszczałem do <strong class="text-ink">VIII Liceum Ogólnokształcącego w Katowicach</strong>, należąc do klasy olimpijskiej w tzw. „Piku”. W latach 2024–2025 uczestniczyłem także w grupie olimpijskiej Uniwersytetu Jagiellońskiego, brałem udział w laboratoriach chemicznych, kursie naukowym Explory oraz licznych olimpiadach – zdobywając <strong class="text-ink">2 tytuły laureata</strong> i <strong class="text-ink">4-krotnie awansując do finałów</strong>.
              </p>
              <p class="text-muted">
                Uczeniem matematyki i fizyki zajmuję się od 4 lat – w tym czasie pomogłem już blisko 100 osobom na bardzo różnych etapach edukacji. Na co dzień rozwijam się także w obszarze data science i nowoczesnych technologii.
              </p>
            </div>

            <div class="pt-2 space-y-2.5">
              <span class="text-xs font-mono uppercase tracking-wider text-muted">Olimpiady, konkursy i koła naukowe:</span>
              <div class="flex flex-wrap gap-2">
                ${olympiadsBadges.map((badge) => badge.url ? `
                  <a href="${badge.url}" target="_blank" rel="noopener noreferrer" class="px-3 py-1.5 rounded-xl glass-inset hover:border-coral/50 text-xs font-mono text-coral border border-white/10 transition-colors">
                    ${badge.label}
                  </a>
                ` : `
                  <span class="px-3 py-1.5 rounded-xl glass-inset text-xs font-mono text-ink/90 border border-white/10">
                    ${badge.label}
                  </span>
                `).join('')}
              </div>
            </div>
          </div>

          <div class="lg:col-span-5 space-y-5 stagger-item" style="animation-delay: 130ms;">
            <div class="card-surface rounded-3xl p-6 space-y-5">
              <div>
                <span class="text-xs font-mono uppercase tracking-wider text-coral">Zakres przygotowań</span>
                <h2 class="font-display font-bold text-xl text-ink mt-1">W czym pomagam na zajęciach?</h2>
              </div>

              <ul class="space-y-2.5">
                ${examsList.map((item) => `
                  <li class="flex items-start gap-2.5 text-sm text-ink/90">
                    <span class="w-1.5 h-1.5 rounded-full bg-coral mt-2 shrink-0"></span>
                    <span>${item}</span>
                  </li>
                `).join('')}
              </ul>

              <div class="p-4 rounded-2xl glass-inset space-y-1.5 border border-coral/25">
                <div class="font-mono text-xs text-coral">Narzędzia pracy online</div>
                <p class="text-xs text-muted leading-relaxed">
                  Korzystam z profesjonalnych tablic multimedialnych (<strong class="text-ink">IDroo, Miro, GoodNotes, Obsidian</strong>) oraz udostępniam autorskie zbiory zadań w LaTeX-u, dzięki czemu po lekcji zostają Ci przejrzyste notatki.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Galeria • Sylwetka, szkoła i uczelnia</span>
              <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">O mnie w kadrach</h2>
            </div>
            <span class="text-xs font-mono text-muted">Kliknij zdjęcie, aby powiększyć</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-6">
            ${aboutPhotos.map((photo) => Components.GalleryCard(photo)).join('')}
          </div>
        </section>

        <section class="reveal-item space-y-6">
          <div>
            <span class="text-xs font-mono uppercase tracking-wider text-coral">Ścieżka naukowa i dydaktyczna</span>
            <h2 class="font-display font-bold text-2xl sm:text-3xl text-ink mt-1">Doświadczenie i edukacja</h2>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            ${(DataStore.timeline || []).map((item) => `
              <div class="card-surface rounded-2xl p-6 space-y-2.5">
                <span class="inline-block px-2.5 py-1 rounded-lg glass-inset font-mono text-xs text-coral">
                  ${item.year}
                </span>
                <h3 class="font-display font-bold text-lg text-ink">${item.title}</h3>
                <p class="text-xs font-mono text-muted">${item.subtitle}</p>
                <p class="text-sm text-ink/85 leading-relaxed pt-1">${item.description}</p>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="reveal-item">
          ${typeof ReviewsModule !== 'undefined' && typeof ReviewsModule.renderSummaryWidget === 'function'
            ? ReviewsModule.renderSummaryWidget()
            : Components.ReviewsSection()}
        </section>
      </div>
    `;
    },

    ContactPage() {
        return `
      <div class="view-enter max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
        <div class="space-y-4 max-w-3xl stagger-item" style="animation-delay: 40ms;">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-inset font-mono text-xs text-coral">
            <span>/kontakt/ • REZERWACJA ZAJĘĆ</span>
          </div>
          <h1 class="font-display font-extrabold text-3xl sm:text-5xl text-ink tracking-tight">
            Napisz i umówmy <span class="text-coral">pierwsze zajęcia</span>
          </h1>
          <p class="text-base sm:text-lg text-muted leading-relaxed">
            Wypełnij krótki formularz poniżej – wiadomość zostanie wysłana bezpośrednio na mój adres <span class="font-mono text-ink">kowalewski.kamil.korepetycje@gmail.com</span>. Możesz też zadzwonić lub napisać SMS.
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div class="lg:col-span-5 space-y-5 stagger-item" style="animation-delay: 100ms;">
            <div class="card-surface rounded-2xl p-6 space-y-4">
              <span class="text-xs font-mono uppercase tracking-wider text-coral">Bezpośredni kontakt</span>

              <div class="p-3.5 rounded-xl glass-inset flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[11px] font-mono text-muted">Adres e-mail</div>
                  <div class="text-xs sm:text-sm font-mono text-ink truncate">kowalewski.kamil.korepetycje@gmail.com</div>
                </div>
                <button id="copy-email-btn" type="button" class="shrink-0 px-3 py-1.5 rounded-lg bg-coral/15 hover:bg-coral/25 border border-coral/35 text-xs font-mono text-coral transition-colors cursor-pointer">
                  Kopiuj
                </button>
              </div>

              <div class="p-3.5 rounded-xl glass-inset flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <div class="text-[11px] font-mono text-muted">Telefon / SMS</div>
                  <div class="flex flex-wrap items-center gap-x-3">
                    <a href="tel:+48517330464" class="text-sm font-mono text-ink hover:text-coral transition-colors">+48 517 330 464</a>
                    <a href="sms:+48517330464" class="text-xs font-mono text-coral hover:text-coralHover transition-colors">Napisz SMS</a>
                  </div>
                </div>
                <button id="copy-phone-btn" type="button" class="shrink-0 px-3 py-1.5 rounded-lg bg-coral/15 hover:bg-coral/25 border border-coral/35 text-xs font-mono text-coral transition-colors cursor-pointer">
                  Kopiuj
                </button>
              </div>
            </div>

            <div class="card-surface rounded-2xl p-6 space-y-4">
              <div class="flex items-center justify-between">
                <span class="text-xs font-mono uppercase tracking-wider text-coral">Cennik i organizacja</span>
                <span class="px-2.5 py-1 rounded-lg bg-coral text-obsidian font-mono font-bold text-xs">100 zł / 60 min</span>
              </div>

              <ul class="space-y-3 text-sm text-ink/90">
                <li class="flex items-start gap-2.5">
                  <span class="text-coral font-mono font-bold">01.</span>
                  <span><strong>Standardowa lekcja (60 min):</strong> 100 zł. W przypadku materiału ze studiów, konkursów lub olimpiad stawkę ustalamy indywidualnie.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-coral font-mono font-bold">02.</span>
                  <span><strong>Forma 100% zdalna:</strong> tablice IDroo, Miro, GoodNotes, Obsidian oraz kontakt na wygodnej dla Ciebie platformie.</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-coral font-mono font-bold">03.</span>
                  <span><strong>Dostępne terminy:</strong> w tygodniu popołudniami i wieczorami oraz w <strong>soboty do południa</strong> (obecnie najwięcej wolnych miejsc w soboty).</span>
                </li>
                <li class="flex items-start gap-2.5">
                  <span class="text-coral font-mono font-bold">04.</span>
                  <span><strong>Zasady odwoływania:</strong> zajęcia odwołujemy najpóźniej 24h przed planowanym terminem (w sytuacjach awaryjnych ustalamy indywidualnie).</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="lg:col-span-7 stagger-item" style="animation-delay: 160ms;">
            <form id="contact-form" method="POST" action="https://formsubmit.co/kowalewski.kamil.korepetycje@gmail.com" class="card-surface rounded-3xl p-6 sm:p-8 space-y-5">
              <input type="hidden" name="_subject" value="Nowe zapytanie o korepetycje" />
              <input type="hidden" name="_template" value="table" />
              <input type="hidden" name="_captcha" value="false" />
              <input id="lead-honey" type="text" name="_honey" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
              <div class="border-b border-white/[0.08] pb-4">
                <h2 class="font-display font-bold text-xl sm:text-2xl text-ink">Formularz zgłoszeniowy</h2>
                <p class="text-xs text-muted mt-1">Odpowiadam zazwyczaj tego samego dnia.</p>
                <p class="text-xs text-muted mt-2">Administratorem danych jest Kamil Karol Kowalewski. Szczegóły znajdziesz w <a href="/polityka-prywatnosci.html" class="text-coral underline hover:text-coralHover">polityce prywatności</a>.</p>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label for="lead-name" class="block text-xs font-mono text-muted">Twoje imię *</label>
                  <input id="lead-name" name="Imie" type="text" required placeholder="np. Michał" class="w-full px-4 py-3 rounded-xl glass-inset text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors" />
                </div>
                <div class="space-y-1.5">
                  <label for="lead-email" class="block text-xs font-mono text-muted">Twój adres e-mail *</label>
                  <input id="lead-email" name="email" type="email" required placeholder="np. michal@gmail.com" class="w-full px-4 py-3 rounded-xl glass-inset text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors" />
                </div>
              </div>

              <div class="space-y-1.5">
                <label for="lead-contact" class="block text-xs font-mono text-muted">Telefon / Discord / Messenger (opcjonalnie)</label>
                <input id="lead-contact" name="Telefon_lub_komunikator" type="text" placeholder="np. +48 600 000 000 lub nick na Discordzie" class="w-full px-4 py-3 rounded-xl glass-inset text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors" />
              </div>

              <div class="space-y-2">
                <span class="block text-xs font-mono text-muted">Wybierz przedmiot</span>
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <label class="cursor-pointer">
                    <input type="radio" name="subject" value="Matematyka" checked class="peer sr-only" />
                    <div class="px-4 py-3 rounded-xl glass-inset text-center text-xs sm:text-sm font-medium text-muted peer-checked:bg-coral peer-checked:text-obsidian peer-checked:font-semibold transition-all">
                      Matematyka
                    </div>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="subject" value="Fizyka" class="peer sr-only" />
                    <div class="px-4 py-3 rounded-xl glass-inset text-center text-xs sm:text-sm font-medium text-muted peer-checked:bg-coral peer-checked:text-obsidian peer-checked:font-semibold transition-all">
                      Fizyka
                    </div>
                  </label>
                  <label class="cursor-pointer">
                    <input type="radio" name="subject" value="Matematyka i Fizyka" class="peer sr-only" />
                    <div class="px-4 py-3 rounded-xl glass-inset text-center text-xs sm:text-sm font-medium text-muted peer-checked:bg-coral peer-checked:text-obsidian peer-checked:font-semibold transition-all">
                      Oba przedmioty
                    </div>
                  </label>
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div class="space-y-1.5">
                  <label for="lead-level" class="block text-xs font-mono text-muted">Etap edukacji</label>
                  <select id="lead-level" name="Poziom" class="w-full px-4 py-3 rounded-xl glass-inset bg-[#151516] text-sm text-ink focus:outline-none focus:border-coral transition-colors">
                    <option value="Matura Rozszerzona">Matura Rozszerzona</option>
                    <option value="Matura Podstawowa">Matura Podstawowa</option>
                    <option value="Szkoła średnia (bieżący materiał)">Szkoła średnia (bieżący materiał)</option>
                    <option value="Egzamin ósmoklasisty (E8)">Egzamin ósmoklasisty (E8)</option>
                    <option value="Studia (Analiza / Mechanika)">Studia (Analiza / Mechanika)</option>
                    <option value="Olimpiady i konkursy">Olimpiady i konkursy</option>
                  </select>
                </div>

                <div class="space-y-1.5">
                  <label for="lead-slot" class="block text-xs font-mono text-muted">Preferowany termin</label>
                  <select id="lead-slot" name="Preferowany_termin" class="w-full px-4 py-3 rounded-xl glass-inset bg-[#151516] text-sm text-ink focus:outline-none focus:border-coral transition-colors">
                    <option value="Sobota do południa (najwięcej miejsc)">Sobota do południa (najwięcej miejsc)</option>
                    <option value="Dni powszednie (16:00 – 19:00)">Dni powszednie (16:00 – 19:00)</option>
                    <option value="Dni powszednie wieczorem (19:00 – 21:30)">Dni powszednie wieczorem (19:00 – 21:30)</option>
                    <option value="Elastycznie / do ustalenia">Elastycznie / do ustalenia</option>
                  </select>
                </div>
              </div>

              <div class="space-y-1.5">
                <label for="lead-notes" class="block text-xs font-mono text-muted">Wiadomość / cel zajęć</label>
                <textarea id="lead-notes" name="Wiadomosc" rows="4" placeholder="Napisz krótko, nad czym chcesz popracować (np. przygotowanie do matury z fizyki, całki na studiach, nadrobienie zaległości)..." class="w-full px-4 py-3 rounded-xl glass-inset text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-coral transition-colors"></textarea>
              </div>

              <button id="contact-submit-btn" type="submit" class="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-xl bg-coral hover:bg-coralHover text-obsidian font-bold text-sm sm:text-base transition-all shadow-coral-glow cursor-pointer">
                <span id="contact-submit-text">Wyślij wiadomość na e-mail</span>
                <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.2" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>

              <div id="contact-summary-box" class="hidden p-4 sm:p-5 rounded-2xl glass-inset border border-coral/40 space-y-3">
                <div class="flex items-center justify-between gap-2 flex-wrap">
                  <span id="contact-status-badge" class="text-xs font-mono text-coral font-semibold"></span>
                  <button id="copy-summary-btn" type="button" class="text-xs font-mono text-muted hover:text-ink underline cursor-pointer">
                    Kopiuj treść
                  </button>
                </div>
                <pre id="contact-summary-text" class="text-xs font-mono text-ink/90 whitespace-pre-wrap leading-relaxed bg-black/30 p-3 rounded-xl"></pre>
                <div class="flex flex-wrap gap-2.5 pt-1">
                  <a id="mailto-direct-link" href="#" class="px-3.5 py-2 rounded-xl bg-coral text-obsidian font-semibold text-xs">
                    Otwórz w programie pocztowym (mailto:)
                  </a>
                  <a id="sms-direct-link" href="#" class="px-3.5 py-2 rounded-xl glass-inset text-ink font-mono text-xs hover:border-coral/45">
                    Wyślij jako SMS (+48 517 330 464)
                  </a>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    `;
    }
};