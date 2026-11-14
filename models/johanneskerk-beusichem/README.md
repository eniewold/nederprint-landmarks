# Johanneskerk (Beusichem)

De Hervormde kerk (St. Johannes de Doper) staat aan de Markt 14 in Beusichem (gemeente Buren) en is in gebruik bij de Protestantse gemeente Beusichem-Zoelmond. Kerk en toren zijn rijksmonumenten (11412 en 11413). Het oudste deel is de tufstenen romaanse toren van circa 1200: de onderste vier geledingen zijn 12e-eeuws, de bakstenen klokkenverdieping kwam er in de 15e eeuw bij, toen het schip werd verhoogd. Het schip is een driebeukige pseudobasiliek met houten tongewelven; de 14e-eeuwse buitenmuren zijn bij de verbouwing hergebruikt. Het hogere koor met een vijfzijdige sluiting is van de 15e of het begin van de 16e eeuw. In de 19e eeuw kwam tegen de noordzijde van het koor een consistoriekamer (Wikipedia, Reliwiki, rijksmonumentenregister).

Het gepleisterde schip staat met de zijbeuken onder één steil zadeldak met lage goten. Het koor heeft dezelfde dakvlakken, maar smallere muren en daardoor hogere goten. Het heeft steunberen, hoge spitsboogvensters en een sluiting onder een gebroken schild. De toren staat midden voor de westgevel en heeft een tentdak.

## Bestanden

- `johanneskerk-beusichem.glb`: één node `building:kerk`, meters, Y omhoog.
- `johanneskerk-beusichem.json`: catalogusitem.
- `johanneskerk-beusichem-1-1000.stl` en `johanneskerk-beusichem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 148456,69, 440078,08 in het schip, op het maaiveld op NAP +5,8. Volgens het AHN ligt het maaiveld rond de kerk op NAP +5,6 (oostkant, bij de sluiting) tot 5,9 (noordkant). De catalogus heeft dertien `groundSamplePoints` op 0,7 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,3.

De X-as loopt langs de nok van de toren naar het koor (oostnoordoost): 19,2 graden in RD. Dat is de richting van de BAG-gevels (19,0 tot 19,6 graden); de dakvlakken van de 3D BAG lopen in dit stelsel recht binnen 0,03 m per m. +Y wijst naar het noordnoordwesten.

## Onderdelen

- **Schip met zijbeuken**: 20,9 bij 15,7 m.
  - Eén zadeldak van 54 graden als planvergelijkingen uit de 3D BAG (zuid 1,416 per m over de hele lengte, noord 1,353 en 1,432; samen 1,39). De nok ligt op NAP +23,1 (AHN 23,0 tot 23,2), de goten op +12,4 (zuid) en +12,0 (noord).
  - Aan de zuidgevel de ingang met een venster erboven aan de westkant en vier rondboogvensters, aan de noordgevel vijf vensters en blindnissen, als nissen met een spitse top.
- **Koor**: 9,35 m breed, van het schip tot 14 m verder, met een vijfzijdige sluiting.
  - De zijdaken liggen in de vlakken van het schip, dus de goten op NAP +16,5 en +16,7 (AHN 16,3 tot 16,6).
  - De sluiting heeft vijf schilden van 60 graden (3D BAG 1,69 tot 1,76 per m) vanaf de goot op +16,5. De hoekpunten zijn de snijpunten van de BAG-muurstukken tussen de steunberen.
  - Steunberen van 0,9 m breed en 1,15 m diep (BAG) met een afzaat halverwege en een schuine kap onder de goot: twee aan de zuidgevel, één aan de noordgevel naast de consistoriekamer en zes op de hoekpunten van de sluiting.
  - Hoge spitsboogvensters tussen de steunberen en in elk vlak van de sluiting, en de ingang van 1896 in het oostvlak.
  - Een schoorsteen op de nok bij de overgang van schip naar koor.
- **Consistoriekamer**: 7,0 bij 6,8 m tegen de noordmuur van het koor, onder een lessenaarsdak van 45 graden (3D BAG -1,013 per m) van de koorgoot tot de goot op NAP +9,5, met twee vensters in de noordgevel.
- **Toren**:
  - een onderste geleding op de BAG-voet (7,0 bij 7,5 m) tot de eerste rondboogfries op NAP +12,6;
  - daarboven drie keer iets ingesprongen (op +12,6, +16,6 en +21,3) tot de bakstenen klokkenverdieping van 6,4 m in het vierkant (AHN-omhullende op 24 tot 26 m), met de goot op +26,5;
  - een kraag van 0,25 m en een tentdak tot NAP +32,0 (AHN: halve breedte 1,35 m op 30 m en 0,7 m op 31 m; top in de 3D BAG 31,9);
  - galmgaten in de klokkenverdieping, een blinde rondboognis in de derde en een kleine nis in de tweede geleding, aan de drie vrije zijden.

## Vervangen panden

Het model vervangt het BAG-pand `0214100000006945` (bouwjaar 1350): toren, schip, koor en consistoriekamer liggen samen in dat pand. Het dichtstbijzijnde andere pand ligt meer dan 9 m van de kerk; geen buurpand raakt het model.

## Geschat en weggelaten

**Geschat:**

- de geledingen van de toren (NAP +12,6, +16,6 en +21,3) en de insprongen van 0,1 tot 0,2 m per geleding. Deze komen uit de verhoudingen op de foto's van 1911 tot 2015, getoetst aan de BAG-voet en de AHN-omhullende van de klokkenverdieping.
- de vensters, deuren, nissen en de schoorsteen: positie en maat van de foto's.
- de vijfzijdige sluiting: de BAG-muurstukken tussen de steunberen; de 3D BAG heeft hier maar drie dakvlakken.

**Weggelaten:**

- de windwijzers op de toren en het koor: dunner dan 0,9 m;
- de rondboogfriezen, de wijzerplaten en het dakkapelletje op het tentdak: minder dan 0,3 m reliëf of kleiner dan 0,9 m;
- de plint en de hoeklisenen van het koor: minder dan 0,3 m reliëf.

## Controle

- Eén gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (26 naar 25 gebouwen). De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,35, max 0,66).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Nederlands_Hervormde_kerk_(Beusichem)>
- Reliwiki: <https://reliwiki.nl/index.php/Beusichem,_Markt_14_-_Johannes_de_Doper>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/11412> en <https://monumentenregister.cultureelerfgoed.nl/monumenten/11413>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Beusichem>
- RCE-foto's: <https://commons.wikimedia.org/wiki/File:Zicht_op_de_kerk_vanuit_het_zuidoosten_-_Beusichem_-_20034371_-_RCE.jpg> en <https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Beusichem_-_20034370_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/277340220>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000006945>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
