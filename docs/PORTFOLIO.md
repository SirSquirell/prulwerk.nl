# Portfolio-register prulwerk.nl

Wat op de indexpagina staat, mag staan of is tegengehouden, en hoe de links heen en terug
ervoor staan. Het oordeel komt van de agent `portfolio-manager`
(`.claude/agents/portfolio-manager.md`); wie de kaart bouwt, zet het hier neer in dezelfde
commit. De punten verwijzen naar de toets in dat bestand.

Een kaart gaat niet naar `main` zonder rij met TOELATEN, of met ONDER VOORWAARDEN waarvan
elke "eerst"-voorwaarde is afgevinkt. Een BLOKKEREN heft alleen Mathijs op, en dat staat
hier dan met datum.

Deze repo is publiek en Pages serveert ook dit bestand: geen namen van personen, en werk
voor een ander staat hier zonder naam.

| Project | Soort | Stand, 21 dec 2026 | Link heen | Link terug |
|---|---|---|---|---|
| Even Match | eigen | ONDER VOORWAARDEN: live nalopen | `evenmatch.prulwerk.nl` | footer, sinds 0.04.3 |
| Asteria | eigen | ONDER VOORWAARDEN, 29 dec 2026: samen met 0.75.0 live; live nalopen | `asteria.prulwerk.nl` | wordmark in de kop, ook in de handleiding |
| Leto | eigen | ONDER VOORWAARDEN, 29 dec 2026: samen met de groene versie live; live nalopen en opnieuw langs als de API-voorwaarden beantwoord zijn | `leto.prulwerk.nl`, knop naar de demo | wordmark in de kop en footer |
| Prijswacht | eigen | ONDER VOORWAARDEN, 29 dec 2026: er komen geen prijzen binnen en de kaart zegt dat; weg als dat op 31 jan 2027 nog zo is, Mathijs beslist; live nalopen | `prijs.prulwerk.nl` (inlogscherm), knop Inloggen | wordmark rechtsboven |
| Klantwerk: schoonmaak | voor een ander, anoniem | ONDER VOORWAARDEN: "eerst" afgevinkt; opnieuw langs zodra de site live gaat | geen | geen, hoort ook niet op de echte site (punt 9) |
| Tokenburner 4000 | eigen | ONDER VOORWAARDEN, 21 dec 2026: "eerst" afgevinkt; opnieuw langs bij een download en uiterlijk 31 jan 2027 | `tokenburner.prulwerk.nl` | wordmark in de kop, knop en footer |
| De Penalty Trader | eigen, voor een vriendengroep | BLOKKEREN op punt 3 en 10, door Mathijs opgeheven op 1 jan 2027 | `penalty.prulwerk.nl` | footer |
| Notch PoC | eigen | BLOKKEREN als eigen kaart, 5 dec 2026; de zin op de kaart van Tokenburner 4000 is vervallen met de nieuwe huisstijl | geen | geen |
| Admin (`/admin/`) | beheer, geen kaart | ONDER VOORWAARDEN, 21 dec 2026: mag mee, met later-punten | geen, `noindex` | geen |

De agent is zeven keer langs geweest: twee keer op 11 november, één keer op 12 november, na
het nieuwe ontwerp (PW-13), op 21 december na de nieuwe huisstijl (PW-15) en op 28 december bij de nieuwe beelden
(PW-17) en twee keer op 29 december: het beeld van Prijswacht (PW-18) en de groene beelden (PW-19). Telkens op de
repo's van de projecten. De live adressen waren vanuit de sessie niet bereikbaar, dus punt 1
en 2 zijn nergens live gezien.
`tools/check.mjs` is door de bouwende sessie gedraaid en groen (punt 7).

## Negende ronde, 1 januari 2027: De Penalty Trader (PW-20)

Langsgelopen door de bouwende sessie, dus geen onafhankelijk oordeel: BLOKKEREN. De bot werkt
alleen in één besloten server (punt 3) en de site staat op noindex (punt 10). Mathijs kreeg die
twee bezwaren te zien en hief de blokkade op 1 januari 2027 op.

- [x] **Eerst:** de kaart zegt "besloten", het beeld heeft verzonnen spelers.
- [x] **Eerst:** de site opent zonder account en blijft noindex.
- Het klassement op het doel toont weergavenamen en picks van de spelers, zonder profielfoto's.

## Zevende ronde, 29 december: de groene beelden (PW-19)

Asteria, Leto en Prijswacht: alle drie ONDER VOORWAARDEN, niets geblokkeerd. Alleen beelden en
alt-teksten zijn nieuw.

- [x] **Eerst:** `node tools/check.mjs` groen, register, story en beeldentabel in dezelfde commit.
- [x] **Eerst, Leto:** het beeld zei "Positions held 7" en "9 open today". De app telt nu de open
  posities, beeld en alt-tekst zijn opnieuw gemaakt. De agent heeft die tweede opname niet gezien.
- [ ] **Eerst, bij livegang:** het project staat live voordat het beeld hier komt.
- [ ] Links en doelen live nalopen.
- [x] Prijswacht: het inlogscherm belooft geen meldingen en kortingsoordeel meer.
- Suggestie: op de kaart van Asteria ziet een ziende bezoeker niet dat het demogegevens zijn.

## Achtste ronde, 29 december: Prijswacht ligt stil

ONDER VOORWAARDEN. Volgens `docs/status.md` in de projectrepo komen er geen prijzen binnen: de
enige winkellink, bij bol, weigert sinds oktober. "Volgt prijzen" was dus niet waar. De regel en
de alt zijn aangepast, en het beeld is opnieuw gemaakt van de versie die live staat.

- [ ] Mathijs beslist of de kaart blijft. Advies: weg als er op 31 januari 2027 nog geen echte
  prijzen binnenkomen.
- [ ] Opnieuw langs na de Worker-deploy. Pas als er prijzen binnenkomen mag "Volgt" terug.
- [ ] Prijswacht: "Ik let op de prijs" op het inlogscherm belooft te veel zolang hij stilligt.

## Zesde ronde, 29 december: het beeld van Prijswacht (PW-18)

Oordeel van de agent: ONDER VOORWAARDEN, niets blokkeert. Beeld, regel en alt-tekst passen bij
de frontend in de repo.

- [x] **Eerst:** `node tools/check.mjs` groen, register en story in dezelfde commit.
- [x] Nagaan of de Worker nog verzamelt; zo niet, dan moet "Volgt" weg.
- [x] MediaMarkt staat niet meer in het beeld (PW-19).
- [ ] Link en inlogscherm live nalopen.
- Ook in dit beeld staan winkel- en merknamen (Coolblue, MediaMarkt). De agent leest het
  besluit van 21 december door naar dit beeld; een nieuw akkoord is dat niet.

## Vijfde ronde, 28 december: nieuwe beelden (PW-17)

Alleen de beelden en alt-teksten van Even Match en Tokenburner 4000 zijn nieuw; tekst en
links zijn dezelfde. Oordeel van de agent: beide ONDER VOORWAARDEN, niets blokkeert.

- [x] Even Match: beeld, alt-tekst en kaarttekst kloppen met 0.05.0, en die versie stond live
  voordat het nieuwe beeld hier kwam.
- [x] Even Match: Mathijs gaf op 28 december akkoord voor livegang, met de echte clublogo's
  (FC Utrecht en sc Heerenveen) in beeld.
- [x] Tokenburner 4000: beeld, alt-tekst en kaarttekst kloppen met de pagina in de repo.
- [ ] Tokenburner 4000: opnieuw langs bij een download en uiterlijk 31 januari 2027.

## Derde ronde, 12 november: het nieuwe ontwerp

Alle vijf de kaarten zijn herschreven. De drie feitregels per kaart zijn weg; wat daarvan
moest blijven staat in het label boven de naam of in de alinea. Oordeel van de agent:
niets blokkeert. In geen van de vijf teksten is een bewering bijgekomen of sterker
geworden, en de voorbehouden waar de besluiten van 11 november op rustten staan er nog.

- De streep boven de schermafdruk in het projectaccent: geen bezwaar op punt 7, het accent
  blijft binnen de eigen kaart. Dat paars en blauw daarmee buiten het merkteken staan is
  een wijziging van de huisstijl; die hoort bij het ontwerp dat Mathijs koos.
- Het aantal in de hero en de nummering: punt 6 ok, het telt deze pagina zelf.
  `tools/check.mjs` bewaakt het.
- De heroregel was in het ontwerp een kaal aantal onder "die af zijn". Op aanwijzen van de
  agent staat de lat er weer bij: "Vijf stuks, af genoeg om te delen."

Na de derde ronde zijn de projecten vanaf 980px als twee lijsten naast elkaar gezet
(PW-14). Dat is alleen opmaak: tekst, links en schermafdrukken zijn dezelfde, dus de agent
is daarvoor niet opnieuw langs geweest.

## Even Match

- [x] Tekst rechtgezet, besluit Mathijs: twee tegen twee, en de app zegt hoe ver de
  squad-ratings uit elkaar liggen. De rating filtert niet, alleen de sterren. Door de agent
  nagelezen: klopt.
- [x] De twee clublogo's in `evenmatch.webp` zijn door Mathijs aanvaard: het is een
  schermafdruk van de app, de repo zelf commit ze niet (punt 5).
- [x] Link terug (punt 8): 0.04.3 staat op `main` van de Even Match-repo.
- [x] Derde ronde: beide zinsdelen van het besluit staan er nog; het label "werkt offline"
  klopt met de repo. De schermafdruk staat onafgesneden in zijn vlak, zodat het oordeel
  "net aan" op elke breedte te zien is.
- [ ] Live nalopen (punt 1 en 2).

## Asteria

- [x] Derde ronde: dezelfde drie beweringen als voorheen, korter. Klopt met de site.
- [ ] Live nalopen (punt 1 en 2). In de repo is niets gevonden wat tegenhoudt.
- Suggestie van de agent: de alt-tekst van de schermafdruk zegt niet dat het demogegevens
  zijn.

## Leto

Eerste ronde: BLOKKEREN. De kaart beval een extensie aan die niemand kan installeren en
zei dat niet, terwijl de Leto-site er zelf eerlijk over is.

- [x] Besluit Mathijs: kaart eerlijk maken. De kaart zegt dat hij af is maar nog niet te
  installeren, en "Probeer de demo" is de hoofdknop. Door de agent nagelezen: klopt.
- [x] Derde ronde: het voorbehoud staat in het label ("nog niet te installeren") en als
  slotzin van de alinea. Klopt met de site.
- [ ] Opnieuw langs zodra de vraag over de API-voorwaarden van Trading 212 beantwoord is.
- [ ] Live nalopen (punt 1 en 2).

## Prijswacht

Eerste ronde: BLOKKEREN. Privé, achter inlog, zonder demo (punt 1 en 2); de kaart noemde
functies die nog niet gebouwd zijn (punt 6); en de pagina is noindex terwijl de kaart hem
vindbaar maakt (punt 10).

- [x] Besluit Mathijs: tekst rechtzetten, de kaart blijft. De kaart noemt alleen wat nu
  werkt en zegt wat er nog niet is, en Broncode is de hoofdknop. Door de agent nagelezen:
  de tekst klopt.
- [x] Mathijs heeft daarmee ook de blokkade op punt 1 en 10 opgeheven: de schermafdruk, de
  titel en de link "Bekijk Prijswacht" gaan nog steeds naar het inlogscherm. De kaart zegt
  dat erbij.
- [x] Derde ronde: "op uitnodiging" staat in het label, "zonder account zie je alleen het
  inlogscherm" en "komen nog" in de alinea. De datum, de winkelnamen en "bol blokkeert
  nog" zijn geschrapt; de kaart noemt geen winkels meer. In de schermafdruk staat een
  regel "laagst bij bol": die valt op elke breedte buiten de uitsnede (nagemeten door de
  bouwende sessie).
- [x] Uiterlijk 27 november 2026 opnieuw langs: gebeurd op 29 december (PW-18). Aftelling en
  Black Friday-tekst staan niet meer op de kaart.
- Niet nagegaan: of de Worker nog verzamelt. "Volgt de prijs" staat in de tegenwoordige
  tijd.
- [ ] Live nalopen (punt 1 en 2).

## Klantwerk: schoonmaak

Eerste ronde: BLOKKEREN, op een versie met de naam en het beeldmerk van de klant en een
link naar haar demo. Besluit Mathijs daarna, letterlijk: "maak maar anoniem en de pagina
zelf hoeft niet indexed te zijn". Uitgevoerd als een kaart zonder naam, beeldmerk, regio,
tarief en link.

Tweede ronde: ONDER VOORWAARDEN. Kaart en werkmap zijn anoniem en de beweringen kloppen.

- [x] **Eerst:** één open punt bij Mathijs, niet in deze publieke repo beschreven.
  Afgevinkt door Mathijs op 12 november 2026: op de vraag of het open punt uit dit
  register is afgehandeld antwoordde hij "Ja, mag mee". De inhoud staat niet in deze repo
  en is niet door de agent nagegaan.
- [x] De bouwer had in dezelfde commit de toets en CLAUDE.md verruimd met een algemene
  regel voor anoniem klantwerk. Dat was breder dan het besluit over deze ene kaart en is
  er weer uit.
- [x] De alt-tekst omschrijft de schermafdruk zonder de kop van de site te citeren, en de
  kaart zegt dat de site nog niet live is.
- [x] Derde ronde: de ingekorte tekst is een deelverzameling van wat in de tweede ronde is
  nagelezen. "Nog niet live" staat in het label, de reden voor geen naam en geen link als
  slotzin.
- [ ] Opnieuw langs zodra de site van de klant live gaat: "nog niet live" klopt dan niet
  meer.
- Opmerking van de agent, geen blokkade: zonder link kan een bezoeker er niets mee, het is
  een referentie en geen "ding dat af is". Wat hem zou redden is een demo onder een
  verzonnen naam en verzonnen tarieven als knop. Dat is de keuze van Mathijs.
- Punt 5 rust op het besluit van Mathijs, niet op akkoord van de klant.

## Tokenburner 4000

Eerste ronde, 2 december 2026: ONDER VOORWAARDEN. Eigen werk. Het oordeel komt van een losse
agent met de tekst van het agentbestand, omdat de bouwende sessie vanuit een andere repo
draaide. Anders dan bij de eerdere rondes is dit adres vanuit de sessie wel opgehaald:
HTTP 200, HTTPS afgedwongen, en de live bron was gelijk aan de lokale bron.

- [x] **Eerst:** de zin "Hij leest geen prompts, bestanden of antwoorden" op de kaart was te
  sterk: de app loopt de transcriptregels wel langs voor tellingen, en bewaart de inhoud
  niet. De kaart en de projectpagina zeggen nu "bewaart" (punt 6). Door de bouwende sessie
  aangepast in dezelfde commit; niet opnieuw door de agent nagelezen.
- [x] **Eerst:** dit register staat in dezelfde commit als de kaart, en `tools/check.mjs` is
  door de bouwende sessie gedraaid en groen (punt 7).
- [x] Punt 1 en 2: de pagina opent zonder account, de demo's zijn gemarkeerd als demo, en
  "Er is nog geen download" staat op de pagina en in de schermafdruk.
- [x] "Nog niet te downloaden" staat in het label en in de slotzin. Zelfde besluit als bij
  Leto.
- [x] Punt 4 en 5: geen namen, werkgever, klant of merk van een ander op kaart, pagina of
  schermafdruk.
- [x] Link terug (punt 8): wordmark in de kop, knop onderaan en footer, alle drie naar
  `https://prulwerk.nl/`. Geen banner of pop-up (punt 10); de pagina is niet noindex.
- [ ] Opnieuw langs zodra de app te downloaden is: "nog niet te downloaden" klopt dan niet
  meer.
- [ ] Opnieuw langs voordat de app of een build ervan gedeeld wordt: de agent zag in de
  bron van de app een onderdeel dat niet op een publieke pagina hoort. Op de pagina zit
  het niet.
- [ ] Uiterlijk 31 januari 2027 opnieuw langs. De pagina zegt "Stand: december 2026" en
  toont een jaarstrip met geplande datums; die staan niet op de kaart maar wel op het doel.
- Opmerking van de agent, geen voorwaarde: de pagina laadt lettertypen van Google Fonts,
  terwijl deze site zelf host.
- Opmerking van de agent, geen voorwaarde: een bezoeker kan er niets mee meenemen, het is
  een etalage voor een app die er nog niet is. Dat is te verdedigen met de eerlijke
  labels, maar het blijft de zwakste plek van de kaart (punt 3).
- De agent beoordeelde een eerdere schermafdruk (600x1005); die is daarna vervangen door
  een opname van dezelfde pagina van 600x800 waarop het figuurtje binnen de uitsnede valt.
- De demo's en de animatie zijn door de bouwende sessie in een browser nagelopen op de
  live site (https, lege console); niet door de agent.

## Notch PoC

Eerste ronde, 5 december 2026: BLOKKEREN als eigen kaart (07). Losse agent met de tekst van
het agentbestand. Niet ok op punt 2 en 3: een proof of concept die je niet kunt downloaden
of proberen, met een kaart naar dezelfde pagina als kaart 06, voegt voor een vreemde niets
toe. Opnieuw aankloppen kan met een build die een vreemde kan draaien en een eigen ingang.

In plaats daarvan staat op de kaart van Tokenburner 4000 één zin: "Op Windows zit hij als
proof of concept in een notch." De sectie `#windows` op tokenburner.prulwerk.nl valt onder
het oordeel van Tokenburner 4000. De twee tekstfouten uit de ronde (paneel is Grogg óf
media, en de Sint-staf in beeld) zijn daar hersteld.

De zin op kaart 06 is op 5 december langs dezelfde losse agent geweest: TOELATEN. Punt 6 ok,
punt 1 tot en met 5 en 7 tot en met 10 veranderen er niet door.

Op 21 december is die zin met de nieuwe huisstijl van de kaart van Tokenburner 4000
verdwenen; Notch PoC staat dus nergens meer op de pagina.

## Vierde ronde, 21 december: de nieuwe huisstijl

Onafhankelijk oordeel van de agent `portfolio-manager`, 21 december 2026. Zelfde zes
projecten en zelfde doel-url's; er is geen kaart of link bijgekomen. Uitkomst: alle zes
ONDER VOORWAARDEN, niets geblokkeerd. De kaarten zijn korter geworden (`content/site.json`);
de agent eiste vier tekstwijzigingen, die in dezelfde branch zijn doorgevoerd en in
`content/site.json` en de noscript-lijst in `index.html` staan.

- [x] Leto: de regel is "Je Trading 212-posities in beeld. Nog niet te installeren." Status
  "demo" en knop "Demo" blijven. Dit was een "eerst"-voorwaarde.
- [x] Tokenburner 4000: de status is "nog geen download" (was "binnenkort"). Dit was een
  "eerst"-voorwaarde.
- [x] Klantwerk: schoonmaak: de alt-tekst is "De homepage op een telefoon: een grote kop en
  een blok om te boeken met je postcode." Dit was een "eerst"-voorwaarde.
- [x] Prijswacht, wijziging a: de regel is "Volgt prijzen bij winkels. Het beeld is een
  ontwerp." en de knop heet "Inloggen", omdat hij naar een inlogscherm leidt.
- [x] Prijswacht, wijziging b: Mathijs aanvaardt op 21 december 2026 het huidige beeld, met de
  aftelling "black friday · 27 nov" en de winkelnamen erop. De regel op de kaart zegt dat het
  beeld een ontwerp is. Een nieuw beeld mag later, via `/admin/`.

De rijen Notch PoC en Prijswacht in de tabel zijn gecorrigeerd: de zin over de notch op de
Tokenburner-kaart is vervallen, en de knop Broncode op de Prijswacht-kaart ook.

### Later-punten uit dit oordeel

- [ ] Alle vijf de links live nalopen (punt 1 en 2): de agent kon de adressen niet ophalen.
- [x] Asteria: € 121.303,57 komt uit de gegenereerde demogegevens, op 29 december bevestigd.
- [x] Prijswacht: nagaan of de Worker nog verzamelt ("Volgt" staat in de tegenwoordige tijd).
- [ ] Leto: opnieuw langs als de vraag over de API-voorwaarden beantwoord is.
- [ ] Tokenburner 4000: opnieuw langs bij een download, en uiterlijk 31 januari 2027.
- [ ] Klantwerk: schoonmaak: opnieuw langs als de site live gaat.

## Admin

Geen kaart en geen link van of naar prulwerk.nl: `/admin/` is `noindex`. Oordeel van de agent,
21 december 2026: mag mee. Later-punten:

- [ ] `Disallow: /admin/` in `robots.txt` verhindert dat een crawler de `noindex` leest. Kiezen
  tussen de regel laten staan en de `Disallow` schrappen.
- [ ] Het token een vervaldatum geven.
- [ ] Een CSP-meta met `connect-src` overwegen.
