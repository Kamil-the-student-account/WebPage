'use strict';

const SITE_URL = 'https://korepetycje-kowalewski.pl';

const ROUTES = {
    '/': {
        name: 'Strona główna',
        pl: {
            title: 'Korepetycje z matematyki i fizyki online | Kamil Kowalewski',
            description: 'Korepetycje online z matematyki i fizyki: matura podstawowa i rozszerzona, egzamin ósmoklasisty, studia, olimpiady. Kamil Kowalewski, AGH Kraków.'
        },
        en: {
            title: 'Online Maths & Physics Tutoring | Kamil Kowalewski',
            description: 'One-to-one online maths and physics tutoring for school exams, Olympiads and university study. Learn with Kamil Kowalewski, AGH Krakow.'
        }
    },
    '/zbiory-zadan/': {
        name: 'Zbiory zadań',
        pl: {
            title: 'Zadania maturalne PDF z matematyki i fizyki | Kamil Kowalewski',
            description: 'Darmowe zbiory zadań PDF do pobrania: matura rozszerzona z matematyki i fizyki oraz całki i granice z analizy matematycznej. Linki do arkuszy CKE.'
        },
        en: {
            title: 'Maths & Physics Exam Problem Sets | Kamil Kowalewski',
            description: 'Download original PDF problem sets for advanced mathematics and physics. Practise exam topics, calculus and step-by-step problem solving.'
        }
    },
    '/matematyka/': {
        name: 'Matematyka',
        pl: {
            title: 'Matematyka rozszerzona: wzory i zadania PDF | Kamil Kowalewski',
            description: 'Materiały do matury rozszerzonej i na studia: wzory z analizy, algebry, trygonometrii, geometrii i prawdopodobieństwa, zadania PDF i symulacja całki.'
        },
        en: {
            title: 'Advanced Mathematics Resources | Kamil Kowalewski',
            description: 'Study advanced mathematics with concise theory, formulas and examples in calculus, algebra, functions, geometry and probability.'
        }
    },
    '/fizyka/': {
        name: 'Fizyka',
        pl: {
            title: 'Fizyka rozszerzona: wzory i zadania PDF | Kamil Kowalewski',
            description: 'Materiały do matury z fizyki: wzory z mechaniki, grawitacji, termodynamiki i elektromagnetyzmu, zadania PDF oraz symulator rzutu ukośnego.'
        },
        en: {
            title: 'Advanced Physics Resources | Kamil Kowalewski',
            description: 'Explore advanced physics resources in mechanics, thermodynamics, electricity, magnetism and atomic physics, with theory and worked examples.'
        }
    },
    '/animacje-fizyka/': {
        name: 'Animacje fizyki',
        pl: {
            title: 'Animacje i symulacje z fizyki online | Kamil Kowalewski',
            description: 'Poznaj fizykę przez interaktywne symulacje. Zmieniaj parametry i obserwuj ruch, drgania, fale, obwody oraz zjawiska elektromagnetyczne.'
        },
        en: {
            title: 'Interactive Physics Simulations | Kamil Kowalewski',
            description: 'Explore physics with interactive simulations. Change parameters and observe motion, oscillations, waves, circuits and electromagnetic effects.'
        }
    },
    '/mapa-wiedzy/': {
        name: 'Mapa wiedzy',
        pl: {
            title: 'Mapa działów: matematyka i fizyka rozszerzona | Kamil Kowalewski',
            description: 'Interaktywna mapa działów i zagadnień z matematyki oraz fizyki rozszerzonej. Sprawdź powiązania między tematami i zaplanuj naukę do matury.'
        },
        en: {
            title: 'Mathematics & Physics Topic Map | Kamil Kowalewski',
            description: 'An interactive map of advanced mathematics and physics sections. Explore topic relationships and plan your learning path.'
        }
    },
    '/opinie/': {
        name: 'Opinie',
        pl: {
            title: 'Opinie o korepetycjach z matematyki i fizyki | Kamil Kowalewski',
            description: 'Opinie uczniów, maturzystów, studentów i rodziców o korepetycjach online z matematyki i fizyki, które prowadzi Kamil Kowalewski.'
        },
        en: {
            title: 'Student & Parent Reviews | Kamil Kowalewski',
            description: 'Read verified reviews from high school students, university learners and parents after online mathematics and physics lessons.'
        }
    },
    '/o-mnie/': {
        name: 'O mnie',
        pl: {
            title: 'Kamil Kowalewski – korepetytor matematyki i fizyki z AGH',
            description: 'Student Informatyki Stosowanej AGH w Krakowie, 2× laureat i 4× finalista olimpiad. Od 4 lat uczy matematyki i fizyki. Zobacz doświadczenie i edukację.'
        },
        en: {
            title: 'About Kamil – Maths & Physics Tutor | Kamil Kowalewski',
            description: 'Meet Kamil Kowalewski, an AGH student and mathematics and physics tutor. Read student reviews and learn about his teaching approach.'
        }
    },
    '/kontakt/': {
        name: 'Kontakt',
        pl: {
            title: 'Korepetycje online: cennik, terminy i kontakt | Kamil Kowalewski',
            description: 'Umów korepetycje online z matematyki lub fizyki. Sprawdź cennik, wolne terminy i zasady współpracy, napisz przez formularz albo zadzwoń.'
        },
        en: {
            title: 'Contact & Online Tutoring Availability | Kamil Kowalewski',
            description: 'Get in touch about online mathematics or physics tutoring. Ask about availability, lesson levels and exam preparation.'
        }
    }
};
