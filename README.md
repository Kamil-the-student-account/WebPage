# korepetycje-kowalewski.pl

Każda podstrona ma własny plik `index.html` z gotową treścią. Te pliki tworzy generator, więc nie edytuj ich ręcznie: następne zbudowanie strony nadpisze zmiany.

## Gdzie co zmienić

| Co | Plik |
| --- | --- |
| Treść podstron | `szablony/pages.js` |
| Opinie | `szablony/reviews.js` |
| Karty i powtarzalne elementy | `szablony/components.js` |
| Menu, stopka, znaczniki w `<head>` | `szablony/layout.html` |
| Tytuły i opisy dla Google | `js/routes.js` |
| Dane strukturalne, w tym cena lekcji | `szablony/structured-data.mjs` |
| Zbiory zadań, wzory, galeria | `js/data.js` |
| Tłumaczenia na angielski | `js/i18n.js` |
| Polityka prywatności | `polityka-prywatnosci.html` |

## Budowanie i podgląd

Raz, po pobraniu projektu:

```
npm install
```

Po każdej zmianie:

```
npm run build
```

Podgląd pod adresem http://localhost:3000:

```
npm start
```

Stronę można też otworzyć z WebStorma (`index.html` → ikona przeglądarki).

W szablonach adresy zapisuj od ukośnika, np. `/img/logo.jpg` albo `/kontakt/`. Generator sam zamienia je na względne, dzięki czemu strona działa i pod domeną, i w podfolderze.

## Publikacja

GitHub Pages publikuje pliki prosto z repozytorium, więc wygenerowane pliki `index.html`, `css/tailwind.css` i `sitemap.xml` trzeba zatwierdzić razem ze zmianami.

## Nowa podstrona

1. Dodaj adres, tytuł i opis w `js/routes.js`.
2. Dodaj funkcję z treścią w `szablony/pages.js`.
3. Przypisz ją do adresu w `PAGE_RENDERERS` w `build.mjs`.
4. Dodaj link w menu w `szablony/layout.html`.
