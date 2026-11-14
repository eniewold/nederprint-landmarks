# Petruskerk (Spankeren)

De Petruskerk (hervormde kerk) staat aan de Kerkweg 2 in Spankeren, gemeente Rheden, en is rijksmonument 42134. Het is een eenvoudige zaalkerk van 1803-1804. Tegen de westzijde staat de tufstenen toren van de oude dorpskerk. De twee onderste geledingen zijn twaalfde-eeuws. De bakstenen derde geleding is later toegevoegd en in de negentiende eeuw verhoogd. De toren is bekroond met een ingesnoerde naaldspits. De kerk is in gebruik bij de Protestantse Kerk in Nederland.

## Bestanden

- `petruskerk-spankeren.glb`: één node `building:kerk`, meters, Y omhoog.
- `petruskerk-spankeren.json`: catalogusitem.
- `petruskerk-spankeren-1-1000.stl` en `petruskerk-spankeren-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok, 10 m oostelijk van de westgevel van het schip, op RD 204880,09, 452415,79 en NAP +12,6. Volgens het AHN ligt het maaiveld rondom op NAP +12,4 tot +12,8. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De dertien `groundSamplePoints` liggen buiten de gevels:

- vier langs elke zijgevel van het schip, 1,1 m buiten de muur (0,8 m voor de lisenen);
- twee voor de oostgevel;
- twee voor de westgevel van toren en aanbouw;
- één voor de zuidgevel van de toren.

De X-as loopt langs de zijgevels: 13,2 graden in RD, de richting van de BAG-noordgevel en van de nok in de 3D BAG. +X wijst van de toren naar de oostgevel, +Y naar het noorden.

## Onderdelen

- **Schip**: 20,37 bij 9,96 m (BAG), met een rechte oostgevel.
- **Dak**: één zadeldak met helling 1,38, dus 54 graden (3D BAG 53,9 en 54,2 graden; AHN 1,35 tot 1,45). De nok ligt op NAP +25,1 (3D BAG 25,05 tot 25,10). Over de oostgevel ligt een schild met dezelfde helling (3D BAG 53,2 graden), zodat alle goten op één hoogte liggen. De muur houdt op +18,23 op. De gootlijst steekt 0,3 m uit, met een onderkant van 45 graden; de goot ligt daardoor op +17,8 (3D BAG 17,8 tot 18,1).
- **Lisenen**: acht per zijgevel op gelijke afstand, de buitenste op de hoeken. Ze zijn 0,6 m breed, steken 0,3 m uit en lopen tot in de gootlijst.
- **Toren**: 4,85 bij 5,40 m (BAG), een rechte schacht tot NAP +27,1 (AHN-rand +27,2 tot +27,5). Daarboven een overstek van 0,3 m met een onderkant van 45 graden en een laag schild (3D BAG +27,0 tot +29,8).
- **Spits**: het schild gaat over in een achtkante naald van 1,35 m over de vlakken op NAP +29,6. Het AHN meet een straal van 0,9 tot 1,0 m op +32,4 tot +33,2. De top ligt op +41,6 (hoogste AHN-cel +41,33 boven het hart). De knik tussen schild en naald is de insnoering.
- **Wijzerplaatkasten**: op de zuid-, west- en noordzijde van de toren. Ze zijn 1,9 m breed, staan 0,3 m voor de muur met een onderkant van 45 graden, lopen van NAP +26,0 tot +28,1 en hebben een tentdakje van 45 graden tot +28,75.
- **Aanbouw**: in de hoek van de noordgevel van de toren en de westgevel van het schip, 4,75 bij 2,4 m (BAG). Het lessenaarsdak heeft helling 0,605 (31 graden) en loopt van NAP +16,85 tegen de toren naar +15,24 aan de noordgevel (3D BAG). De overstek is 0,25 m aan de noord- en westzijde, met een onderkant van 45 graden.
- **Vensters, deuren en galmgaten** (blinde nissen van 0,35 tot 0,4 m):
  - Schip: drie spitsboogvensters van 1,4 m (NAP +14,2 tot +17,4) per zijgevel, in het tweede, vierde en zesde vak tussen de lisenen.
  - Oostgevel: twee spitsboogvensters naast de preekstoel.
  - Toren: een deur in de westgevel en twee galmgaten van 0,7 m onder elke wijzerplaatkast (NAP +24,1 tot +25,6).
  - Aanbouw: een venster en een deur in de westgevel.

## Vervangen panden

- `0275100000031093`: de kerk met de toren en de aanbouw.

Het dichtstbijzijnde buurpand (`0275100000031129`) staat ruim 8 m ten noordoosten van de oostgevel en raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De maten van de vensters, deuren, galmgaten, lisenen en wijzerplaatkasten. Ze komen uit de foto's (Commons 2011, 2014 en 2022, Reliwiki), geschaald op de goot, de torenbreedte en het maaiveld.
- De noordzijde: de wijzerplaatkast op de noordzijde van de toren en de vensters in de noordgevel zijn gespiegeld van de zuidzijde. De Reliwiki-foto van het noordwesten toont wel lisenen en spitsboogvensters op de noordgevel.
- De vensters in de oostgevel. Ze komen uit de foto's van het interieur.
- De top van de naald. Die is gefit op de AHN-punten rond de as en de foto's.

**Afwijking van het register:** het register noemt een driezijdige sluiting. BAG, 3D BAG, AHN en de luchtfoto tonen een rechte oostgevel onder een schild, en dat volgt het model.

**Weggelaten:**

- bol, kruis en haan op de spits, de schoorsteen en de ventilatiepijpen op de aanbouw: dunner dan 0,9 m;
- de muurankers, de kleine vensters in de toren, de wijzerplaten en de galmborden: kleiner dan 0,9 m of minder dan 0,3 m reliëf;
- de kerkhofmuur, de hekpijlers en het hek: lager dan 1 m of geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (18 naar 17 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,56 m boven de voet (min 0,26, max 0,69).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Petruskerk_(Spankeren)>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/42134>
- Reliwiki: <https://reliwiki.nl/index.php/Spankeren,_Kerkweg_2_-_Petrus>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Petruskerk_(Spankeren)>
- OpenStreetMap: <https://www.openstreetmap.org/way/281432790>
- Wikidata: <https://www.wikidata.org/wiki/Q17452692>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0275100000031093>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
