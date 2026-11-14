# Nederlands Hervormde Kerk (Bergharen)

Laatgotische pseudobasiliek aan de Veldsestraat op een zandopduiking ten zuiden van het dorp. Het driebeukige schip uit circa 1475–1525 staat onder één kap. Het middenschip is steiler (circa 54 graden) dan de zijbeuken (circa 41 graden), zodat de kap een knik heeft. De westtoren is laatromaans (14e eeuw) en wordt aan drie kanten door de zijbeuken omsloten. Hij draagt een achtzijdige ingesnoerde spits. Het koor met zijkapellen is in 1826 gesloopt en de bogen aan de oostkant zijn dichtgezet. Toren en schip zijn rijksmonumenten 9306 en 9305.

## Bestanden

- `nederlands-hervormde-kerk-bergharen.glb`: één node `building:kerk`, meters, Y omhoog.
- `nederlands-hervormde-kerk-bergharen.json`: catalogusitem. Het vervangt BAG-pand 0296100000026493 en bevat 12 `groundSamplePoints` op 0,8 m buiten de gevels.
- `nederlands-hervormde-kerk-bergharen-1-1000.stl` en `nederlands-hervormde-kerk-bergharen-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-nederlands-hervormde-kerk-bergharen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in het midden van de BAG-contour (RD 174095,41; 428872,27), op maaiveld NAP +8,7 m. De X-as loopt langs de nok van west naar oost (`xAxis` [0,99746; 0,0710], gemeten aan de langsgevels en de nok). De toren staat aan de westkant (-X) en de zuidgevel aan -Y.

## Onderdelen en maten

- Schip, 20,46 × 16,66 m. Goot 6,2 m, knik 10,4 m bij 3,6 m uit de as, nok 15,3 m (NAP 14,9; 19,1; 24,0). De dakvlakken zijn per beuk uit het AHN-DSM gefit en symmetrisch gemaakt.
- De oostgevel van het middenschip is recht en heeft de dichtgezette koorboog als ondiepe nis. De zijbeuken eindigen aan de oostkant in een steil schild, met daaronder de dichtgezette kapelbogen als nis.
- Westtoren, 6,0 × 6,4 m. De schacht loopt tot 14,45 m (NAP 23,15) en heeft twee galmgaten aan de noord-, zuid- en westkant. De spits gaat van het vierkant via een achtkant op 16,3 m naar een top op 28,8 m (NAP circa 37,5).
- Steunberen met een versnijding op 2 m staan tussen de vijf traveeën en dubbel op de vier hoeken. Spitsboogvensters zijn blinde nissen. In de zuidgevel staat een deur onder het vierde venster en in de toren een westdeur.

## Geschat en weggelaten

- Geschat uit foto's: de vensters, deuren, galmgaten en steunberen (plaats en maat), de helling van het schild op de zijbeuken en de hoogte van de spitstop. Het AHN meet 37,1 m NAP in een cel van 0,5 m, dus de naaldpunt ligt iets hoger. Het kruis is niet meegenomen.
- Weggelaten: de licht uitkragende voet van de spits, het wijzerplaatkapelletje op de spits, de schoorsteenpijp op het zuiddak en de plint. Die zijn allemaal kleiner dan 0,9 m. De kerkhofmuur is ook niet gemodelleerd.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De volumetoename door overhangsteun bij 45 graden blijft onder 3 %. Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's. Het PDOK-pand verdwijnt en de voet zakt een mediaan van 0,53 m in het PDOK-maaiveld.

Kaart: http://localhost:3000/kaart/51.84810/5.66433/200/1x1/0

## Bronnen

- [Rijksmonumentenregister 9306](https://monumentenregister.cultureelerfgoed.nl/monumenten/9306): toren met achtzijdige ingesnoerde spits, omsloten door de zijbeuken.
- [Archimon](https://archimon.nl/gelderland/bergharenherv.html): bouwgeschiedenis.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Bergharen): foto's van alle kanten en een plattegrond van de RCE.
- [3D BAG pand 0296100000026493](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0296100000026493) en de BAG-WFS: contour en dakvlakken.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): goot, knik, nok, torenschacht, spits en maaiveld.
