# Nederlands Hervormde Kerk (Kerkwijk)

De Nederlands Hervormde Kerk staat aan het Kerkplein in Kerkwijk (gemeente Zaltbommel, Gelderland). Het is een eenbeukige kerk. Het tufstenen schip is romaans, waarschijnlijk uit de vroege 12e eeuw, met hoge, ondiepe rondboognissen om de kleine vensters. Het bakstenen koor is laatgotisch, uit de 15e eeuw, en heeft een driezijdige sluiting. De laatromaanse bakstenen westtoren is ongeveer twee eeuwen jonger dan het schip. Hij heeft lisenen, boogfriezen, gotische galmgaten en een ingesnoerde naaldspits, en is rijksmonument 23606. Tegen de noordkant van de toren staat een ronde traptoren uit de 15e eeuw. Bij de restauratie van 1956 kreeg het schip zijn romaanse gevels terug. Tegen de zuidkant van het koor staat een bakstenen consistoriekamer. Het bouwjaar 1150 in de BAG is een schatting.

## Bestanden

- `nederlands-hervormde-kerk-kerkwijk.glb`: één node `building:kerk`, meters, Y omhoog.
- `nederlands-hervormde-kerk-kerkwijk.json`: catalogusitem.
- `nederlands-hervormde-kerk-kerkwijk-1-1000.stl` en `nederlands-hervormde-kerk-kerkwijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 143474,25, 420731,93, midden in het schip, op NAP +4,0. Volgens het AHN ligt het maaiveld rondom op NAP +3,8 tot +4,2. De elf `groundSamplePoints` liggen 0,6 tot 1,0 m buiten de gevels: langs de zuid- en noordgevel van het schip, voor de toren, langs het koor, voor de sluiting en voor de consistorie. De voet loopt door tot NAP +3,6. `groundOffsetMetres` is -0,4.

De X-as loopt langs het schip naar het oosten: 7,1 graden linksom van RD-oost. De zijgevels in de BAG staan op 7,0 en 7,5 graden. +Y wijst naar het noorden. Het koor en de consistorie staan 2,7 graden anders: de koorgevels in de BAG en de koornok in het AHN liggen op 4,4 graden. Het script bouwt ze in een eigen koorstelsel en draait ze daarna.

## Onderdelen

- **Schip**: 17,3 bij 10,1 m (BAG).
  - Zadeldak van 54,8 graden (AHN-vlak zuid: helling 1,419, rms 0,06 m; het noordvlak heeft in het dwarsprofiel dezelfde helling).
  - De nok ligt niet in het midden: op v = -0,3 en NAP +17,85. Daardoor ligt de zuidgoot op NAP +11,25 en de noordgoot op NAP +10,15 (3D BAG: 11,2 tot 11,4 en 10,4 tot 10,6).
- **Koor**: 7,9 m breed, van het schip tot de sluiting 8,7 m lang, met een driezijdige sluiting van drie gelijke zijden van 3,85 m (BAG).
  - Zadeldak van 54,5 graden (AHN-vlakken: 1,40 zuid en 1,39 noord), met de nok op NAP +18,55, 0,7 m hoger dan het schip. De zuidgoot ligt op NAP +13,45, de noordgoot op NAP +12,65.
  - Boven de sluiting ligt een schild van drie vlakken vanaf het nokeinde. Het AHN-profiel langs de nok daalt 1,4 tot 1,7 m per m.
  - Westgevel boven het schipdak: 0,5 m dik, met een rand 0,25 m boven het dak, en een schoorsteen van 0,9 m tot NAP +19,5 (AHN-piek NAP +19,3, foto's).
  - Lisenen van 0,9 m breed en 0,45 m diep tot net onder de goot, met een schuine kop: op de vier hoeken van de sluiting, midden op de noordgevel en naast de consistorie.
- **Consistoriekamer** tegen de zuidkant van het koor: 4,7 bij 7,3 m (BAG). Zadeldak haaks op de kerk met de nok op NAP +10,75 en de goten op NAP +7,6 (AHN). Aan de zuidkant een geveltop met een rand van 0,25 m.
- **Toren**: 5,35 bij 4,7 m (BAG en AHN-omhullende op NAP +20). Muren tot NAP +20,0.
  - Ingesnoerde naaldspits: van de rechthoek met 0,25 m overstek op NAP +20,05 naar een achthoek met een apothema van 2,1 m op NAP +22,3, en dan recht naar de top op NAP +31,5.
  - In de AHN-omhullende is de spits 2,25 m breed op NAP +22, 1,8 m op +24, 1,3 m op +26 en 0,75 m op +28. De hellingen zijn 4,1 tot 4,4 m per m, en de hoogste cel ligt op NAP +31,4. De foto's tonen acht graten.
- **Traptoren** in de hoek van de toren en de westgevel van het schip: rond, met een straal van 1,42 m (BAG-boog), tot NAP +16,3. Daarop staat een achtkant kegeldak tot NAP +18,6 (AHN-piek 18,4, foto van de noordzijde).
- **Aanbouwtje** tegen de westgevel van het schip, naast de toren: 1,2 bij 1,2 m, met een lessenaarsdak naar het westen tot 3,2 m boven het maaiveld (foto zuidwest).
- **Nissen en vensters** (blinde nissen van 0,3 tot 0,6 m diep):
  - Schip: zes hoge rondboognissen per zijgevel, 2,1 m breed, van de plint tot NAP +10,0 (zuid) en +9,3 (noord), op een steek van 2,6 m.
  - Koor: spitsboogvensters van 1,5 m (NAP +6,3 tot +11,9) in de drie zijden van de sluiting en in de oostelijke travee van de zuidgevel, plus een kleiner venster boven het dak van de consistorie. De noordgevel is dicht.
  - Consistorie: twee vensters in de zuidgevel.
  - Toren: verdiepte velden tussen hoeklisenen van 0,6 m in drie geledingen (NAP +4,6 tot +13,0, +13,6 tot +16,2 en +16,8 tot +19,5) op de west- en zuidkant. In de bovenste geleding zit op de west-, zuid- en noordkant een galmgat (gekoppeld, als één nis van 1,2 m).

## Vervangen panden

- `0297100000002138`: toren, traptoren, schip, koor en consistorie.

## Geschat en weggelaten

**Geschat:**

- De top van de spits: de dunne naald valt tussen de AHN-cellen. NAP +31,5 komt uit de hoogste cel (31,4) en de hellingen van de spitsvlakken.
- De hoogtes van de geledingen, de galmgaten, de nissen, de vensters, de lisenen, het aanbouwtje en de schoorsteen komen uit foto's, geschaald op de goot- en nokhoogtes uit het AHN.
- De hoogte van de traptoren tot de goot komt uit de foto van de noordzijde.

**Weggelaten:**

- de kruisen en windwijzers op toren en koor, de wijzerplaten, het dakkapelletje in de spits, de kleine vensters in de rondboognissen van het schip, de schoorsteen op de consistorie, de regenpijpen en het traceerwerk: kleiner dan 0,9 m.
- de boogfriezen zelf en de waterlijst op het koor: reliëf onder 0,3 m. De velden eronder zijn als nis gemodelleerd.
- de goot-overstekken: vrije uitkragingen van circa 0,3 m. De dakvlakken eindigen op de muur.

## Controle

- Het model is één gesloten solid (genus 0). De hoek tussen toren, traptoren en schip is tot NAP +12,5 dicht, anders liep er een smalle schacht door het model. De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (21 naar 20 gebouwen).
- Het PDOK-maaiveld binnen de muren ligt ten opzichte van de voet mediaan 0,62 m hoger (min 0,41, max 0,80). De voet zit dus overal in het terrein.

## Bronnen

- Archimon: <https://www.archimon.nl/gelderland/kerkwijkherv.html>
- Rijksmonumentenregister (toren): <https://monumentenregister.cultureelerfgoed.nl/monumenten/23606>
- Vermeulen, De Bommeler- en de Tielerwaard: <https://dbnl.org/tekst/verm127bomm02_01/verm127bomm02_01_0011.php>
- OpenStreetMap: <https://www.openstreetmap.org/way/56739696>
- Foto's op Wikimedia Commons:
  - <https://commons.wikimedia.org/wiki/File:Kerkwijk_-_Hervormde_Kerk_(2).jpg>
  - <https://commons.wikimedia.org/wiki/File:Kerkwijk_NH_Kerk_(1).jpg>
  - <https://commons.wikimedia.org/wiki/File:Kerkwijk_NH_Kerk_(2).jpg>
  - <https://commons.wikimedia.org/wiki/File:NHkerkKerkwijk.JPG>
  - <https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuidoostgevel_-_Kerkwijk_-_20381879_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuidgevel_en_kerktoren_-_Kerkwijk_-_20381880_-_RCE.jpg>
  - de RCE-foto's 20124769, 20124773, 20124774, 20124775, 20124776, 20124781, 20124782, 20124783 en 20359437
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000002138>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
