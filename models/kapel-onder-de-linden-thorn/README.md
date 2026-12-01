# Kapel onder de Linden (Thorn)

De Loretokapel aan Kapel 4 in Thorn is in 1673 gebouwd in opdracht van kanunnikes Clara Elisabeth van Manderscheidt-Blankenheim en in 1674 in gebruik genomen. Aan de westkant kwam in 1811 een hoger deel. De aangebouwde biechtkapel aan de noordkant dateert uit 1898 en bevat de huidige ingang. De kapel is rijksmonument 35513. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/35513), [Geschied- en heemkundige kring Het Land van Thorn](https://www.ghklandvanthorn.nl/index.php/Monument:Thorn:Kapel_Onder_De_Linden)

## Bestanden

- `kapel-onder-de-linden-thorn.glb` bevat één verbonden `building:kapel`-node in meters.
- `kapel-onder-de-linden-thorn.json` koppelt het model aan BAG-pand `1641100001085359`.
- De binaire STL’s op 1:1000 en 1:100 gebruiken millimeters met de onderkant op Z=0.
- `scripts/generate-kapel-onder-de-linden-thorn.mjs` genereert het model, het catalogusitem en beide STL’s.

## Positie en bouwdelen

De oorsprong ligt bij RD [186460, 353556]. De lokale X-as loopt onder +32,34964° ten opzichte van RD-oost langs de nok van de westkop naar het koor. Het terreinanker ligt op circa NAP +29,06 m aan de zuidkant. De modelvoet loopt 0,43 m onder dit peil.

Het model bevat drie afzonderlijke dakprofielen. De westuitbreiding heeft een hogere zadelnok op NAP +37,75 m. De nok van de oude kapel ligt op NAP +36,06 m. De noordelijke biechtkapel heeft een eigen zadeldak met een nok op circa NAP +33,69 m en drie halfronde uitbouwen met kleine schilden. De beide hoofdvolumes hebben een eigen dakruiter. De westelijke en oostelijke spits eindigen op respectievelijk NAP +40,94 m en +38,48 m.

De straatgevel heeft drie hardstenen deuromlijstingen, twee lage luikvensters en een hoger venster in het westdeel. Het model bevat het ovale westvenster en de stichtingssteen, de westingang van de biechtkapel, de oostelijke rondboognis en de puntboogvensters van de biechtkapel.

## Schattingen en vereenvoudiging

De BAG bepaalt de gebouwcontour. AHN5 en 3D BAG bepalen de hoofdhoogten en dakvlakken. De rasterwaarden boven de kapel bevatten veel toppen van lindekronen. Bruikbare AHN5-punten bereiken circa NAP +40,70 m bij de westelijke ruiter. De hogere leien top en de oostelijke ruiter zijn geijkt aan zijfoto’s en schuine luchtfoto’s. De precieze maatvoering van galmnissen, gevelnissen en timmerwerk, de afdekkingen van de ronde uitbouwen en de uitsteken van goten en dakranden zijn geschat. De westelijke klokkenstoel heeft vier galmnissen rond een gesloten kern. De vier stijlen van de smallere oostelijke klokkenstoel zijn als ondiep hoekreliëf gevormd. De spitsen hebben een klein eindvlak. Fijn metaalwerk, roeden, voegen, verflagen en losstaande onderdelen blijven buiten de geometrie.

## Controle

Het model bevat 1.780 driehoeken in één gesloten volume. De 1:1000-STL meet 22,229 × 10,702 × 12,310 mm. Op beide schalen zijn er nul facetten boven de 45°-overhanggrens en berekenen V2 en V3 0,0 mm³ steun. De modelvoet dekt 99,982% van de BAG-contour. Van de 161 AHN5-cellen op het vrij zichtbare zuiddak ligt 96,9% binnen 1 m en 98,8% binnen 2 m van de modelhoogten. De vergelijking gebruikt vier fotokanten naast de rechtstreeks uit de kaart uitgelezen PDOK-reconstructie. [Controlekaart](http://localhost:3000/kaart/51.17057/5.83702/200/1x1/0)

## Bronnen

- [Kerkgebouwen in Limburg, geschiedenis en fotoreeks](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/kapel-van-de-ol-vrouwe-onder-de-linden-loretokapel), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Loretokapel_(Thorn)) en [Pauline Wandelt, straatgevel in oktober 2026](https://www.paulinewandelt.com/bezoek-aan-het-witte-stadje-thorn-lb-en-een-wandeling-langs-negen-kapelletjes/).
- [BAG-pand](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1641100001085359), [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001085359), [AHN5](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) en [orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 62 lagen zonder waarschuwingen. De webshop-preview en 3MF bevatten beide dakruiters en alle uitbouwen in een uitsnede van 100 × 100 mm zonder steun. [Controlekaart](http://127.0.0.1:3000/kaart/rd/186459.78/353556.26/1:380/1x1/0.35)
