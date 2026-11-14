# Pniël (Terwolde)

Pniël is de voormalige kapel van de Nederlands Hervormde Evangelisatie aan de Wijkseweg 25 in Terwolde (De Wijk), gemeente Voorst. Ze werd in 1903 in gebruik genomen, rond het midden van de jaren 2000 gesloten voor de eredienst en verkocht, en is nu een woonhuis en een gemeentelijk monument. Het is een klein zaaltje onder één zadeldak. De witgepleisterde topgevel aan de straat heeft een rondvenster, twee rondboogvensters en een vooruitstekend ingangsportaal met een frontonnetje en het opschrift "PNIEL 1903". Achter het zaaltje staat een lagere, bredere aanbouw. Zaaltje, aanbouw en berging zijn samen één BAG-pand (bouwjaar 1903).

## Bestanden

- `pniel-terwolde.glb`: één node `building:kerk`, meters, Y omhoog.
- `pniel-terwolde.json`: catalogusitem.
- `pniel-terwolde-1-1000.stl` en `pniel-terwolde-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het zaaltje, op RD 204335,15, 476031,65 en NAP +5,70. Volgens het AHN ligt het maaiveld rondom op NAP +5,67 tot +5,80: aan de noordkant iets lager dan aan de zuidkant. De voet loopt 0,3 m onder de oorsprong door, en `groundOffsetMetres` is -0,45 (zie Controle).

De twaalf `groundSamplePoints` liggen 0,7 tot 0,8 m buiten de gevels:

- twee voor de straatgevel, naast het portaal;
- drie langs de zuidgevel en twee langs de noordgevel van het zaaltje;
- twee langs elke zijgevel van de aanbouw;
- één achter de aanbouw.

De X-as loopt langs de zijgevels: 11,74 graden in RD, de richting van de BAG-langsgevels en van beide nokken in het AHN en de 3D BAG. +X wijst van de straatgevel (west) naar achteren, +Y naar het noorden.

## Onderdelen

- **Zaaltje**: 10,07 bij 6,03 m (BAG) onder een zadeldak met helling 0,92, dus 42,6 graden (3D BAG 0,907 en 0,926). De nok ligt op NAP +12,78 (3D BAG 12,78), de goot op +10,01. Langs beide zijgevels zit een overstek van 0,3 m met een onderkant van 45 graden: de gootlijst.
- **Topgevel**: de witte straatgevel steekt met een afdekking 0,3 m boven het dakvlak uit, 0,45 m dik.
- **Ingangsportaal**: 2,4 m breed en 0,6 m diep. De kroonlijst ligt op NAP +9,85 en het frontonnetje van 32 graden loopt tot +10,6. Het AHN geeft +9,36 op 0,5 m voor de gevel en +10,55 tegen de gevel.
- **Aanbouw**: 7,84 bij 7,5 m (BAG), 1,1 m ingesprongen ten opzichte van de zuidgevel en 2,6 m breder naar het noorden. Het scheve zadeldak heeft de nok op NAP +10,82, in het verlengde van de nok van het zaaltje. Naar het zuiden loopt het dak onder 40 graden tot de goot op +9,05, naar het noorden onder 24 graden tot de goot op +8,43 (3D BAG en AHN). Overstek 0,25 m.
- **Schoorsteen**: op het noordelijke dakvlak van de aanbouw, 0,9 m in het vierkant, tot NAP +10,6 (AHN +10,55, ortho).
- **Houten berging**: in de hoek tussen de noordgevel van het zaaltje en de aanbouw, 1,9 bij 2,4 m, met een plat dak op NAP +8,0.
- **Vensters en deuren** (blinde nissen van 0,3 tot 0,45 m):
  - Straatgevel: twee rondboogvensters van 0,8 m, van NAP +7,2 tot +9,45, het rondvenster van 0,7 m in de top op +11,45, en de deur van 1,05 m in het portaal tot +9,05.
  - Zijgevels van het zaaltje: twee rondboogvensters van 0,85 m per zijde, van NAP +7,2 tot +9,05.
  - Aanbouw: een deur en een venster in de lage noordgevel, een venster in de zuidgevel.

## Vervangen panden

- `0285100000100590`: het zaaltje met de aanbouw en de berging.

Deze buurpanden raken het model niet:

- de schuurtjes `0285100000122727` (2,7 m ten oosten van de aanbouw) en `0285100000128146` (3 m ten noorden ervan);
- het woonhuis `0285100000106292`.

## Geschat en weggelaten

**Geschat:**

- De maten van het portaal, de vensters, de deur en het rondvenster. Ze komen uit de foto recht van voren, geschaald op de gevelbreedte van 6,03 m.
- De plaats van de zijvensters (u = 3,4 en 6,8). Die komt uit twee schuine foto's, van het noordwesten en het zuidwesten, met een perspectiefcorrectie op de gevelhoogte.
- De maten van de houten berging en de vensters en deur van de aanbouw. Ze komen uit de foto van het noordwesten en het AHN.
- De oostgevel van de aanbouw. Daar is geen foto van; hij is zonder nissen gelaten.

**Weggelaten:**

- de pinakels en de dekplaat op de top en de hoeken van de topgevel, de schoudertjes aan de voet van de gevel, de muurankers, het opschrift en de plint: kleiner dan 0,9 m of minder dan 0,3 m reliëf;
- de ontluchtingspijp op het dak: kleiner dan 0,9 m;
- de witte voorgevelstrook op de zijgevels: zit in hetzelfde vlak als het metselwerk;
- de hagen, het hek en de leilindes in de voortuin: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (40 naar 39 gebouwen).
- Met `groundOffsetMetres` -0,3 lag de voet binnen de muren mediaan maar 0,37 m onder het PDOK-maaiveld. Met -0,45 is dat mediaan 0,52 m (min 0,48, max 0,61).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Terwolde,_Wijkseweg_25_-_Pni%C3%ABl>
- OpenStreetMap: <https://www.openstreetmap.org/way/268398018>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000100590>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
