# Gereformeerde Kerk (Thesinge)

Eclectische zaalkerk uit 1876 aan de Kerkstraat 7, ontworpen en gebouwd door timmerman H. Kluin voor de Afgescheiden gemeente; rijksmonument 515513, sinds 2018 van de Stichting Oude Groninger Kerken en in gebruik als dorpshuis. Het model is één gesloten solid (node `building:kerk`) dat zonder steun print op 1:1000.

## Bestanden

- `gereformeerde-kerk-thesinge.glb` en `gereformeerde-kerk-thesinge.json` (catalogus), gemaakt met `node scripts/generate-gereformeerde-kerk-thesinge.mjs`.
- Printbestanden: `gereformeerde-kerk-thesinge-1-1000.stl` en `gereformeerde-kerk-thesinge-1-100.stl`.

## Oorsprong en oriëntatie

Oorsprong midden in het schip op maaiveld (RD 239371,47 / 587518,56), X langs de nok van de voorgevel (zuidwest) naar achter (noordoost) onder 35° in RD, Y naar het noordwesten. Hoogtes in het model zijn NAP + 0,55 m; de bodem steekt 0,3 m onder maaiveld en `groundOffsetMetres` is −0,3. Elf `groundSamplePoints` liggen 0,7–0,8 m voor de voorgevel, langs de noordwestgevel, achter de aanbouw en zuidoostelijk voorbij het koetshuis.

## Onderdelen

- Schip van 19,3 × 11,0 m (BAG) met zadeldak van 43,7° (AHN-vlakfit, nok NAP 11,25 m, goot NAP 6,0 m), schild van 52,7° aan de achterzijde (3D BAG) en een overstek van 0,3 m met een schuine onderkant.
- Topgevel 0,4 m boven het dak met hoekpilasters en middenpilasters als pinakels met piramidekap, ingangsportaal als risaliet, deur met bovenlicht, twee rondboogvensters en het roosvenster als blinde nissen.
- Zijgevels met pilasters (vijf per zijde volgens het register), oculus in de voorste travee, hoge rondboogvensters, en aan de zuidoostzijde twee ronde vensters boven het voormalige koetshuis.
- Dakruiter op de top van de gevel: bakstenen voet met witte lijst, leien voet, lijst en afdak, lantaarn, lijst en een vierzijdige leien spits met uitzwenkende voet tot NAP circa 16,65 m.
- Achteraanbouw en noordwestelijke aanbouw met plat dak (NAP 2,6 m) en het schildeind van het dwarse zadeldak van het buurpand dat binnen het BAG-pand van de kerk valt (nok NAP 7,6 m).

## Geschat en weggelaten

- Geschat uit foto's: de maten van de dakruiter (breedtes uit de frontale foto, hoogtes geijkt op de nok en de AHN-piek van NAP 15,9 m bij de spits), de hoogte van de pinakels en de plaats en maat van vensters, oculi en portaal.
- Weggelaten (kleiner dan 0,9 m of te dun): de lantaarnopeningen met gietijzeren hekwerk, de bal en de engel op de spits, het maaswerk, de gepleisterde plint, de gevellijsten en de consoles onder de dakruiter.
- Het koetshuis en de pastorie (Kerkstraat 9) horen bij een ander BAG-pand en blijven PDOK.

## Controle

Catalogus- en printtest met `supportedSolid` (volumetoename onder 3 %, doorsneden), en een 1:1000-export met en zonder landmarks vanuit vier kijkrichtingen naast de PDOK-reconstructie: het PDOK-pand verdwijnt, de voet ligt mediaan 0,52 m onder het PDOK-maaiveld (min 0,35 m). [Controle op de kaart](http://localhost:3000/kaart/53.26755/6.65181/200/1x1/0).

## Bronnen

- BAG-pand 0009100007677381 (PDOK BAG-WFS) en 3D BAG LoD2.2.
- AHN `dsm_05m` en `dtm_05m` via de PDOK-WCS; PDOK-luchtfoto.
- [Rijksmonumentenregister 515513](https://monumentenregister.cultureelerfgoed.nl/monumenten/515513), [Reliwiki](https://www.reliwiki.nl/index.php/Thesinge,_Kerkstraat_7_-_Gereformeerde_Kerk) en foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk_(Thesinge)).
