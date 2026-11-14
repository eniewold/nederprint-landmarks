# Pancratiuskerk (Godlinze)

De Pancratiuskerk in Godlinze (rijksmonument 9469, eigendom van de Stichting Oude Groninger Kerken) is een romanogotische eenbeukige kerk. De eerste kerk was van tufsteen; rond 1150 is ze naar het westen verlengd en in de 13de eeuw in baksteen vergroot en verhoogd. Het koor uit de tweede helft van de 15de eeuw is buiten driezijdig gesloten. De onderbouw van de westtoren is van rond 1200. De toren stortte in december 1583 in en is na 1594 herbouwd tot de huidige hoogte van 28,5 m, in drie geledingen met een zadeldak. In 1985 zijn het cementpleister en de meeste steunberen verwijderd. De BAG noemt 1886 als bouwjaar; dat is geen bouwjaar van de kerk.

## Bestanden

- `pancratiuskerk-godlinze.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (schip, koor en toren).
- `pancratiuskerk-godlinze.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `pancratiuskerk-godlinze-1-1000.stl` en `pancratiuskerk-godlinze-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-pancratiuskerk-godlinze.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (249995,02; 599399,30), midden tussen de langsgevels van het schip, op NAP +5,75 m.

- Lokale +X loopt langs de nok naar het oosten, 5,8 graden ten noorden van oost (xAxis 0,994881; 0,101056). Die richting komt uit de langsgevels van de BAG-contour.
- Lokale +Y wijst naar het noorden. De toren ligt op -X, het koor op +X.
- Het kerkhof loopt af: het AHN-maaiveld ligt langs de zuidgevel op NAP +6,25 m, langs de noordgevel op +5,75 m, voor het koor op +5,95 m en voor de toren op +5,3 m. De vlakke modelvoet ligt op -1,0 m, zodat de toren aan de westkant ook in het maaiveld staat.
- `groundOffsetMetres` is -0,55. Met -0,3 lag de voet in de controle-export mediaan maar 0,47 m onder het PDOK-maaiveld, en aan de lage westkant van de toren 0,03 m erboven.

Het model vervangt BAG-pand 0010100000014339 (kerk en toren). De elf maaiveldpunten liggen 0,8 m buiten de gevels van schip en koor. Bij de toren liggen bewust geen punten: daar is het maaiveld lager, en de lader neemt de laagste waarde.

## Onderdelen

- **Schip**: 9,4 m breed (BAG), van de toren tot het koor 28,7 m lang.
  - Zadeldak met vlakken van 52,6 graden (1,31 m per m, AHN-vlakfit, beide kanten gelijk). De nok ligt op NAP +19,13 m, de goot op de muur op NAP +12,97 m.
  - De goot steekt 0,4 m over, op een schuine kraag.
- **Koor**: driezijdig gesloten, met een oostgevel van 4,4 m en twee schuine zijden onder 38 graden (BAG, gespiegeld).
  - Het dak loopt over het koor door in drie schilden naar één top op 0,3 m achter het begin van de sluiting. Elk vlak gaat door zijn gootlijn en de top, zodat de oostschild steiler is (65 graden) dan de dakvlakken van het schip; dat komt overeen met het DSM-profiel langs de nok.
- **Steunberen**:
  - een hoge, schuine beer op de zuidwesthoek van het schip (BAG 1,3 m breed en 1,7 m diep aan de voet);
  - een kleinere beer op de noordwesthoek;
  - schuine hoekberen op de vier knikken van het koor.
- **Zuidgevel**, van west naar oost: een klein rondboogvenster, drie hoge spitsboogvensters met een klein venster ertussen, het grote venster in het laatste vak voor het koor, en een dichtgemetselde ingang.
- **Noordgevel**: een vierkant venster, drie rondboogvensters, twee blinde bogen en de dichtgemetselde noordingang bij de toren.
- **Koor**: een groot rondboogvenster in de zuidoostzijde, de ingang van 1865 met een venster erboven in de oostgevel, en een klein rondboogvenster in de noordoostzijde.
- **Toren**: 7,9 bij 7,9 m (BAG), in drie geledingen.
  - De lijsten liggen op NAP +15,6 en +21,3 m. Elke geleding springt 0,15 m in.
  - De goot ligt op NAP +27,5 m. Het zadeldak heeft zijn nok oost-west op NAP +34,3 m (AHN), met vlakken van 62 graden.
  - De west- en de oosttopgevel zijn 0,6 m dik en steken 0,3 m boven het dak uit. In beide zitten twee kleine vensters boven elkaar.
  - In de onderste geleding: de rondboogingang (sinds 1703) in de westgevel, en op de west-, zuid- en noordgevel twee rijen blinde bogen, met een klein venster in het midden van de bovenste rij.
  - In de middelste geleding een smal venster in elke vrije gevel.
  - In de bovenste geleding twee spitsboogalmgaten per gevel.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakhelling, de nok en de goothoogte van het schip;
- de top van de schilden boven het koor;
- de nok, de goot en de dakhelling van de toren.

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de hoogtes van de torenlijsten, geschaald op de goothoogtes uit het AHN;
- de inspringingen van de geledingen;
- de plaats en maten van vensters, deuren, almgaten en blinde bogen;
- de vorm en hoogte van de steunberen, en hoe ver de topgevels boven het dak uitsteken;
- het overstek van de goten.

De BAG-contour heeft nog vijf steunberen langs de zuidgevel en zes langs de noordgevel. Die staan op foto's van vóór 1985, maar niet op recente foto's en niet in het AHN; ze zijn weggelaten.

Alle rondbogen zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de wijzerplaten;
- de makelaar op de top van het koordak en de windvaan op de toren;
- de lichtgekleurde hoekblokken en lijsten van de toren;
- de muurankers, dakgoten en regenpijpen.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 32 PDOK-gebouwen in de uitsnede, zonder 33. Geen buurpand raakt het model; het dichtstbijzijnde pand staat 20 m westelijker.

De voet ligt mediaan 0,72 m onder het PDOK-maaiveld (min 0,22 bij de lage westkant van de toren, max 1,04 langs de hogere zuidkant).

## Bronnen

- [3D BAG pand 0010100000014339](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000014339) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [Rijksmonument 9469](https://monumentenregister.cultureelerfgoed.nl/monumenten/9469).
- [Wikipedia: Pancratiuskerk (Godlinze)](https://nl.wikipedia.org/wiki/Pancratiuskerk_(Godlinze)): de bouwgeschiedenis en de torenhoogte.
- [OpenStreetMap way 48350806](https://www.openstreetmap.org/way/48350806).
- Wikimedia Commons, [categorie Pancratiuskerk (Godlinze)](https://commons.wikimedia.org/wiki/Category:Pancratiuskerk_(Godlinze)): foto's van alle kanten, ook van vóór de restauratie van 1985. De gebruikte foto's staan onder `sources` in de JSON.
