# Protestantse Kerk (Urmond)

De Protestantse Kerk aan Grote Straat 67 is een classicistische zaalkerk uit 1685. De kerk staat op het hogere terras achter de voormalige pastorie en kosterij. Deze ordening hoort bij het Gulikse hofkerkcomplex dat na de godsdienstvrede ontstond. De kerk en pastorie zijn beschreven bij rijksmonument 34840. Het kerkgebouw heeft in de BAG één eigen pand. [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/34840), [Open Monumentendag gemeente Stein](https://www.gemeentestein.nl/data/downloadables/3/1/8/0/programma-open-monumentendag-2024.pdf#page=4), [Protestantse Gemeente Maas- en Beekdal](https://www.pgmbd.nl/kerkzegels_in_urmond/)

## Bestanden

- `protestantse-kerk-urmond.glb` bevat één verbonden `building:kerk`-node in meters.
- `protestantse-kerk-urmond.json` koppelt het model aan BAG-pand `0971100000034642`.
- De binaire STL’s op 1:1000 en 1:100 gebruiken millimeters met de onderkant op Z=0.
- `scripts/generate-protestantse-kerk-urmond.mjs` genereert het model, het catalogusitem en beide STL’s.

## Positie en bouwdelen

De oorsprong ligt bij RD [181469, 333556]. De lokale X-as loopt onder +50,28° ten opzichte van RD-oost langs de nok van de voorgevel naar het koor. Het terreinanker op de kerkterp ligt rond NAP +43,12 m. De modelvoet loopt 0,46 m onder dit peil.

Het schip heeft een zadeldak. Op de halfronde koorwand sluit een reeks straalsgewijze dakvlakken aan op dezelfde leien kap. De elf Ionische pilasters met kapitelen volgen de gemeten gevelvoorsprongen en sluiten aan op de doorlopende fries en kroonlijst. Aan beide flanken zitten vier rondboogvensters, waarvan het laatste op de bocht van het koor ligt. Aan de noordwestelijke kant ligt de hoofdtoegang onder het eerste rondboogvenster. De blinde zuidwestelijke kopgevel eindigt in een gebroken fronton met middenbekroning. De twee dakkapellen hebben eigen schilddakjes. De dakruiter heeft een gelede voet, twee leien kragen, een ingesnoerde klokhals en een slanke naald.

De langsnok ligt rond NAP +56,44 m, het eind van de nok boven het koor op +56,31 m en de naald op +61,015 m.

## Schattingen en vereenvoudiging

De BAG bepaalt de omtrek en de posities van de elf pilasters. AHN5 en 3D BAG bepalen de hoofdhoogten, dakvlakken en plaats van de dakkapellen. Foto’s geven de vorm en maatvoering van het fronton, de gevelopeningen en kapiteellijsten, de dakkapelprofielen en de geledingen van de dakruiter. De geschatte verhoudingen volgen de foto’s van het gebouw en een RCE-detailfoto van de ruiter. De naald eindigt in een klein printvlak. Het haantje en de fijne stang boven de spits, het fijnste kapiteelornament, de steengaatjes in het fries, roeden, voegen, hek, terrastrap en begroeiing blijven buiten de modelgeometrie. De voormalige pastorie en kosterij behoren tot afzonderlijke panden in het hofkerkcomplex.

## Controle

Het model bevat 4.294 driehoeken in één gesloten volume. De 1:1000-STL meet 16,729 × 10,097 × 18,355 mm. Op beide schalen zijn er nul facetten boven de 45°-overhanggrens en berekenen V2 en V3 0,0 mm³ steun. De modelvoet dekt 99,944% van de BAG-contour. Van de 570 geldige AHN5-cellen ligt 89,1% binnen 1 m en 92,8% binnen 2 m van de modelhoogten. Vier schuine fotokanten zijn vergeleken met de rechtstreeks uit de kaart uitgelezen PDOK-reconstructie. [Controlekaart](http://localhost:3000/kaart/50.99106/5.76418/200/1x1/0)

## Bronnen

- [Kerkgebouwen in Limburg, gevels en bouwgeschiedenis](https://www.kerkgebouwen-in-limburg.nl/kerken/urmond/protestantse-kerk-urmond), [RCE-detailfoto dakruiter](https://commons.wikimedia.org/wiki/File:Dakruiter_-_Urmond_-_20211872_-_RCE.jpg) en [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Urmond)).
- [BAG-pand](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/0971100000034642), [3D BAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000034642), [AHN5](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) en [orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 92 lagen zonder waarschuwingen. De webshop-preview en 3MF bevatten het gehele kerkmodel op schaal 1:1000 zonder steun. [Controlekaart](http://127.0.0.1:3000/kaart/rd/181468.54/333557.16/1:380/1x1/0.3)
