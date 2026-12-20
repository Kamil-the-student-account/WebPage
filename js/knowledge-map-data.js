'use strict';

const makeKnowledgeChapter = (subject, index, name, nameEn, graphLabel, topics, _unused = [], pdf = null) => {
    const prefix = subject === 'math' ? 'math' : 'physics';
    const mathColumnX = [145, 365, 585];
    const physicsColumnX = [730, 950, 1170];
    const columnX = subject === 'math' ? mathColumnX : physicsColumnX;
    const id = `${prefix}-${String(index + 1).padStart(2, '0')}`;

    return {
        id,
        subject,
        x: columnX[index % columnX.length],
        y: [150, 340, 530, 720][Math.floor(index / columnX.length)],
        name,
        nameEn,
        graphLabel,
        desc: name,
        descEn: nameEn,
        topics,
        stage: 0,
        prerequisites: [],
        used: [],
        formulas: '',
        pdf
    };
};

const knowledgeMapChapters = [
    makeKnowledgeChapter('math', 0, 'Liczby rzeczywiste i wyrażenia algebraiczne', 'Real numbers and algebraic expressions', 'Liczby|i algebra', [
        'Wartość bezwzględna: definicja, interpretacja geometryczna na osi liczbowej, równania i nierówności z wielokrotną wartością bezwzględną oraz parametrem.',
        'Potęgi, pierwiastki i logarytmy: działania na potęgach o wykładniku wymiernym i rzeczywistym, definicja i własności logarytmów, wzór na zamianę podstawy logarytmu, logarytmowanie stronami.',
        'Wzory skróconego mnożenia i dwumian Newtona: wzory dla n-tych potęg (a^n - b^n), symbol Newtona, trójkąt Pascala, rozwinięcie (a + b)^n.',
        'Dowody algebraiczne: wykazywanie podzielności liczb całkowitych, dowodzenie nierówności metodą szacowania, wykorzystanie nierówności między średnią arytmetyczną a geometryczną.'
    ]),
    makeKnowledgeChapter('math', 1, 'Wielomiany i wyrażenia wymierne', 'Polynomials and rational expressions', 'Wielomiany', [
        'Operacje na wielomianach: dodawanie, mnożenie, dzielenie wielomianów (pisemne oraz schemat Hornera), równość wielomianów.',
        'Pierwiastki i rozkład na czynniki: twierdzenie Bézouta, twierdzenie o pierwiastkach wymiernych wielomianu o współczynnikach całkowitych, grupowanie wyrazów.',
        'Równania i nierówności wielomianowe: wyznaczanie pierwiastków wielokrotnych, metoda „wężyka” (siatki znaków).',
        'Wyrażenia wymierne: wyznaczanie dziedziny, skracanie i wykonywanie działań na ułamkach algebraicznych, równania i nierówności wymierne, równania z wartością bezwzględną i parametrem.'
    ], [], 'matura-wielomiany'),
    makeKnowledgeChapter('math', 2, 'Funkcje i ich własności', 'Functions and their properties', 'Funkcje', [
        'Podstawowe własności: dziedzina, zbiór wartości, miejsca zerowe, monotoniczność przedziałami, różnowartościowość, parzystość i nieparzystość, okresowość.',
        'Przekształcenia wykresów: przesunięcia równoległe, symetrie osiowe i środkowe, przekształcenia typu y = |f(x)|, y = f(|x|) oraz y = k * f(ax).',
        'Złożenie i funkcja odwrotna: składanie funkcji f(g(x)) i określanie dziedziny złożenia, warunek istnienia funkcji odwrotnej oraz wyznaczanie jej wzoru i wykresu.'
    ]),
    makeKnowledgeChapter('math', 3, 'Funkcja kwadratowa i równania z parametrem', 'Quadratic functions and equations with a parameter', 'Kwadratowa|i parametr', [
        'Postacie funkcji kwadratowej: ogólna, kanoniczna i iloczynowa, wyznaczanie wartości najmniejszej i największej w przedziale domkniętym.',
        'Wzory Viète’a: suma i iloczyn pierwiastków, wyrażenia symetryczne pierwiastków (np. x_1^2 + x_2^2, 1/x_1 + 1/x_2).',
        'Analiza z parametrem: liczba rozwiązań w zależności od parametru (uwzględnienie przypadku liniowego a = 0), badanie znaków pierwiastków, położenie pierwiastków względem zadanej liczby k, nierówności kwadratowe spełnione dla każdego x należącego do R.'
    ], [], 'matura-funkcja-kwadratowa'),
    makeKnowledgeChapter('math', 4, 'Funkcje wykładnicza i logarytmiczna', 'Exponential and logarithmic functions', 'Wykładnicza|i logarytmy', [
        'Funkcja wykładnicza: monotoniczność w zależności od podstawy a, asymptota pozioma, równania i nierówności wykładnicze sprowadzane do wspólnej podstawy lub rozwiązywane przez podstawienie t = a^x (t > 0).',
        'Funkcja logarytmiczna: dziedzina wyrażenia logarytmicznego, wykres i własności, równania i nierówności logarytmiczne (zmiana podstawy, podstawienie t = log_a(x)), układy równań wykładniczo-logarytmicznych.'
    ]),
    makeKnowledgeChapter('math', 5, 'Trygonometria', 'Trigonometry', 'Trygonometria', [
        'Miara kąta i definicje: miara łukowa kąta, definicje funkcji trygonometrycznych dowolnego kąta w układzie współrzędnych, znaki funkcji w ćwiartkach.',
        'Tożsamości trygonometryczne: jedynka trygonometryczna, wzory redukcyjne, funkcje sumy i różnicy kątów, wzory na funkcje kąta podwojonego i połówkowego, zamiana sumy i różnicy funkcji na iloczyn.',
        'Wykresy, równania i nierówności: przekształcenia wykresów funkcji sin(x), cos(x), tg(x), ctg(x), rozwiązywanie równań i nierówności trygonometrycznych z uwzględnieniem okresowości oraz przedziału.'
    ], [], 'matura-trygonometria'),
    makeKnowledgeChapter('math', 6, 'Ciągi liczbowe', 'Number sequences', 'Ciągi liczbowe', [
        'Własności ogólne: ciąg określony wzorem ogólnym i rekurencyjnie, badanie monotoniczności (różnica a_{n+1} - a_n lub iloraz a_{n+1} / a_n).',
        'Ciąg arytmetyczny i geometryczny: wzór na n-ty wyraz, suma n początkowych wyrazów, własność trzech kolejnych wyrazów, zadania mieszane i procent składany.',
        'Granica ciągu i szereg geometryczny: granice właściwe i niewłaściwe, arytmetyka granic, symbole nieoznaczone (nieskończoność/nieskończoność, nieskończoność - nieskończoność), twierdzenie o trzech ciągach, suma nieskończonego szeregu geometrycznego zbieżnego (|q| < 1).'
    ]),
    makeKnowledgeChapter('math', 7, 'Rachunek różniczkowy (Granice funkcji i pochodne)', 'Differential calculus (function limits and derivatives)', 'Granice|i pochodne', [
        'Granica i ciągłość funkcji: granica funkcji w punkcie i w nieskończoności, granice jednostronne, ciągłość funkcji w punkcie i na przedziale (funkcje sklejane z parametrem), asymptoty pionowe, poziome i ukośne.',
        'Pochodna funkcji: interpretacja geometryczna i fizyczna, obliczanie pochodnych funkcji elementarnych, pochodna sumy, iloczynu, ilorazu oraz funkcji złożonej.',
        'Zastosowania pochodnej: równanie stycznej do wykresu funkcji (w punkcie wykresu oraz przechodzącej przez punkt spoza wykresu), przedziały monotoniczności, ekstrema lokalne i globalne, zadania optymalizacyjne.'
    ]),
    makeKnowledgeChapter('math', 8, 'Planimetria', 'Plane geometry', 'Planimetria', [
        'Trójkąty: twierdzenie sinusów i cosinusów, twierdzenie Talesa, cechy podobieństwa i przystawania, stosunek pól figur podobnych, twierdzenie o dwusiecznej kąta wewnętrznego, wzory na pole trójkąta (m.in. wzór Herona, z promieniem okręgu wpisanego r i opisanego R).',
        'Okręgi i czworokąty: kąty środkowe, wpisane i kąt dopisany (między styczną a cięciwą), twierdzenie o stycznej i siecznej oraz o cięciwach, warunek wpisania okręgu w czworokąt i opisania okręgu na czworokącie, własności trapezów i równoległoboków.',
        'Dowody geometryczne: dowodzenie współliniowości punktów, prostopadłości prostych, równości odcinków i kątów.'
    ]),
    makeKnowledgeChapter('math', 9, 'Geometria analityczna', 'Analytic geometry', 'Geometria|analityczna', [
        'Wektory i proste: działania na wektorach, długość wektora, iloczyn skalarny i warunek prostopadłości wektorów, równanie kierunkowe i ogólne prostej, warunki równoległości i prostopadłości prostych, odległość punktu od prostej, kąt między prostymi.',
        'Okręgi i przekształcenia: równanie okręgu (postać kanoniczna i ogólna), wzajemne położenie prostej i okręgu oraz dwóch okręgów, styczna do okręgu, symetria osiowa, środkowa oraz jednokładność w układzie współrzędnych.'
    ], [], 'matura-geometria-analityczna'),
    makeKnowledgeChapter('math', 10, 'Stereometria', 'Solid geometry', 'Stereometria', [
        'Geometria w przestrzeni: kąt między prostą a płaszczyzną, kąt dwuścienny między płaszczyznami, twierdzenie o trzech prostych prostopadłych, wyznaczanie przekrojów graniastosłupów i ostrosłupów.',
        'Wielościany i bryły obrotowe: pola powierzchni i objętości graniastosłupów, ostrosłupów, walca, stożka oraz kuli, kula wpisana w bryłę i opisana na bryle, zadania optymalizacyjne w przestrzeni.'
    ]),
    makeKnowledgeChapter('math', 11, 'Kombinatoryka i rachunek prawdopodobieństwa', 'Combinatorics and probability', 'Kombinatoryka|i prawdop.', [
        'Kombinatoryka: reguła mnożenia i dodawania, permutacje (bez powtórzeń i z powtórzeniami), wariacje bez powtórzeń i z powtórzeniami, kombinacje.',
        'Rachunek prawdopodobieństwa: przestrzeń zdarzeń elementarnych, prawdopodobieństwo klasyczne, własności prawdopodobieństwa (P(A u B), P(A\')), niezależność zdarzeń, prawdopodobieństwo warunkowe, wzór na prawdopodobieństwo całkowite, wzór Bayesa, schemat Bernoulliego.'
    ], [], 'matura-kombinatoryka'),
    makeKnowledgeChapter('physics', 0, 'Wprowadzenie i analiza eksperymentalna', 'Introduction and experimental analysis', 'Wprowadzenie|i pomiary', [
        'Wielkości fizyczne: układ jednostek SI, rachunek jednostek i analiza wymiarowa, działania na wektorach (dodawanie, odejmowanie, rozkład na składowe).',
        'Opracowanie pomiarów: niepewność bezwzględna i względna, niepewności pomiarów złożonych, wyznaczanie stałych fizycznych ze współczynnika kierunkowego prostej dopasowanej do punktów pomiarowych.'
    ]),
    makeKnowledgeChapter('physics', 1, 'Kinematyka', 'Kinematics', 'Kinematyka', [
        'Ruch prostoliniowy: względność ruchu, droga a przemieszczenie, prędkość średnia i chwilowa, przyspieszenie, wykresy zależności x(t), v(t), a(t) i odczytywanie drogi jako pola pod wykresem v(t), ruch jednostajny i jednostajnie zmienny, swobodny spadek.',
        'Ruchy krzywoliniowe: rzut pionowy, poziomy i ukośny (zasięg, wysokość maksymalna, równanie toru), ruch jednostajny i zmienny po okręgu (okres, częstotliwość, prędkość kątowa omega, przyspieszenie dośrodkowe i styczne).'
    ], [], 'fizyka-rzuty'),
    makeKnowledgeChapter('physics', 2, 'Dynamika punktu materialnego', 'Dynamics of a material point', 'Dynamika|punktu', [
        'Zasady dynamiki Newtona: bezwładność, pierwsza, druga i trzecia zasada dynamiki, układy inercjalne oraz nieinercjalne (siła bezwładności).',
        'Rodzaje sił i układy ciał: siła ciężkości, siła sprężystości (prawo Hooke’a), siła tarcia statycznego i kinetycznego, ruch ciała na równi pochyłej, dynamika układów ciał połączonych (bloczki, nici), siła dośrodkowa w zakrętach i pętlach.',
        'Pęd i zasada zachowania pędu: popęd siły, zasada zachowania pędu dla układu izolowanego, zderzenia centralne sprężyste i doskonale niesprężyste, odrzut.'
    ], [], 'fizyka-dynamika'),
    makeKnowledgeChapter('physics', 3, 'Praca, moc, energia mechaniczna', 'Work, power and mechanical energy', 'Praca, moc|i energia', [
        'Praca i moc: praca stałej siły W = F * s * cos(alfa), praca siły zmiennej (np. siły sprężystości) jako pole pod wykresem F(x), moc chwilowa P = F * v i moc średnia.',
        'Energia i jej zachowanie: energia kinetyczna, energia potencjalna ciężkości i sprężystości, zasada zachowania energii mechanicznej, związek między pracą sił zewnętrznych (np. tarcia) a zmianą energii mechanicznej układu.'
    ]),
    makeKnowledgeChapter('physics', 4, 'Dynamika bryły sztywnej', 'Rigid-body dynamics', 'Dynamika|bryły sztywnej', [
        'Statyka i moment siły: środek masy, moment siły M = r x F, warunki równowagi bryły sztywnej (równowaga sił i momentów sił).',
        'Ruch obrotowy: moment bezwładności, twierdzenie Steinera, druga zasada dynamiki dla ruchu obrotowego (M = I * epsilon), energia kinetyczna ruchu obrotowego i toczenia bez poślizgu, moment pędu i zasada zachowania momentu pędu.'
    ], [], 'fizyka-bryla-sztywna'),
    makeKnowledgeChapter('physics', 5, 'Grawitacja i astronomia', 'Gravitation and astronomy', 'Grawitacja|i astronomia', [
        'Pole grawitacyjne: prawo powszechnego ciążenia Newtona, natężenie pola grawitacyjnego (wewnątrz i na zewnątrz jednorodnej kuli), energia potencjalna w centralnym polu grawitacyjnym (E_p = -GMm/r).',
        'Ruch ciał niebieskich i satelitów: pierwsza i druga prędkość kosmiczna, prawa Keplera, orbity kołowe i eliptyczne, satelity geostacjonarne, stan nieważkości i przeciążenia.'
    ], [], 'fizyka-grawitacja'),
    makeKnowledgeChapter('physics', 6, 'Drgania i fale mechaniczne', 'Oscillations and mechanical waves', 'Drgania|i fale', [
        'Ruch harmoniczny: równanie ruchu drgającego x(t) = A * sin(omega * t + phi_0), wykresy x(t), v(t), a(t), przemiany energii w ruchu harmonicznym, wahadło matematyczne i ciężarek na sprężynie, drgania tłumione i wymuszone, rezonans.',
        'Fale mechaniczne: fale podłużne i poprzeczne, długość fali, prędkość fazowa, równanie fali biegnącej, zasada Huygensa, odbicie, załamanie, dyfrakcja i interferencja fal, fala stojąca (struny i piszczałki), akustyka i efekt Dopplera.'
    ], [], 'fizyka-ruch-harmoniczny'),
    makeKnowledgeChapter('physics', 7, 'Termodynamika', 'Thermodynamics', 'Termodynamika', [
        'Gaz doskonały i przemiany: równanie stanu gazu doskonałego (Clapeyrona), ciśnienie i temperatura w ujęciu kinetyczno-molekularnym, izoterma, izobara, izochora i adiabata (wykresy w układach p(V), p(T), V(T)).',
        'Zasady termodynamiki i ciepło: energia wewnętrzna, pierwsza zasada termodynamiki, ciepło właściwe i molowe (C_p, C_V), bilans cieplny, przemiany fazowe (topnienie, parowanie, sublimacja), silniki cieplne, cykl Carnota i maksymalna sprawność, druga zasada termodynamiki.'
    ]),
    makeKnowledgeChapter('physics', 8, 'Elektrostatyka', 'Electrostatics', 'Elektrostatyka', [
        'Oddziaływania elektrostatyczne: zasada zachowania ładunku, elektryzowanie ciał, prawo Coulomba, zasada superpozycji sił i natężeń pola elektrostatycznego.',
        'Potencjał i kondensatory: potencjał i napięcie elektryczne, powierzchnie ekwipotencjalne, praca sił pola elektrostatycznego, ruch ładunku w polu jednorodnym, przewodniki w polu (ekranowanie), pojemność elektryczna, kondensator płaski, połączenia szeregowe i równoległe kondensatorów, energia pola elektrycznego.'
    ]),
    makeKnowledgeChapter('physics', 9, 'Prąd elektryczny', 'Electric current', 'Prąd elektryczny', [
        'Prawa obwodów prądu stałego: natężenie prądu, prawo Ohma, opór przewodnika i jego zależność od temperatury, łączenie oporników, pierwsze i drugie prawo Kirchhoffa.',
        'Praca, moc i źródła napięcia: praca i moc prądu elektrycznego, prawo Joule’a-Lenza, siła elektromotoryczna (SEM) i opór wewnętrzny ogniwa, zwarcie źródła, bocznikowanie amperomierza i poszerzanie zakresu woltomierza.'
    ]),
    makeKnowledgeChapter('physics', 10, 'Magnetyzm i indukcja elektromagnetyczna', 'Magnetism and electromagnetic induction', 'Magnetyzm|i indukcja', [
        'Pole magnetyczne: źródła pola magnetycznego (przewodnik prostoliniowy, pętla, zwojnica), wektor indukcji magnetycznej B, siła elektrodynamiczna, siła Lorentza, ruch cząstki naładowanej w jednorodnym polu magnetycznym (promień okręgu, okres obiegu, linia śrubowa).',
        'Indukcja i prąd przemienny: strumień indukcji magnetycznej, prawo indukcji elektromagnetycznej Faradaya, reguła Lenza, zjawisko samoindukcji i indukcyjność cewki, prąd przemienny sinusoidalny (wartości skuteczne napięcia i natężenia), budowa i zasada działania transformatora, widmo fal elektromagnetycznych.'
    ]),
    makeKnowledgeChapter('physics', 11, 'Optyka oraz fizyka atomowa i jądrowa', 'Optics, atomic and nuclear physics', 'Optyka, atom|i jądro', [
        'Optyka geometryczna: prawo odbicia, prawo załamania światła (Snelliusa), bezwzględny i względny współczynnik załamania, zjawisko całkowitego wewnętrznego odbicia, bieg promieni w pryzmacie i rozszczepienie światła białego, równanie soczewki cienkiej i zwierciadła sferycznego, powiększenie i konstrukcje obrazów.',
        'Optyka falowa i kwantowa: dyfrakcja na siatce dyfrakcyjnej, interferencja światła, polaryzacja (prawo Malusa, kąt Brewstera), energia i pęd fotonu, zjawisko fotoelektryczne zewnętrzne (praca wyjścia, napięcie hamowania), fale materii de Broglie’a.',
        'Fizyka atomowa i jądrowa: postulaty Bohra, poziomy energetyczne atomu wodoru, widma emisyjne i absorpcyjne, skład jądra atomowego, izotopy, deficyt masy i energia wiązania jądra, promieniotwórczość naturalna i sztuczna (reguły przesunięć dla rozpadów alfa, beta-, beta+), prawo rozpadu promieniotwórczego i czas połowicznego rozpadu, reakcje rozszczepienia i syntezy jądrowej.'
    ])
];

// ---------------------------------------------------------------------------
// DRZEWKO: prawdziwe zależności i etapy (edytuj tylko tę tabelę)
// [etap, [wymagane działy]]  -- wymagane działy muszą być w tym samym lub wcześniejszym etapie
// ---------------------------------------------------------------------------
const knowledgeMapStages = [
    { id: 1, label: 'Fundamenty', labelEn: 'Foundations' },
    { id: 2, label: 'Narzędzia', labelEn: 'Toolkit' },
    { id: 3, label: 'Rachunek i mechanika', labelEn: 'Calculus and mechanics' },
    { id: 4, label: 'Fizyka klasyczna', labelEn: 'Classical physics' },
    { id: 5, label: 'Pola i fizyka współczesna', labelEn: 'Fields and modern physics' }
];

const knowledgeMapTree = {
    'math-01':    [1, []],
    'math-02':    [1, ['math-01']],
    'math-03':    [1, ['math-01']],
    'physics-01': [1, ['math-01']],

    'math-04':    [2, ['math-01', 'math-03']],
    'math-05':    [2, ['math-01', 'math-03']],
    'math-06':    [2, ['math-03']],
    'math-07':    [2, ['math-03']],
    'math-12':    [2, ['math-01']],
    'physics-02': [2, ['physics-01', 'math-03', 'math-06']],

    'math-08':    [3, ['math-02', 'math-07']],
    'math-09':    [3, ['math-01', 'math-06']],
    'math-10':    [3, ['math-04', 'math-06']],
    'physics-03': [3, ['physics-02', 'math-06']],
    'physics-04': [3, ['physics-03']],

    'math-11':    [4, ['math-06', 'math-09']],
    'physics-05': [4, ['physics-04', 'math-10']],
    'physics-06': [4, ['physics-04', 'math-06']],
    'physics-07': [4, ['physics-04', 'math-06']],
    'physics-08': [4, ['physics-04', 'math-03']],
    'physics-09': [4, ['physics-04', 'math-10']],

    'physics-10': [5, ['physics-09']],
    'physics-11': [5, ['physics-10', 'physics-03', 'math-06']],
    'physics-12': [5, ['physics-07', 'physics-11', 'math-06']]
};

// układ: kolumna = etap, wiersze w kolejności z tabeli powyżej
const stageRowCounter = {};
Object.keys(knowledgeMapTree).forEach(id => {
    const ch = knowledgeMapChapters.find(c => c.id === id);
    const [stage, prerequisites] = knowledgeMapTree[id];
    ch.stage = stage;
    ch.prerequisites = prerequisites.slice();
    const row = stageRowCounter[stage] = (stageRowCounter[stage] || 0) + 1;
    ch.x = 145 + (stage - 1) * 220;
    ch.y = 150 + (row - 1) * 130;
});

// "used" i krawędzie wyprowadzone z prerequisites (także powiązania matematyka ↔ fizyka)
const chapterById = Object.fromEntries(knowledgeMapChapters.map(ch => [ch.id, ch]));
const knowledgeMapEdges = [];
knowledgeMapChapters.forEach(ch => {
    ch.prerequisites.forEach(from => {
        const parent = chapterById[from];
        if (!parent) return;
        parent.used.push(ch.id);
        knowledgeMapEdges.push({ from, to: ch.id, cross: parent.subject !== ch.subject });
    });
});

window.knowledgeMapNodes = knowledgeMapChapters;
window.knowledgeMapEdges = knowledgeMapEdges;
window.knowledgeMapStages = knowledgeMapStages;