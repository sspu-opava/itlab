# ITLAB — mikrolaboratoře pro informatiky

Portál s pěti samostatnými interaktivními tutorialy. Jde o statický web bez závislostí na buildu; každý tutorial je vlastní `index.html`.

## Obsah

| Adresa | Téma |
| --- | --- |
| [`python/`](python/) | Python: řetězce, seznamy a slovníky |
| [`pw-lab/`](pw-lab/) | Playwright Lab — deset experimentů s automatizací webu |
| [`scraping/`](scraping/) | Playwright v Pythonu — získávání dat z webů |
| [`faker-mysql/`](faker-mysql/) | Faker a import testovacích dat do MySQL |
| [`cmd/`](cmd/) | Interaktivní laboratoř Windows CMD |

Úvodní stránka je v kořenovém `index.html`. Značka, styly a filtrování katalogu jsou v `assets/`.

## Publikování na GitHub Pages

1. Nahraj repozitář na GitHub na větev `main`.
2. V **Settings → Pages → Build and deployment** nastav jako zdroj **GitHub Actions**.
3. Pracovní postup `.github/workflows/pages.yml` při každém pushi na `main` sestaví veřejný obsah a nasadí jej. Nasazení lze spustit také ručně na kartě **Actions**.

Adresa zveřejněného webu se zobrazí v **Settings → Pages** a u dokončeného běhu workflow. Do nasazení se kopíruje pouze portál, jeho grafické podklady a pět adresářů s tutoriály.

## Úpravy

Obsah tutoriálů je samostatný; upravuj příslušný soubor `index.html`. Katalog na úvodní stránce se spravuje v `index.html` a jeho vzhled v `assets/site.css`.
