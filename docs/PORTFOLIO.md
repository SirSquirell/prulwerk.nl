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

| Project | Soort | Stand, 12 nov 2026 tenzij anders vermeld | Link heen | Link terug |
|---|---|---|---|---|
| Even Match | eigen | ONDER VOORWAARDEN: live nalopen | `evenmatch.prulwerk.nl` | footer, sinds 0.04.3 |
| Asteria | eigen | ONDER VOORWAARDEN: live nalopen | `asteria.prulwerk.nl` | wordmark in de kop, ook in de handleiding |
| Leto | eigen | ONDER VOORWAARDEN: live nalopen; blokkade op 11 nov opgeheven door Mathijs | `leto.prulwerk.nl`, knop naar de demo | wordmark in de kop en footer |
| Prijswacht | eigen | ONDER VOORWAARDEN, 2 dec 2026: Worker en doelteksten nalopen, voorstel uiterlijk 16 dec; live nalopen; opnieuw langs uiterlijk 31 jan 2027; blokkade op 11 nov opgeheven door Mathijs | `prijs.prulwerk.nl` (inlogscherm), knop Broncode | wordmark rechtsboven |
| Klantwerk: schoonmaak | voor een ander, anoniem | ONDER VOORWAARDEN: opnieuw langs zodra de site live gaat | geen | geen, hoort ook niet op de echte site (punt 9) |
| Tokenburner 4000 | eigen | ONDER VOORWAARDEN, 2 dec 2026: beide "eerst"-voorwaarden afgevinkt; opnieuw langs zodra de app te downloaden is en uiterlijk 31 jan 2027 | `tokenburner.prulwerk.nl` | wordmark in de kop, knop en footer |

De agent is drie keer langs geweest: twee keer op 11 november en één keer op 12 november,
na het nieuwe ontwerp (PW-13). Telkens op de repo's van de projecten. De live adressen
waren vanuit de sessie niet bereikbaar, dus punt 1 en 2 zijn nergens live gezien.
`tools/check.mjs` is door de bouwende sessie gedraaid en groen (punt 7).

Op 2 december is hij een vierde keer langs Prijswacht geweest (PW-15), en heeft een losse
agent Tokenburner 4000 getoetst. Die twee staan onder hun eigen kop.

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
- [x] Uiterlijk 27 november 2026 opnieuw langs: gebeurd op 2 december, vijf dagen te laat
  (PW-15). De alinea zei dat het oordeel over Black Friday-kortingen nog kwam en de
  schermafdruk telde af naar 27 november.

Vierde ronde, 2 december 2026: ONDER VOORWAARDEN. De slotzin is nu "Meldingen en een
oordeel over kortingen zijn er nog niet", en de schermafdruk is het lijstscherm van de
echte frontend met een nagebootste API en voorbeeldprijzen, zonder aftelling: de app
verbergt die zelf na 27 november. Door de agent nagelezen tegen de Prijswacht-repo
(laatste commit 15 oktober): slotzin, alt-tekst en beeld beweren niets wat de repo niet
waarmaakt. Wat openstaat zit niet in de wijziging.

- [x] **Eerst:** het register bij de kaart en `tools/check.mjs` groen (punt 7). Door de
  bouwende sessie gedraaid op de stand die naar `main` gaat. De kaart stond door een
  tussentijdse commit één commit eerder op de sessiebranch dan dit register; ze gaan
  samen naar `main`.
- [x] Op aanwijzen van de agent staan de voorbeeldproducten op naam, zoals de echte API ze
  teruggeeft. Die tweede opname heeft de agent niet gezien.
- [x] De hoofdknop Broncode is door de agent op 2 december opgehaald: de repo is publiek.
- [x] Punt 5: in beeld staan merk- en winkelnamen als voorbeeldregels. Zelfde soort gebruik
  als in de vorige opname, geen bezwaar.
- [ ] Nagaan of de Worker nog verzamelt (Mathijs; de agent stelt uiterlijk 16 december
  2026 voor). "Volgt de prijs" staat in de tegenwoordige tijd en de schermafdruk toont een
  verse "laatste prijs". Verzamelt hij niet meer, dan moet de kaart opnieuw langs.
- [ ] De doelen rechtzetten (Mathijs, in de Prijswacht-repo; voorstel uiterlijk 16
  december 2026): het inlogscherm en de README beloven nog meldingen en een oordeel rond
  Black Friday, wat de kaart nu ontkent.
- [ ] Opnieuw langs zodra meldingen of het oordeel er zijn, zodra Mathijs besluit dat ze
  er niet komen (dan moet "nog" uit de slotzin), en uiterlijk 31 januari 2027.
- [ ] Live nalopen (punt 1 en 2).
- Opmerking van de agent, geen voorwaarde: "met voorbeeldprijzen" staat alleen in de
  alt-tekst, net als bij Leto. Een ziende bezoeker ziet dat label niet.
- Opmerking van de agent voor Mathijs, geen blokkade: de repo is sinds 15 oktober stil, de
  README zegt "Nog in aanbouw", en Black Friday is voorbij zonder meldingen en oordeel. Of
  dit nog onder "dingen die af zijn" hoort is zijn vraag bij de volgende ronde.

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
