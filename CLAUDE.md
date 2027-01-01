# prulwerk.nl

Indexpagina van prulwerk.nl. Statisch, geen buildstap, geen dependencies.
GitHub Pages serveert de root van `main`; een push is de deploy.
De inhoud staat in `content/site.json` en wordt beheerd via `/admin/`.

```
index.html            de pagina: kop, hero met Grogg, lege galerij, voet, noscript-lijst
site.js               gedeelde weergave (galerij, kop, rij-indeling); index.html en admin laden hem
site.css              huisstijl en galerij; index.html en admin laden hem
content/site.json     enige bron van de inhoud: kop en projecten, in volgorde
admin/index.html      het adminportaal, één bestand, schrijft via de GitHub API naar deze repo
admin/logic.js        pure logica van de admin (validatie, plan voor de commit, opslaan); ook voor Node
evenmatch.webp        schermafdruk voor de Even Match-kaart, 600px breed
asteria.webp          schermafdruk voor de Asteria-kaart, 600px breed
leto.webp             schermafdruk voor de Leto-kaart, 600px breed, demo op gegenereerde data
prijswacht.webp       schermafdruk voor de Prijswacht-kaart, 600px breed, echte frontend met voorbeeldprijzen
klantwerk.webp        schermafdruk voor de kaart Klantwerk: schoonmaak, 600px breed, zonder naam, regio en prijzen
tokenburner.webp      schermafdruk voor de Tokenburner-kaart, 600px breed
penalty.webp          het voorbeeldbord voor de Penalty Trader-kaart, 600px breed, verzonnen spelers
<id>-<tijdstempel>.webp   beelden die de admin heeft geüpload, in de root
grogg.webp            Grogg boven in de pagina, 343 x 264, transparant
fonts/                Plus Jakarta Sans (variabel 200 tot 800, latin-subset)
og.png                Open Graph-beeld, 1200x630, groene stijl: wordmark, Grogg en tekstballon; gerenderd met tools/make-og.mjs
robots.txt            alles toegestaan behalve /admin/, verwijst naar de sitemap
sitemap.xml           één URL; lastmod met de hand bij een inhoudelijke wijziging
tools/check.mjs       meet overflow, console, externe hosts, font en afbeeldingsmaten in headless Chromium
tools/test-admin.mjs  test de logica van de admin en site.js met nagebootste fetch, zonder dependencies
tools/make-og.mjs     rendert og.png uit Plus Jakarta Sans en grogg.webp
docs/BACKLOG.md       genummerde stories, PW-01 en verder
docs/PORTFOLIO.md     register: per project het oordeel van de portfolio-manager en de links heen en terug
.claude/agents/portfolio-manager.md   de poortwachter zelf, read-only
favicon.svg           merkteken donker, drie balken
favicon-light.svg     merkteken licht
favicon-32.png        vaste 32px, balken op hele pixels zodat de tab scherp blijft
apple-touch-icon.png  180px vol vlak, iOS maskeert de hoeken zelf
CNAME                 prulwerk.nl
.nojekyll             Jekyll overslaan
```

## Huisstijl

Licht, groen, met foto's en weinig tekst. Geen donkere modus en geen schakelaar. Het
ontwerp kwam uit een mockup van 21 december 2026; de oude brandingsheet v1 (donker, lime,
Archivo, projectaccenten) is vervallen.

| Rol | Waarde |
|---|---|
| Grond | `#EAF4EE` |
| Tweede grond (achter beelden) | `#DDEDE3` |
| Tekst | `#173F2D` |
| Tekst, secundair | `#3F6351` |
| Accent | `#1F7A4D` |
| Lijnen en randen van vlakken | `#BFDCCB` |
| Vlak | `#FFFFFF`, rand 1,5px lijnkleur, radius 22px |

Knoppen zijn volledig rond: primair accent met wit, secundair wit met rand. Lettertype
Plus Jakarta Sans, zelf gehost (`fonts/plus-jakarta-sans.woff2`, `font-weight: 200 800`,
`font-display: swap`); de pagina doet geen verzoek naar een andere host. Randen van
invoervelden in de admin zijn donkerder (`#5F8A72`) omdat `#BFDCCB` geen 3:1 haalt.
Beweging is subtiel (entree, hover-zoom alleen bij `(hover: hover)`, `:active` op knoppen)
en valt weg bij `prefers-reduced-motion`. In de admin schuiven kaarten naar hun plek bij
omhoog, omlaag en verwijderen (FLIP), glijdt de balk met niet-opgeslagen wijzigingen in en uit,
en veert Grogg in na een geslaagde opslag; alleen `transform` en `opacity`. De favicons zijn de
oude iconenset en bleven ongewijzigd. `og.png` is op 21 december opnieuw gemaakt in deze stijl.

Bovenaan staat Grogg met een tekstballon met de kop. De projecten staan als fotogalerij met
ritme (`planRows` in `site.js`): eerst twee naast elkaar (7 : 5, beeld 4:3 en 1:1), dan drie
staand (3:4), en zo verder. Blijft er van een rij minder over: één wordt een brede band
(beeld links ca. 40%), twee een paar, drie een rij van drie. Zeven projecten geven 2, 3, 2.
Op telefoonbreedte (tot 720px) stapelt alles. Per project staat er alleen het beeld, de
naam, één regel, eventueel één statuswoord als pil, en hoogstens één knop.

## Inhoud en admin

`content/site.json` is de enige bron: `kop`, `kopAccent` en `projecten` (de volgorde in de
array is de volgorde op de site). Per project `id`, `naam`, `regel`, `status`, `knop`,
`url`, `beeld`, `b`, `h` en `alt`. `b` en `h` zijn de echte maten van het beeld; ze staan in
`site.json` (en worden door de admin bij het uploaden bepaald) en worden als `width` en
`height` op de `<img>` gezet. Een project zonder url heeft geen knop.

`index.html` haalt `content/site.json` op en bouwt de galerij met DOM-methodes. Alle tekst
gaat via `textContent` en `setAttribute`, nooit via `innerHTML`, en alleen `https:`-links en
beeldnamen die aan `^[a-z0-9][a-z0-9._-]*\.(webp|png|jpg|jpeg)$` voldoen worden getoond. Dat
staat in `site.js`, want `site.json` wordt door de admin geschreven.

`/admin/` (noindex, `Disallow` in `robots.txt`) is een statische pagina die zonder server
rechtstreeks naar deze repo schrijft via `api.github.com`. Het is de enige plek op de site
die een andere host aanroept; `index.html` doet dat nooit. De eigenaar logt in met een
fine-grained token op alleen `SirSquirell/prulwerk.nl` met Contents: Read and write, dat
in `localStorage` ("onthoud") of `sessionStorage` staat en nergens anders heen gaat. Opslaan
is één commit op `main` via de Git Data API, zonder force; is `site.json` op `main`
intussen veranderd, dan meldt de admin dat en overschrijft hij niets.

Wat de admin wel en niet verwijdert: een beeld verdwijnt alleen als geen project het meer
gebruikt, het uit een eerdere admin-upload komt (naam eindigt op `-<cijfers>.webp`, of
`.jpg` bij de JPEG-terugval) en het in de vorige `site.json` stond. De zes oorspronkelijke
beelden, `grogg.webp`, `og.png` en alle andere bestanden verwijdert hij nooit.

De admin heeft een eigen test: `node tools/test-admin.mjs` (validatie, id's, volgorde,
de tree, een geweigerde PATCH). Het opslaan naar GitHub zelf is alleen met een echt token te
proberen. Draai na een wijziging aan opmaak of projecten ook `node tools/check.mjs`
(Playwright globaal, zie het kopcommentaar van het script); de uitkomst hoort in de story
onder Test.

### Een project toevoegen

Via `/admin/`: "Project toevoegen", naam, regel, eventueel status, knoptekst en url, een alt-tekst
en een beeld (de admin verkleint naar hoogstens 600px breed en maakt er WebP van), daarna
Opslaan. Zonder admin: een object in `content/site.json` en een `.webp` van hoogstens 600px
in de root, met `b` en `h` op de echte maten. Niets als data-URI.

### Na elke rebrand een nieuw beeld

Verandert het uiterlijk van een project, dan hoort er in dezelfde ronde een nieuwe
schermafdruk op deze site. Een rebrand is pas klaar als die er staat. Neem hem van de echte
app of pagina, met de nieuwe stijl live of klaar om live te gaan, 600px breed als WebP, en
werk in `content/site.json` ook `b`, `h` en `alt` bij. Zet beide tegelijk live. Kijk bij elke
wijziging aan deze site of de andere beelden nog kloppen.

| Beeld | Gemaakt | Toont |
|---|---|---|
| `evenmatch.webp` | 28 dec 2026 | versie 0.05.0, groene stijl |
| `tokenburner.webp` | 28 dec 2026 | de groene pagina van 24 december |
| `asteria.webp` | 29 dec 2026 | versie 0.75.0, groene stijl, demogegevens |
| `leto.webp` | 29 dec 2026 | groene stijl (US-158), demogegevens |
| `prijswacht.webp` | 29 dec 2026 | groene stijl, echte frontend, nagebootste API, voorbeeldprijzen |
| `penalty.webp` | 1 jan 2027 | het scorebord met verzonnen spelers |
| `klantwerk.webp` | 11 nov 2026 | niet vergeleken, de repo van de klant is privé |

**De regel over de portfolio-manager blijft gelden voor elk nieuw project en elke nieuwe
link, ook als die via de admin wordt toegevoegd.** De admin kan dat niet afdwingen: de
poort staat bij wie hem gebruikt. Dus eerst een oordeel van de agent, in `docs/PORTFOLIO.md`,
en dan pas toevoegen.

## Portfolio-manager

Geen kaart, en geen nieuwe link van of naar prulwerk.nl, zonder oordeel van de agent
`portfolio-manager` (`.claude/agents/portfolio-manager.md`, read-only). Hij toetst of een
project erop mag (werkt voor een vreemde, af genoeg, nuttig, netjes, akkoord bij andermans
werk, eerlijk), of de link terug klopt, en hij kan blokkeren. Het oordeel staat per project
in `docs/PORTFOLIO.md`; werk dat bij in dezelfde commit als de kaart. ONDER VOORWAARDEN met
een open "eerst"-voorwaarde en BLOKKEREN gaan niet naar `main`. Alleen Mathijs heft een
blokkade op.

Draait de sessie vanuit een andere repo, dan bestaat de agent daar niet als subagent. Geef
dan een losse agent de tekst van het agentbestand mee, of loop de toets zelf langs en zet
in het register dat het geen onafhankelijk oordeel is.

## Domeinbeheer

**Er is een skill `prulwerk-admin` met het volledige runbook.** Gebruik die voor alles wat
DNS, Cloudflare, Vimexx, GitHub Pages, HTTPS of een nieuw subdomein raakt. Hij bevat de
complete recordinventaris (`references/zone.md`), de diagnosestappen
(`references/diagnose.md`) en `scripts/check-domain.py`. Wat hieronder staat is een
samenvatting zodat een sessie zonder die skill niet blind is, geen vervanging ervan.

### Vaste feiten

| Wat | Waarde |
|---|---|
| Registratie | Vimexx; klantnummer staat in de skill |
| DNS | Cloudflare, Free plan |
| Cloudflare account- en zone-id | in de skill `prulwerk-admin`, `references/zone.md` en `references/environment.md` |
| Nameservers | `jocelyn.ns.cloudflare.com`, `lynn.ns.cloudflare.com` |
| Nameserverset bij Vimexx | `(3089469) Cloudflare`, **niet** als accountstandaard |
| GitHub-account | `SirSquirell` |
| Pages-doel voor CNAME's | `sirsquirell.github.io` |
| Hostingpakket | bij Vimexx, **niet opzeggen**, de MX hangt eraan; pakketnummer in de skill |

Account-, pakket- en zone-id's staan bewust niet in deze repo: hij is publiek en Pages serveert ook dit bestand.

### Elk subdomein is een eigen repo

Repo-naam is de hostnaam, publiek, met in de root een `CNAME` die alleen die hostnaam
bevat, plus een leeg `.nojekyll`. In Cloudflare één record: `CNAME <naam> →
sirsquirell.github.io`, TTL auto, proxy uit. Pages: Deploy from a branch, `main`, `/ (root)`.
Geen deploy-workflow; de root wordt rechtstreeks geserveerd.

| Hostnaam | Repo |
|---|---|
| `prulwerk.nl`, `www` | `SirSquirell/prulwerk.nl` (deze repo) |
| `evenmatch.prulwerk.nl` | `SirSquirell/Teamkiezeer` |
| `asteria.prulwerk.nl` | `SirSquirell/asteria.prulwerk.nl` |
| `demo.asteria.prulwerk.nl` | `SirSquirell/Claudiclaude` |
| `leto.prulwerk.nl` | `SirSquirell/leto.prulwerk.nl` (de extensie zelf staat in `SirSquirell/Trading212helper`, privé) |
| `prijs.prulwerk.nl` | `SirSquirell/prijs.prulwerk.nl` (frontend in de root, Worker in `worker/`) |
| `tokenburner.prulwerk.nl` | `SirSquirell/tokenburner.prulwerk.nl` |
| `penalty.prulwerk.nl` | Cloudflare Worker `penalty-prulwerk`, geen Pages |

### Wat je niet doet

- **De proxy aanzetten.** Cloudflare zet nieuwe A-, AAAA- en CNAME-records standaard op
  geproxied. Met de oranje wolk kan GitHub geen certificaat uitgeven en gaat mail stuk. Zet
  expliciet `proxied: false` en loop na een scan of import elke regel apart na.
- **Een CAA-record toevoegen.** Er staat er bewust geen. Een CAA die Let's Encrypt uitsluit
  blokkeert het certificaat van GitHub Pages. Verschijnt er een die niemand heeft
  aangevraagd, meld dat en verwijder hem niet zonder overleg.
- **De mailrecords aanraken.** De `MX`, de `TXT` op `@`, `_dmarc` en `x._domainkey`, en de
  A/AAAA op `mail`, `smtp`, `pop` en `ftp`. Exacte waarden staan in de skill. Eén wijziging
  per keer, en mailwijzigingen apart van al het andere.
- **De delegatie omzetten voordat de nieuwe nameservers de zone werkelijk antwoorden.** Een
  dashboardstatus is een belofte, een antwoord van een nameserver is bewijs. Een zone die
  via de API is aangemaakt staat op `initializing` en bedient dan niets: de nameservers
  antwoorden REFUSED en resolvers maken daar SERVFAIL van, ook voor mail. Controleer op
  `pending` of `active`, niet op "de zone bestaat".
- **De Cloudflare-nameserverset als accountstandaard zetten bij Vimexx.**
  `prulwerk.online` staat in hetzelfde account, hoort niet bij deze zone en staat nog op de
  nameservers van ZXCS. Die wordt anders meegesleept.
- **Het domein verhuizen of het hostingpakket opzeggen.** Alleen de DNS staat bij
  Cloudflare; de registratie blijft bij Vimexx.

### Diagnose

Begin met `scripts/check-domain.py <hostnaam>` uit de skill. SERVFAIL op elke naam is
vrijwel altijd de delegatie of de zonestatus, geen propagatievertraging: een vertraging
geeft oude antwoorden of NXDOMAIN. Werkt één naam niet en de rest wel, dan is het dat ene
record plus de Pages-instellingen van de bijbehorende repo.

Verandert de recordlijst of komt er een subdomein bij, werk dan de tabel hierboven én
`references/zone.md` in de skill bij. Een runbook dat achterloopt is gevaarlijker dan geen
runbook, want er wordt wel op vertrouwd.
