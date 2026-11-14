# Nederlands Hervormde Kerk (Brakel)

Laatgotische dorpskerk aan het Marktplein, oorspronkelijk gewijd aan Sint-Maarten (rijksmonument 10066). Het brede schip en het smallere, hogere koor staan onder één doorlopend zadeldak van circa 52 graden. Daardoor heeft het schip lage gevels en het koor hoge. Het eenbeukige koor is driezijdig gesloten en heeft steunberen op de hoeken. De westtoren heeft een traptoren aan de noordoosthoek en een vierzijdige spits. Aan de noordkant staat een portaal. De BAG geeft 1899 als bouwjaar. Volgens het register is de kerk laatgotisch.

## Bestanden

- `nederlands-hervormde-kerk-brakel.glb`: één node `building:kerk`, meters, Y omhoog.
- `nederlands-hervormde-kerk-brakel.json`: catalogusitem. Het vervangt BAG-pand 0297100000000583 en bevat 12 `groundSamplePoints` op 0,75 tot 0,9 m buiten de gevels.
- `nederlands-hervormde-kerk-brakel-1-1000.stl` en `nederlands-hervormde-kerk-brakel-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-nederlands-hervormde-kerk-brakel.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op de nok, midden tussen de west- en de oostgevel van het schip (RD 135024,0; 425656,3), op maaiveld NAP +3,65 m. De X-as loopt langs de nok van west naar oost (`xAxis` [0,99786; -0,0654], gemeten aan de nok en de noordgoot in de 3D BAG). De toren staat aan de westkant (-X) en de noordgevel met het portaal aan +Y. `groundOffsetMetres` is -0,45, zodat de voet in de export net zo diep in het PDOK-maaiveld staat als bij de andere dorpskerken.

## Onderdelen en maten

- Schip, 28,5 × 16,1 m. De goot ligt op 4,6 m en de nok op 15,0 m (NAP 8,25 en 18,65). Beide dakvlakken hebben een helling van 1,3 (52 graden), zoals de vlakken in de 3D BAG en het AHN-profiel. Aan de westkant staat een rechte topgevel tegen de toren. De zuidgevel loopt volgens de BAG 0,3 m scheef.
- Koor, 8,4 m breed en tot de oostgevel 10,1 m lang. Het staat onder dezelfde dakvlakken, dus de goot ligt op 9,5 m (NAP 13,2). De driezijdige sluiting volgt de hoekpunten van de BAG en heeft per zijde een schild van dezelfde helling. Steunberen met een versnijding op 4,5 m staan midden op beide zijgevels en op de vier hoeken van de sluiting.
- Westtoren, 5,1 × 5,3 m. De schacht loopt tot 19,1 m (NAP 22,75) en de vierzijdige spits van circa 66 graden tot 25,35 m (NAP 29,0). Aan de noordoosthoek staat een driezijdige traptoren tot 13 m met een eigen spitsje tot 16 m.
- Het noordportaal (4,0 × 2,5 m) heeft een lessenaarsdak van 4,3 naar 2,95 m. Op de westgevel van het schip staat een steunbeer ten zuiden van de toren.
- Blinde nissen: rondboogvensters in het schip (vier aan de noordkant, vijf aan de zuidkant), spitsboogvensters in het koor (twee per zijgevel, één per zijde van de sluiting), de portaaldeur, de westdeur en het westvenster van de toren, twee lisenen aan de noord- en zuidkant van de toren, twee galmgaten per zijde en een venster in de westgevel aan beide kanten van de toren.

## Geschat en weggelaten

- Geschat uit foto's: de plaats en maat van vensters, deuren, lisenen, galmgaten en steunberen, de hoogte en vorm van de traptoren en de spitstop. Het AHN meet 28,6 m NAP in een cel van 0,5 m, dus de naaldpunt ligt iets hoger.
- Weggelaten: de wijzerplaten, de luikjes op de spits, het kruis op het koor en de windvaan, de dakoverstek en de goten. Die zijn allemaal kleiner dan 0,9 m. Het oculus en de kleine deur in de zuidgevel van het koor zijn niet meegenomen. Ook de kerkhofmuur is niet gemodelleerd.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De volumetoename door overhangsteun bij 45 graden blijft onder 3 %. Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's. Het PDOK-pand verdwijnt en de voet zakt een mediaan van 0,59 m in het PDOK-maaiveld.

Kaart: http://localhost:3000/kaart/51.81917/5.09748/200/1x1/0

## Bronnen

- [Rijksmonumentenregister 10066](https://monumentenregister.cultureelerfgoed.nl/monumenten/10066): laatgotische dorpskerk met veelhoekig gesloten, eenbeukig koor.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Brakel): foto's van alle kanten, ook historische foto's van de RCE.
- [3D BAG pand 0297100000000583](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000000583) en de BAG-WFS: contour en dakvlakken.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): goten, nok, torenschacht, spits en maaiveld.
