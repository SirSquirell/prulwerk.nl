# prulwerk.nl

Indexpagina van prulwerk.nl. Eén statisch bestand, geen buildstap, geen dependencies.
GitHub Pages serveert de root van `main`; een push is de deploy.

```
index.html            alles: opmaak, tekst en script
evenmatch.webp        schermafdruk voor de Even Match-kaart
asteria.webp          schermafdruk voor de Asteria-kaart, 600px breed
leto.webp             schermafdruk voor de Leto-kaart, 600px breed, demo op gegenereerde data
prijswacht.webp       schermafdruk voor de Prijswacht-kaart, 600px breed, het lijstscherm van de echte frontend met voorbeeldprijzen
klantwerk.webp        schermafdruk voor de kaart Klantwerk: schoonmaak, 600px breed, zonder naam, regio en prijzen
tokenburner.webp      schermafdruk voor de Tokenburner-kaart, 600px breed, bovenkant van de projectpagina in donker
fonts/                Archivo 700 en 900, Instrument Sans (variabel) en JetBrains Mono 400, zelf gehost, latin-subset
og.png                Open Graph-beeld, 1200x630, gerenderd met tools/make-og.mjs
robots.txt            alles toegestaan, verwijst naar de sitemap
sitemap.xml           één URL; lastmod met de hand bij een inhoudelijke wijziging
tools/check.mjs       meet overflow, console, externe hosts, fonts en afbeeldingsmaten in headless Chromium
tools/make-og.mjs     rendert og.png uit de zelfgehoste Archivo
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

Brandingsheet v1, augustus 2026. Donker is de basis.

| Rol | Donker | Licht |
|---|---|---|
| Pagina | `#050505` | `#F4F4F1` |
| Kaart | `#101010` | `#FFFFFF` |
| Tekst | `#F2F2F0` | `#12120F` |
| Tekst, label | `#83837E` | `#6B6B66` |
| Accent | `#C9F531` | `#A6D400` |
| Lijn en focus | `#C9F531` | `#718F00` |

De labelkleur is de lichtste tekst die nog als tekst gebruikt wordt (de labels boven de
projecten op 12px, de footer op 14px) en moet daarom 4,5:1 halen op elk vlak waar hij op
staat, ook op de tweede kaartlaag. `#83837E` haalt 5,35 / 5,00 / 4,62 op pagina, kaart en `#191919`;
`#6B6B66` haalt 4,86 / 5,36 / 4,56 op pagina, kaart en `#EDEDE9`. De oorspronkelijke
`#6B6B67` en `#86867F` uit brandingsheet v1 bleven op 3,1 tot 3,8 steken.

Lime is nooit een heel vlak: knoppen, onderstrepingen en de onderste balk in het icoon.
In licht is de accentkleur een tint dieper, en de lijnvariant nog een tint dieper omdat
een focusrand 3:1 moet halen op elk licht vlak, en de krapste is de tweede kaartlaag
`#EDEDE9`; `#A6D400` komt daar niet verder dan 1,6:1. Het
achtervoegsel `.nl` in de wordmark mag wel de volle accentkleur zijn, want een logotype
valt buiten WCAG 1.4.3.

Typografie volgens de brandingsheet: Archivo 900 voor koppen en 700 voor knoppen,
Instrument Sans voor lopende tekst, JetBrains Mono voor de labels boven de projecten.
Alle drie zelf gehost; de pagina doet geen verzoek naar een andere host.

Een kaart is sinds PW-13 een rij: label, naam, één alinea en twee links, met rechts de
schermafdruk op een vlak in de tweede kaartlaag. De oude kaart met drie feitregels bestaat
niet meer; wat een bezoeker moet weten over de status staat in het label of in de alinea.
Vanaf 980px staan de projecten als twee lijsten naast elkaar (PW-14), met de schermafdruk
onder de tekst; een oneven laatste project krijgt de volle breedte als rij.

Projecten houden hun eigen accent binnen hun eigen kaart, op twee plekken: in het
merkteken en als streep van 4px boven de schermafdruk. Even Match cyaan `#00D9F5`,
Asteria oranje `#F97038`, Leto paars `#B79CFF`, Prijswacht blauw `#5B9DFF`, Tokenburner vuuroranje `#FFA51F`. Leto,
Prijswacht en Tokenburner hebben geen lichte variant: als tekst komen die kleuren niet voor, en in het
merkteken staan ze op hun eigen donkere vlak. Een kaart zonder eigen merk krijgt een
streep in de labelkleur. De accenten staan los van het prulwerk-palet en gaan niet mee
in een rebrand van de indexpagina.

Een project toevoegen: kopieer een `<article class="project">` blok in `index.html` en
vervang het label (nummer, soort, één statuswoord), de naam, de alinea en de twee links.
Pas het aantal in de hero aan. De streep krijgt zijn kleur via een klasse `p-<naam>` die
`--stripe` zet. De schermafdruk is een los `.webp`-bestand in de root, hoogstens 600px
breed (hij wordt nooit breder getoond dan 380px), met `width` en `height` op de echte
maten.
Niets als data-URI in `index.html`; de kaartbeelden blijven losse bestanden.
Draai daarna `node tools/check.mjs` (Playwright globaal, zie het kopcommentaar van het script);
de uitkomst hoort in de story onder Test.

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
