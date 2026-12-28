'use strict';

const DataStore = {
    pdfFiles: {
        math: [
            { title: 'Ciągi i szeregi - zbiór zadań', file: 'zadania/Ciągi_szeregi__zbiór_zadań.pdf' },
            { title: 'Funkcja kwadratowa - zbiór zadań', file: 'zadania/Funkcja_kwadratowa___zbiór_zadań.pdf' },
            { title: 'Geometria analityczna - zbiór zadań', file: 'zadania/Geometria_analityczna___zbiór_zadań.pdf' },
            { title: 'Kombinatoryka i statystyka - zbiór zadań', file: 'zadania/Kombinatoryka_i_statystyka___zbiór_zadań.pdf' },
            { title: 'Planimetria - zbiór zadań', file: 'zadania/Planimetria___zbiór_zadań.pdf' },
            { title: 'Równania trygonometryczne - zbiór zadań', file: 'zadania/Równania_trygonometryczne___zbiór_zadań.pdf' },
            { title: 'Wielomiany - zbiór zadań', file: 'zadania/Wielomiany___zbiór_zadań.pdf' },
            { title: 'Zbiór całek: granice', file: 'zadania/Zbiór_całek_granice.pdf' },
            { title: 'Zbiór całek: krzywa', file: 'zadania/Zbiór_całek_krzywa.pdf' },
            { title: 'Zbiór całek: podstawienie', file: 'zadania/Zbiór_całek_podstawienie.pdf' },
            { title: 'Zbiór całek: powierzchniowe', file: 'zadania/Zbiór_całek_powierzchniowe.pdf' }
        ],
        physics: [
            { title: 'Bryła sztywna', file: 'zadania/Bryła_sztywna.pdf' },
            { title: 'Dynamika', file: 'zadania/Dynamika.pdf' },
            { title: 'Grawitacja', file: 'zadania/Grawitacja.pdf' },
            { title: 'Hydrostatyka', file: 'zadania/Hydrostatyka.pdf' },
            { title: 'Kinetyka', file: 'zadania/Kinetyka.pdf' },
            { title: 'Ruch harmoniczny', file: 'zadania/Ruch_Harmoniczny.pdf' },
            { title: 'Rzuty', file: 'zadania/Rzuty.pdf' }
        ]
    },

    problemSets: [
        // --- ANALIZA MATEMATYCZNA (4 zbiory) ---
        {
            id: 'zbior-calek-powierzchniowe',
            fileName: 'Zbiór_całek_powierzchniowe.pdf',
            downloadPath: 'zadania/Zbiór_całek_powierzchniowe.pdf',
            featured: true,
            category: 'analiza',
            categoryLabel: 'Analiza Matematyczna • Wrzesień 2026',
            title: 'Zbiór zadań: Całki powierzchniowe',
            subtitle: 'Niezorientowane (po płacie) i zorientowane (strumień pola) • 100 zadań',
            level: 'Studia / AGH / Analiza III',
            pages: '3 strony (LaTeX)',
            tasksCount: 100,
            previewProblem: `
        <p><strong>Część I, Zadanie 11 (Całka niezorientowana).</strong> Oblicz całkę powierzchniową po sferze $S: x^2 + y^2 + z^2 = R^2$:</p>
        <div class="py-1.5 text-center">$$\\iint_{S} (x^2 + y^2)\\,dS$$</div>
        <p class="pt-2"><strong>Część II, Zadanie 99 (Strumień pola / Tw. Stokesa).</strong> Oblicz strumień rotacji $\\iint_{S} (\\nabla \\times \\vec{F}) \\cdot d\\vec{S}$ dla pola $\\vec{F} = [y, -x, z]$ przez górną półsferę jednostkową.</p>
      `,
            previewHint: 'W zadaniu 11 wykorzystaj symetrię sfery: $\\iint_S x^2\\,dS = \\iint_S y^2\\,dS = \\iint_S z^2\\,dS = \\frac{1}{3} R^2 \\cdot 4\\pi R^2 = \\frac{4}{3}\\pi R^4$, skąd wynik wynosi $\\frac{8}{3}\\pi R^4$. W zadaniu 99 zastosuj twierdzenie Stokesa po okręgu jednostkowym $x^2+y^2=1, z=0$.',
            pdfLines: [
                'ZBIOR ZADAN: CALKI POWIERZCHNIOWE (Niezorientowane i zorientowane)',
                'Autor: Kamil Kowalewski | Wrzesien 2026 | Korepetycje AGH',
                '11. iint_S (x^2 + y^2) dS, S: sfera x^2 + y^2 + z^2 = R^2',
                '99. iint_S (nabla x F) . dS dla F = [y, -x, z], S: gorna polsfera jedn.'
            ]
        },
        {
            id: 'zbior-calek-podstawienie',
            fileName: 'Zbiór_całek_podstawienie.pdf',
            downloadPath: 'zadania/Zbiór_całek_podstawienie.pdf',
            featured: false,
            category: 'analiza',
            categoryLabel: 'Analiza Matematyczna • Wrzesień 2026',
            title: 'Zbiór zadań: Całkowanie przez podstawianie i części',
            subtitle: 'Całki nieoznaczone elementarne, trygonometryczne i rekurencyjne • 100 zadań',
            level: 'Studia / AGH / Analiza I',
            pages: '2 strony (LaTeX)',
            tasksCount: 100,
            previewProblem: `
        <p><strong>Część I, Zadanie 35 (Podstawianie).</strong> Oblicz całkę nieoznaczoną:</p>
        <div class="py-1.5 text-center">$$\\int \\frac{1}{(1 + x^2)\\operatorname{arctg} x}\\,dx$$</div>
        <p class="pt-2"><strong>Część II, Zadanie 78 (Całkowanie przez części).</strong> Wyznacz całkę pętlącą się:</p>
        <div class="py-1.5 text-center">$$\\int e^x \\sin x\\,dx$$</div>
      `,
            previewHint: 'W zadaniu 35 podstaw $t = \\operatorname{arctg} x \\implies dt = \\frac{dx}{1+x^2}$, co daje $\\ln|\\operatorname{arctg} x| + C$. W zadaniu 78 scałkuj dwukrotnie przez części: $\\frac{1}{2}e^x(\\sin x - \\cos x) + C$.',
            pdfLines: [
                'ZBIOR ZADAN: CALKOWANIE PRZEZ PODSTAWIANIE I PRZEZ CZESCI',
                'Autor: Kamil Kowalewski | Wrzesien 2026 | Korepetycje AGH'
            ]
        },
        {
            id: 'zbior-calek-krzywa',
            fileName: 'Zbiór_całek_krzywa.pdf',
            downloadPath: 'zadania/Zbiór_całek_krzywa.pdf',
            featured: false,
            category: 'analiza',
            categoryLabel: 'Analiza Matematyczna • Wrzesień 2026',
            title: 'Zbiór zadań: Całki krzywoliniowe',
            subtitle: 'Niezorientowane (po łuku 2D/3D) i zorientowane (praca pola) • 100 zadań',
            level: 'Studia / AGH / Analiza II–III',
            pages: '2 strony (LaTeX)',
            tasksCount: 100,
            previewProblem: `
        <p><strong>Część I, Zadanie 38 (Całka po łuku cykloidy).</strong> Oblicz całkę $\\int_L y\\,ds$ wzdłuż jednego łuku cykloidy $x = t - \\sin t,\\; y = 1 - \\cos t,\\; t \\in [0, 2\\pi]$.</p>
        <p class="pt-2"><strong>Część II, Zadanie 74 (Całka zorientowana).</strong> Oblicz $\\oint_L \\frac{-y\\,dx + x\\,dy}{x^2 + y^2}$ po okręgu $x^2 + y^2 = 4$ zorientowanym dodatnio.</p>
      `,
            previewHint: 'Dla cykloidy element łuku wynosi $ds = 2\\sin(t/2)\\,dt$. W zadaniu 74 sparametryzuj okrąg $x = 2\\cos t, y = 2\\sin t$ - wynik wynosi $2\\pi$.',
            pdfLines: [
                'ZBIOR ZADAN: CALKI KRZYWOLINIOWE (Niezorientowane i zorientowane)',
                'Autor: Kamil Kowalewski | Wrzesien 2026 | Korepetycje AGH'
            ]
        },
        {
            id: 'zbior-calek-granice',
            fileName: 'Zbiór_całek_granice.pdf',
            downloadPath: 'zadania/Zbiór_całek_granice.pdf',
            featured: false,
            category: 'analiza',
            categoryLabel: 'Analiza Matematyczna • Wrzesień 2026',
            title: 'Zbiór zadań: Granice ciągów i funkcji',
            subtitle: 'Twierdzenie o trzech ciągach, liczba e, symbole nieoznaczone • 100 zadań',
            level: 'Matura PR / Studia I rok',
            pages: '2 strony (LaTeX)',
            tasksCount: 100,
            previewProblem: `
        <p><strong>Część I, Zadanie 43 (Granica ciągu).</strong> Oblicz granicę:</p>
        <div class="py-1 text-center">$$\\lim_{n \\to \\infty} \\left(\\frac{1}{n^2 + 1} + \\frac{2}{n^2 + 2} + \\dots + \\frac{n}{n^2 + n}\\right)$$</div>
        <p class="pt-2"><strong>Część II, Zadanie 91 (Granica funkcji).</strong> Oblicz granicę:</p>
        <div class="py-1 text-center">$$\\lim_{x \\to 1} \\left(\\frac{1}{\\ln x} - \\frac{1}{x - 1}\\right)$$</div>
      `,
            previewHint: 'W zadaniu 43 zastosuj twierdzenie o trzech ciągach - granica wynosi $\\frac{1}{2}$. W zadaniu 91 sprowadź do wspólnego mianownika i zastosuj dwukrotnie regułę de l’Hospitala (wynik: $\\frac{1}{2}$).',
            pdfLines: [
                'ZBIOR ZADAN: GRANICE CIAGOW I FUNKCJI',
                'Autor: Kamil Kowalewski | Wrzesien 2026 | Korepetycje AGH'
            ]
        },

        // --- MATURA PR: MATEMATYKA (7 zbiorów) ---
        {
            id: 'matura-wielomiany',
            fileName: 'Wielomiany___zbiór_zadań.pdf',
            downloadPath: 'zadania/Wielomiany___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Wielomiany - zbiór zadań',
            subtitle: 'Twierdzenie Bézouta, pierwiastki wymierne, równania z parametrem i wzory Viète’a',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 65,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Wyznacz wszystkie wartości parametru $m$, dla których wielomian $W(x) = x^3 - (m+1)x^2 + (m-2)x + 2$ ma trzy różne pierwiastki rzeczywiste.</p>
      `,
            previewHint: 'Zauważ, że $W(1) = 0$, więc $W(x) = (x - 1)(x^2 - mx - 2)$. Następnie zbadaj wyróżnik trójmianu kwadratowego i warunek $x_1, x_2 \\neq 1$.',
            pdfLines: ['ZBIOR ZADAN: Wielomiany (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-funkcja-kwadratowa',
            fileName: 'Funkcja_kwadratowa___zbiór_zadań.pdf',
            downloadPath: 'zadania/Funkcja_kwadratowa___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Funkcja kwadratowa - zbiór zadań',
            subtitle: 'Równania i nierówności z parametrem, wzory Viète’a, położenie pierwiastków i optymalizacja',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 60,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Wyznacz wszystkie wartości parametru $m$, dla których równanie $x^2 - (m + 2)x + m + 5 = 0$ ma dwa różne pierwiastki dodatnie.</p>
      `,
            previewHint: 'Zapisz koniunkcję warunków: $\\Delta > 0$, $x_1 + x_2 = m + 2 > 0$ oraz $x_1 x_2 = m + 5 > 0$.',
            pdfLines: ['ZBIOR ZADAN: Funkcja kwadratowa (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-ciagi-szeregi',
            fileName: 'Ciągi_szeregi__zbiór_zadań.pdf',
            downloadPath: 'zadania/Ciągi_szeregi__zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Ciągi i szeregi - zbiór zadań',
            subtitle: 'Ciągi arytmetyczne i geometryczne, monotoniczność, granice ciągów oraz szeregi zbieżne',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 60,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Rozwiąż równanie $1 + 2x + 4x^2 + 8x^3 + \\dots = \\frac{3}{2}$ dla $|2x| < 1$.</p>
      `,
            previewHint: 'Lewa strona jest sumą nieskończonego ciągu geometrycznego o ilorazie $q = 2x$: $S = \\frac{1}{1 - 2x}$.',
            pdfLines: ['ZBIOR ZADAN: Ciagi i szeregi (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-geometria-analityczna',
            fileName: 'Geometria_analityczna___zbiór_zadań.pdf',
            downloadPath: 'zadania/Geometria_analityczna___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Geometria analityczna - zbiór zadań',
            subtitle: 'Wektory, proste, okręgi, styczne, jednokładność i zadania dowodowe w układzie współrzędnych',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 55,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Wyznacz równania stycznych do okręgu $(x - 2)^2 + (y + 1)^2 = 5$ przechodzących przez punkt $P(-1, 0)$.</p>
      `,
            previewHint: 'Zastosuj warunek styczności prostej $Ax + By + C = 0$ do okręgu: $d(S, l) = r = \\sqrt{5}$.',
            pdfLines: ['ZBIOR ZADAN: Geometria analityczna (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-planimetria',
            fileName: 'Planimetria___zbiór_zadań.pdf',
            downloadPath: 'zadania/Planimetria___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Planimetria - zbiór zadań',
            subtitle: 'Twierdzenie sinusów i cosinusów, okręgi wpisane i opisane, podobieństwo i dowody geometryczne',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 55,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> W trójkącie $ABC$ boki mają długości $a = 7,\\; b = 8,\\; c = 9$. Oblicz promień okręgu opisanego $R$ oraz wpisanego $r$.</p>
      `,
            previewHint: 'Oblicz pole $P$ ze wzoru Herona ($p = 12$), a następnie skorzystaj ze wzorów $R = \\frac{abc}{4P}$ oraz $r = \\frac{P}{p}$.',
            pdfLines: ['ZBIOR ZADAN: Planimetria (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-trygonometria',
            fileName: 'Równania_trygonometryczne___zbiór_zadań.pdf',
            downloadPath: 'zadania/Równania_trygonometryczne___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Równania trygonometryczne - zbiór zadań',
            subtitle: 'Tożsamości, wzory redukcyjne, funkcje podwojonego kąta i równania z parametrem',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 55,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Rozwiąż równanie $\\sin 2x + \\cos x = 0$ w przedziale $[0, 2\\pi]$.</p>
      `,
            previewHint: 'Rozpisz $\\sin 2x = 2\\sin x\\cos x$ i wyłącz $\\cos x$ przed nawias: $\\cos x(2\\sin x + 1) = 0$.',
            pdfLines: ['ZBIOR ZADAN: Rownania trygonometryczne (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'matura-kombinatoryka',
            fileName: 'Kombinatoryka_i_statystyka___zbiór_zadań.pdf',
            downloadPath: 'zadania/Kombinatoryka_i_statystyka___zbiór_zadań.pdf',
            featured: false,
            category: 'matura-mat',
            categoryLabel: 'Matura Rozszerzona (Matematyka)',
            title: 'Kombinatoryka i statystyka - zbiór zadań',
            subtitle: 'Zliczanie, prawdopodobieństwo warunkowe, schemat Bernoulliego oraz miary statystyczne',
            level: 'Liceum / Matura PR (90%+)',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 50,
            externalUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Ze zbioru cyfr $\\{1, 2, 3, 4, 5, 6, 7\\}$ losujemy bez zwracania cztery cyfry i tworzymy liczbę czterocyfrową. Oblicz prawdopodobieństwo, że będzie ona podzielna przez $4$.</p>
      `,
            previewHint: 'Liczba jest podzielna przez $4$, gdy jej dwie ostatnie cyfry tworzą liczbę podzielną przez $4$. Wypisz możliwe końcówki bez powtórzeń cyfr.',
            pdfLines: ['ZBIOR ZADAN: Kombinatoryka i statystyka (LaTeX) | Kamil Karol Kowalewski']
        },

        // --- MATURA PR: FIZYKA (7 zbiorów) ---
        {
            id: 'fizyka-bryla-sztywna',
            fileName: 'Bryła_sztywna.pdf',
            downloadPath: 'zadania/Bryła_sztywna.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Bryła sztywna - zbiór zadań',
            subtitle: 'Moment bezwładności, twierdzenie Steinera, toczenie bez poślizgu i moment pędu',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 58,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie 24 (Bryła sztywna).</strong> Jednorodny walec o masie $M$ i promieniu $R$ stacza się bez poślizgu z równi pochyłej o kącie nachylenia $\\alpha$. Oblicz przyspieszenie środka masy oraz minimalny współczynnik tarcia statycznego $\\mu_s$.</p>
        <div class="py-1 text-center">$$a_{cm} = \\frac{2}{3} g \\sin\\alpha, \\qquad \\mu_{s,\\min} = \\frac{1}{3}\\operatorname{tg}\\alpha$$</div>
      `,
            previewHint: 'Zapisz II zasadę dynamiki dla ruchu postępowego ($Mg\\sin\\alpha - T = Ma$) oraz obrotowego ($T \\cdot R = I_0 \\varepsilon$) przy $I_0 = \\frac{1}{2}MR^2$.',
            pdfLines: ['ZBIOR ZADAN: Bryla sztywna (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-kinetyka',
            fileName: 'Kinetyka.pdf',
            downloadPath: 'zadania/Kinetyka.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Kinematyka i ruchy względne - zbiór zadań',
            subtitle: 'Ruch jednostajnie zmienny, analiza wykresów $v(t), a(t)$, ruch po okręgu i składanie prędkości',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 50,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Ciało porusza się ruchem jednostajnie przyspieszonym bez prędkości początkowej. W piątej sekundzie ruchu przebyło drogę $s_5 = 18\\,\\text{m}$. Oblicz przyspieszenie ciała.</p>
      `,
            previewHint: 'Droga w $n$-tej sekundzie wynosi $\\Delta s_n = s(n) - s(n-1) = \\frac{1}{2}a(2n - 1)$.',
            pdfLines: ['ZBIOR ZADAN: Kinetyka / Kinematyka (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-dynamika',
            fileName: 'Dynamika.pdf',
            downloadPath: 'zadania/Dynamika.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Dynamika - zbiór zadań',
            subtitle: 'Zasady dynamiki Newtona, układy połączonych ciał, równia pochyła, tarcie i układy nieinercjalne',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 55,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Dwa klocki o masach $m_1$ i $m_2$ połączono nierozciągliwą nicią przerzuconą przez nieważki bloczek. Oblicz przyspieszenie układu i siłę naciągu nici.</p>
      `,
            previewHint: 'Rozpisz wektorowo II zasadę dynamiki osobno dla każdego klocka i dodaj równania stronami, aby wyeliminować siłę naciągu $N$.',
            pdfLines: ['ZBIOR ZADAN: Dynamika (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-rzuty',
            fileName: 'Rzuty.pdf',
            downloadPath: 'zadania/Rzuty.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Rzuty (pionowy, poziomy i ukośny) - zbiór zadań',
            subtitle: 'Złożenie ruchów, równanie toru $y(x)$, zasięg, wysokość maksymalna oraz rzut z wysokości $h$',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 45,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Ciało wyrzucono ukośnie pod kątem $\\alpha$ z prędkością $v_0$. Dla jakiego kąta $\\alpha$ zasięg rzutu jest trzykrotnie większy od maksymalnej wysokości?</p>
      `,
            previewHint: 'Zapisz stosunek $\\frac{Z}{H_{\\max}} = \\frac{v_0^2 \\sin(2\\alpha)/g}{v_0^2 \\sin^2\\alpha/(2g)} = \\frac{4}{\\operatorname{tg}\\alpha} = 3$.',
            pdfLines: ['ZBIOR ZADAN: Rzuty (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-ruch-harmoniczny',
            fileName: 'Ruch_Harmoniczny.pdf',
            downloadPath: 'zadania/Ruch_Harmoniczny.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Ruch harmoniczny i fale - zbiór zadań',
            subtitle: 'Wahadło matematyczne i sprężynowe, równania $x(t), v(t), a(t)$ oraz przemiany energii w drganiach',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 45,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Dla jakiego wychylenia $x$ wyrażonego przez amplitudę $A$ energia kinetyczna oscylatora harmonicznego jest równa energii potencjalnej?</p>
      `,
            previewHint: 'Skorzystaj z warunku $\\frac{1}{2}kx^2 = \\frac{1}{2} E_c = \\frac{1}{4}kA^2$, skąd $|x| = \\frac{\\sqrt{2}}{2}A$.',
            pdfLines: ['ZBIOR ZADAN: Ruch harmoniczny (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-grawitacja',
            fileName: 'Grawitacja.pdf',
            downloadPath: 'zadania/Grawitacja.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Pole grawitacyjne i astrofizyka - zbiór zadań',
            subtitle: 'Prawo powszechnego ciążenia, prawa Keplera, energia potencjalna i prędkości kosmiczne',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 50,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Oblicz pracę potrzebną do przeniesienia satelity o masie $m$ z powierzchni Ziemi (promień $R$) na orbitę kołową o promieniu $2R$.</p>
      `,
            previewHint: 'Praca równa się przyrostowi całkowitej energii mechanicznej: $W = E_{c,\\text{orb}} - E_{c,\\text{pow}} = -\\frac{GMm}{4R} - \\left(-\\frac{GMm}{R}\\right) = \\frac{3GMm}{4R}$.',
            pdfLines: ['ZBIOR ZADAN: Grawitacja (LaTeX) | Kamil Karol Kowalewski']
        },
        {
            id: 'fizyka-hydrostatyka',
            fileName: 'Hydrostatyka.pdf',
            downloadPath: 'zadania/Hydrostatyka.pdf',
            featured: false,
            category: 'matura-fiz',
            categoryLabel: 'Matura Rozszerzona (Fizyka)',
            title: 'Hydrostatyka i aerostatyka - zbiór zadań',
            subtitle: 'Ciśnienie hydrostatyczne, prawo Pascala, prawo Archimedesa, pływanie ciał i naczynia połączone',
            level: 'Matura PR / Indeks AGH',
            pages: 'Arkusz PDF (LaTeX)',
            tasksCount: 45,
            externalUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            externalLabel: 'Arkusze CKE (arkusze.pl)',
            previewProblem: `
        <p><strong>Zadanie przykładowe.</strong> Jednorodny sześcian pływa na granicy wody i oleju tak, że $40\\%$ jego objętości jest zanurzone w wodzie. Oblicz gęstość sześcianu.</p>
      `,
            previewHint: 'Zrównoważ ciężar sześcianu sumą dwóch sił wyporu: $\\rho_c V g = (0{,}4\\rho_{\\text{wody}} + 0{,}6\\rho_{\\text{oleju}}) V g$.',
            pdfLines: ['ZBIOR ZADAN: Hydrostatyka (LaTeX) | Kamil Karol Kowalewski']
        }
    ],

    externalResources: [
        {
            id: 'arkusze-matura-mat-pr',
            category: 'matura-mat',
            badge: 'arkusze.pl • Matura PR',
            title: 'Arkusze CKE: Matematyka Poziom Rozszerzony',
            description: 'Kompletne archiwum oficjalnych arkuszy maturalnych CKE, kluczy odpowiedzi oraz zadań próbnych z matematyki rozszerzonej.',
            url: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            cta: 'Otwórz arkusze CKE (arkusze.pl)'
        },
        {
            id: 'arkusze-matura-mat-pp',
            category: 'matura-mat',
            badge: 'arkusze.pl • Matura PP',
            title: 'Arkusze CKE: Matematyka Poziom Podstawowy',
            description: 'Zestawienie arkuszy CKE z matematyki podstawowej wraz z oficjalnymi zasadami oceniania rozwiązań zadań otwartych.',
            url: 'https://arkusze.pl/matematyka-matura-poziom-podstawowy/',
            cta: 'Przeglądaj arkusze PP (arkusze.pl)'
        },
        {
            id: 'arkusze-matura-fiz-pr',
            category: 'matura-fiz',
            badge: 'arkusze.pl • Fizyka PR',
            title: 'Arkusze CKE: Fizyka Poziom Rozszerzony',
            description: 'Wszystkie oficjalne arkusze maturalne CKE z fizyki wraz z kartami odpowiedzi i kryteriami punktowania.',
            url: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            cta: 'Otwórz arkusze z fizyki (arkusze.pl)'
        },
        {
            id: 'arkusze-e8-mat',
            category: 'e8',
            badge: 'arkusze.pl • Egzamin E8',
            title: 'Arkusze CKE: Egzamin Ósmoklasisty (Matematyka)',
            description: 'Oficjalne arkusze egzaminu ósmoklasisty CKE z matematyki do systematycznego powtarzania przed egzaminem.',
            url: 'https://arkusze.pl/egzamin-osmoklasisty-matematyka/',
            cta: 'Przejdź do arkuszy E8 (arkusze.pl)'
        },
        {
            id: 'om-mimuw',
            category: 'olimpiady',
            badge: 'om.mimuw.edu.pl • Olimpiada',
            title: 'Olimpiada Matematyczna (OM) - Zadania i rozwiązania',
            description: 'Oficjalna strona Olimpiady Matematycznej z archiwum zadań wszystkich etapów oraz wzorcowymi rozwiązaniami.',
            url: 'https://om.mimuw.edu.pl/',
            cta: 'Przejdź do om.mimuw.edu.pl'
        },
        {
            id: 'diament-agh',
            category: 'olimpiady',
            badge: 'diament.agh.edu.pl • AGH',
            title: 'Olimpiada o Diamentowy Indeks AGH',
            description: 'Informacje, regulamin oraz archiwalne zadania z matematyki i fizyki z ogólnopolskiej olimpiady AGH.',
            url: 'https://www.diament.agh.edu.pl/',
            cta: 'Przejdź do diament.agh.edu.pl'
        }
    ],

    studentReviews: [
        {
            name: 'Jan',
            initials: 'JA',
            date: '9 czerwca 2026',
            rating: 5,
            subjectTag: 'Egzamin ósmoklasisty (E8)',
            text: 'Super nauczyciel, bardzo dobrze uczy i tłumaczy. Pomoc Kamila bardzo pomogła mi pozytywnie napisać egzamin ósmoklasisty z matematyki i angielskiego. Polecam ;)'
        },
        {
            name: 'Bartek',
            initials: 'BA',
            date: '9 czerwca 2026',
            rating: 5,
            subjectTag: 'Matura z fizyki',
            text: 'Bardzo polecam. Jego sposób nauczania pomógł mi dobrze przygotować się do matury z fizyki i zdać ją z pozytywnym dla mnie wynikiem. Lekcje były merytoryczne omawialiśmy zarówno teorię, jak i zadania maturalne, które były tłumaczone jasno, zrozumiale i od podstaw. Zajęcia odbywały się w miłej i pozytywnej atmosferze, co sprzyjało nauce.'
        },
        {
            name: 'Zuzia',
            initials: 'ZU',
            date: '9 czerwca 2026',
            rating: 5,
            subjectTag: 'Zrozumienie trudnych tematów',
            text: 'Dzięki świetnemu podejściu i ogromnej cierpliwości, skomplikowane tematy stały się w końcu zrozumiałe. Lekcje przebiegają w bezstresowej, przyjaznej atmosferze, a każde zagadnienie jest tłumaczone w jasny i przystępny sposób.'
        },
        {
            name: 'Wiktor',
            initials: 'WI',
            date: '17 czerwca 2026',
            rating: 5,
            subjectTag: 'Zero stresu',
            text: 'Polecam z całego serca. Super podejście, zero stresu i wszystko bardzo dobrze tłumaczone.'
        },
        {
            name: 'Mateusz',
            initials: 'MA',
            date: '18 czerwca 2026',
            rating: 5,
            subjectTag: 'Matura z fizyki',
            text: 'Zajęcia były merytoryczne, dobrze zorganizowane i bardzo pomocne w przygotowaniu do matury z fizyki. Dzięki nim znacznie lepiej zrozumiałem materiał i czułem się pewniej na egzaminie. Polecam.'
        },
        {
            name: 'Konrad',
            initials: 'KO',
            date: '12 czerwca 2026',
            rating: 4,
            subjectTag: 'Od podstaw do matury PR w 1 rok',
            wide: true,
            text: 'Zdecydowanie polecam korepetycje z Panem Kamilem. To naprawdę dobry nauczyciel który łączy w sobie pasję do fizyki i matematyki z ogromną wiedzą i otwartością na naukowe dygresje co było widać w trakcie zajęć. Wspólnie udało nam się przejść od podstaw fizyki do poziomu matury rozszerzonej w zaledwie 1 rok szkolny co uważam za duży sukces i najlepszy dowód na skuteczność jego metod. Warto podkreślić, że ma bardzo otwarty umysł i chętnie angażuje się w głębsze, naukowe dygresje wykraczające poza podręcznik. To świetna cecha, jeśli szuka się kogoś, kto naprawdę czuje fizykę i o niej chętnie dyskutuje choć wymaga to od ucznia pilnowania tempa lekcji, jeśli zależy nam na przerobieniu konkretnej partii materiału w danym czasie.'
        }
    ],

    mathCompendium: [
        {
            id: 'analiza',
            title: 'Analiza Matematyczna (I–III)',
            tag: 'Studia AGH & Matura PR',
            description: 'Granice funkcji i ciągów, rachunek różniczkowy wielu zmiennych, szeregi funkcyjne i Fouriera, całki oznaczone, niewłaściwe, krzywoliniowe oraz powierzchniowe.',
            resourceUrl: 'https://arkusze.pl/matematyka-matura-poziom-rozszerzony/',
            resourceLabel: 'Arkusze maturalne PR (arkusze.pl)',
            formulas: [
                { label: 'Wzór Newtona-Leibniza', tex: '\\int_{a}^{b} f(x)\\,dx = F(b) - F(a), \\quad F\'(x) = f(x)' },
                { label: 'Całkowanie przez części', tex: '\\int u(x)v\'(x)\\,dx = u(x)v(x) - \\int u\'(x)v(x)\\,dx' },
                { label: 'Twierdzenie Stokesa (Analiza wektorowa)', tex: '\\oint_{\\partial \\Sigma} \\vec{F} \\cdot d\\vec{r} = \\iint_{\\Sigma} (\\nabla \\times \\vec{F}) \\cdot d\\vec{S}' }
            ]
        },
        {
            id: 'trygonometria',
            title: 'Trygonometria, Wielomiany i Algebra',
            tag: 'Matura PR & Konkursy',
            description: 'Tożsamości trygonometryczne, równania z parametrem, wzory Viète’a, wielomiany oraz nierówności algebraiczne (AM-GM, Cauchy’ego-Schwarza).',
            resourceUrl: 'https://om.mimuw.edu.pl/',
            resourceLabel: 'Zadania Olimpiady Matematycznej (om.mimuw.edu.pl)',
            formulas: [
                { label: 'Wzory na sinus i cosinus sumy', tex: '\\sin(\\alpha \\pm \\beta) = \\sin\\alpha\\cos\\beta \\pm \\cos\\alpha\\sin\\beta' },
                { label: 'Wzory Viète’a (równanie kwadratowe)', tex: 'x_1 + x_2 = -\\frac{b}{a}, \\qquad x_1 x_2 = \\frac{c}{a}' },
                { label: 'Nierówność między średnimi (AM-GM)', tex: '\\frac{a_1 + a_2 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\cdots a_n}' }
            ]
        },
        {
            id: 'geometria',
            title: 'Geometria Analityczna i Planimetria',
            tag: 'E8, Matura & OMJ',
            description: 'Twierdzenie sinusów i cosinusów, wektory na płaszczyźnie i w przestrzeni, odległość punktu od prostej, okręgi, potęga punktu i stereometria.',
            resourceUrl: 'https://omj.edu.pl/',
            resourceLabel: 'Olimpiada Matematyczna Juniorów (omj.edu.pl)',
            formulas: [
                { label: 'Twierdzenie cosinusów', tex: 'c^2 = a^2 + b^2 - 2ab\\cos\\gamma' },
                { label: 'Odległość punktu od prostej', tex: 'd(P, l) = \\frac{|Ax_0 + By_0 + C|}{\\sqrt{A^2 + B^2}}' },
                { label: 'Twierdzenie sinusów', tex: '\\frac{a}{\\sin\\alpha} = \\frac{b}{\\sin\\beta} = \\frac{c}{\\sin\\gamma} = 2R' }
            ]
        },
        {
            id: 'kombinatoryka',
            title: 'Kombinatoryka i Rachunek Prawdopodobieństwa',
            tag: 'Matura PR & Olimpiada Statystyczna',
            description: 'Permutacje, wariacje, kombinacje, zasada włączeń i wyłączeń, dwumian Newtona, prawdopodobieństwo warunkowe oraz schemat Bernoulliego.',
            resourceUrl: 'https://arkusze.pl/matematyka-matura-poziom-podstawowy/',
            resourceLabel: 'Arkusze CKE Matematyka (arkusze.pl)',
            formulas: [
                { label: 'Schemat Bernoulliego', tex: 'P_n(k) = \\binom{n}{k} p^k (1 - p)^{n - k}' },
                { label: 'Prawdopodobieństwo całkowite', tex: 'P(A) = \\sum_{i=1}^{n} P(A \\mid B_i) P(B_i)' },
                { label: 'Dwumian Newtona', tex: '(a + b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k' }
            ]
        }
    ],

    physicsCompendium: [
        {
            id: 'mechanika',
            title: 'Mechanika Klasyczna i Bryła Sztywna',
            tag: 'Matura PR & Studia',
            description: 'Kinematyka ruchów krzywoliniowych, zasady dynamiki Newtona, pęd, moment pędu, energia mechaniczna oraz ruch obrotowy bryły.',
            resourceUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            resourceLabel: 'Arkusze CKE Fizyka PR (arkusze.pl)',
            formulas: [
                { label: 'II zasada dynamiki dla ruchu obrotowego', tex: '\\vec{M}_{\\text{wyp}} = I \\vec{\\varepsilon}, \\qquad L = I\\omega' },
                { label: 'Twierdzenie Steinera', tex: 'I = I_0 + md^2' },
                { label: 'Zasada zachowania energii mechanicznej', tex: '\\Delta E_k + \\Delta E_p = W_{\\text{niezach}}' }
            ]
        },
        {
            id: 'grawitacja',
            title: 'Pole Grawitacyjne i Astrofizyka',
            tag: 'Matura PR & Indeks AGH',
            description: 'Prawo powszechnego ciążenia, prawa Keplera, potencjał pola grawitacyjnego oraz I i II prędkość kosmiczna.',
            resourceUrl: 'https://www.diament.agh.edu.pl/',
            resourceLabel: 'Olimpiada o Diamentowy Indeks AGH',
            formulas: [
                { label: 'Pierwsza i druga prędkość kosmiczna', tex: 'v_I = \\sqrt{\\frac{GM}{R}}, \\qquad v_{II} = \\sqrt{\\frac{2GM}{R}} = \\sqrt{2}\\,v_I' },
                { label: 'Trzecie prawo Keplera', tex: '\\frac{T_1^2}{a_1^3} = \\frac{T_2^2}{a_2^3} = \\frac{4\\pi^2}{GM}' }
            ]
        },
        {
            id: 'termodynamika',
            title: 'Termodynamika i Fizyka Cząsteczkowa',
            tag: 'Matura PR & IMAT',
            description: 'Równanie Clapeyrona, I i II zasada termodynamiki, przemiany gazowe, ciepło właściwe oraz sprawność cyklu Carnota.',
            resourceUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            resourceLabel: 'Zadania CKE z termodynamiki (arkusze.pl)',
            formulas: [
                { label: 'Równanie stanu gazu doskonałego', tex: 'pV = nRT = N k_B T' },
                { label: 'Pierwsza zasada termodynamiki', tex: '\\Delta U = Q + W, \\qquad U = \\frac{i}{2}nRT' },
                { label: 'Sprawność silnika Carnota', tex: '\\eta_{\\max} = 1 - \\frac{T_{\\text{chł}}}{T_{\\text{grz}}}' }
            ]
        },
        {
            id: 'elektromagnetyzm',
            title: 'Elektromagnetyzm, Optyka i Fizyka Współczesna',
            tag: 'Matura PR & Lwiątko',
            description: 'Prawo Coulomba, równania Maxwella w postaci całkowej, obwody prądu stałego i przemiennego, efekt fotoelektryczny oraz fizyka jądrowa.',
            resourceUrl: 'https://arkusze.pl/fizyka-matura-poziom-rozszerzony/',
            resourceLabel: 'Arkusze maturalne z fizyki (arkusze.pl)',
            formulas: [
                { label: 'Siła Lorentza', tex: '\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})' },
                { label: 'Prawo indukcji Faradaya', tex: '\\mathcal{E}_{\\text{ind}} = -\\frac{d\\Phi_B}{dt}' },
                { label: 'Równanie Einsteina dla efektu fotoelektrycznego', tex: 'h\\nu = W + E_{k,\\max}' }
            ]
        }
    ],

    timeline: [
        {
            year: '2025 – obecnie',
            title: 'Informatyka Stosowana WFiIS AGH & Sekcja Olimpijska SKM',
            subtitle: 'Akademia Górniczo-Hutnicza im. Stanisława Staszica w Krakowie',
            description: 'Studia inżynierskie na Wydziale Fizyki i Informatyki Stosowanej AGH, aktywna działalność w sekcji olimpijskiej Matematycznego Koła Studenckiego AGH oraz rozwój w obszarze data science i nowoczesnych technologii.'
        },
        {
            year: '2024 – 2025',
            title: 'Grupa Olimpijska Uniwersytetu Jagiellońskiego',
            subtitle: 'Matematyka i Informatyka • Przygotowania olimpijskie',
            description: 'Uczestnictwo w zaawansowanych warsztatach olimpijskich UJ oraz udział w kursie naukowym Explory.'
        },
        {
            year: '2022 – 2024',
            title: 'VIII LO w Katowicach („Pik”) - Klasa Olimpijska',
            subtitle: '2 tytuły laureata • 4-krotny finalista olimpiad przedmiotowych',
            description: 'Nauka w klasie olimpijskiej w VIII Liceum Ogólnokształcącym w Katowicach oraz udział w miejskich i międzyszkolnych kołach olimpijskich z matematyki, fizyki i chemii. Zdobycie tytułów laureata i finalisty (m.in. Diamentowy Indeks AGH, Złoty Indeks PŚ/PW/PG).'
        },
        {
            year: '2022',
            title: 'Rozpoczęcie działalności dydaktycznej',
            subtitle: 'Blisko 100 podopiecznych w ciągu 4 lat nauczania',
            description: 'Start indywidualnych korepetycji z matematyki i fizyki oraz tworzenie autorskich, przejrzystych zbiorów zadań w systemie składu tekstu LaTeX.'
        }
    ],

    galleryPhotos: [
        {
            id: 'photo-me',
            showInAbout: true,
            src: '/img/kamil-kowalewski-korepetytor.jpg',
            tag: '01 / JA',
            title: 'Kamil Karol Kowalewski - korepetytor matematyki i fizyki',
            description: 'Od 4 lat pomagam uczniom i studentom zrozumieć nauki ścisłe bez stresu - od podstaw po poziom olimpijski.',
            objectPos: 'object-center'
        },
        {
            id: 'photo-school',
            showInAbout: true,
            src: '/img/viii-liceum-katowice.jpg',
            tag: '02 / SZKOŁA ŚREDNIA',
            title: 'VIII Liceum Ogólnokształcące w Katowicach („Pik”)',
            description: 'Klasa olimpijska oraz koła olimpijskie z matematyki, fizyki i chemii - miejsce, w którym zdobyłem 2 tytuły laureata i 4 finały.',
            objectPos: 'object-center'
        },
        {
            id: 'photo-agh',
            showInAbout: true,
            src: '/img/agh-krakow-gmach-glowny.jpg',
            tag: '03 / STUDIA',
            title: 'Akademia Górniczo-Hutnicza w Krakowie (WFiIS)',
            description: 'Gmach Główny AGH - tutaj studiuję Informatykę Stosowaną na Wydziale Fizyki i Informatyki Stosowanej oraz działam w sekcji olimpijskiej SKM.',
            objectPos: 'object-center'
        }
    ]
};

window.DataStore = DataStore;