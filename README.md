# prulwerk.nl

De indexpagina van prulwerk.nl. Statisch, geen buildstap.

- `index.html` is de pagina; `site.js` en `site.css` bouwen en stylen de galerij.
- `content/site.json` bevat de inhoud: de kop en de projecten, in volgorde. De schermafdrukken
  staan als losse `.webp`-bestanden in de root, het lettertype in `fonts/`.
- `/admin/` is het beheer: teksten, volgorde, projecten en schermafdrukken aanpassen zonder code.
  Het schrijft via de GitHub API naar deze repo, met een token dat alleen deze repo mag
  aanpassen (zie het inlogscherm).
- `og.png`, `robots.txt` en `sitemap.xml` staan in de root voor gedeelde links en zoekmachines.
- `docs/BACKLOG.md` is het backlog, PW-01 en verder; het eerstvolgende vrije nummer staat onderaan.
- `favicon*.svg`, `favicon-32.png` en `apple-touch-icon.png` zijn de iconenset.
- `CNAME` zet het custom domain voor GitHub Pages.
- `.nojekyll` slaat de Jekyll-verwerking over, die hebben we niet nodig.

## Publiceren

GitHub Pages serveert de root van `main`. Een push is genoeg, en een opslag in `/admin/`
is een commit op `main` en dus ook een deploy.

## Een project toevoegen

Eerst langs de portfolio-manager (`.claude/agents/portfolio-manager.md`): die bepaalt of het
project erop mag en of de links heen en terug kloppen. Het oordeel staat in
`docs/PORTFOLIO.md`. Dat geldt ook als je het via `/admin/` toevoegt.

Daarna via `/admin/` ("Project toevoegen"), of met de hand: een object in
`content/site.json` en een `.webp` van hoogstens 600px breed in de root, met `b` en `h`
op de echte maten. Controleer met `node tools/test-admin.mjs` en `node tools/check.mjs`
(Playwright globaal, zie het kopcommentaar).
