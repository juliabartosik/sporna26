# Sporna26

Responsywna strona internetowa obiektu Sporna26, prezentująca restaurację, SPA, gabinet lekarski oraz apartamenty.

**Demo:** https://juliabartosik.github.io/sporna26/

## Technologie

- Next.js (App Router)
- React
- TypeScript
- CSS Modules

Projekt stanowi jedną aplikację Next.js z osobnymi podstronami dla poszczególnych przestrzeni i wspólnymi komponentami.

## Uruchomienie lokalne

Wymagania: Node.js, npm i Git.

```bash
git clone https://github.com/juliabartosik/sporna26.git
cd sporna26
npm install
npm run dev
```

Aplikacja będzie dostępna pod adresem http://localhost:3000.

## Build produkcyjny

```bash
npm run build
npm run start
```

## Wersja statyczna (GitHub Pages)

PowerShell:

```powershell
$env:STATIC_PREVIEW = "true"
npm run build
Remove-Item Env:STATIC_PREVIEW
```

Pliki statyczne zostaną wygenerowane w katalogu `out/`.
