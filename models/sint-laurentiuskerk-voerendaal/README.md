# Sint-Laurentiuskerk Voerendaal

De Sint-Laurentiuskerk aan Kerkplein 37 is rijksmonument 37884. De voorganger werd in 1049 ingewijd. De romaanse westtoren is het oudste bewaarde bouwdeel. Het bakstenen zaalschip dateert uit 1842. De uitbreiding uit 1916 kreeg een hoog dwarspand, twee ronde zijsluitingen en een rond oostkoor met een stenen klokkengevel erboven. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/37884) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/voerendaal/laurentius) · [Erfgoednota Voerendaal](https://www.voerendaal.nl/fileadmin/Gemeente_Voerendaal/Over_Voerendaal/Toerisme_en_Erfgoed/Erfgoednota.pdf#page=15)

## Maatvoering en bronbeelden

- Dit model vervangt BAG-pand `0986100000487949` van 955,66 m². De oorsprong is RD `[192966, 321655]`. Lokale +X loopt 9,18° noordelijk van oost, van westtoren naar koor. De drie bogen van de BAG-contour leveren stralen van 5,22 m voor het oostkoor, 5,46 m voor de noordsluiting en 4,33 m voor de zuidsluiting. Ook de scheve westtoren, twee lage bijruimtes naast het koor en de korte westelijke noorduitbouw volgen deze contour. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0986100000487949) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) · [Plattegrond parochie](https://federatiedeweg.nl/wp-content/uploads/2024/04/parochiefederatie-de-weg-herinrichting-img-oude-situatie.png)
- De gemodelleerde kapvlakken van het schip, dwarspand en de bijruimtes volgen het hoogtebeeld en de gemeten dakvlakken. De nok van het schip ligt op NAP +101,48 m, de hoge doorlopende koornok rond +102,8 m en de klokkengevel op +106,03 m. Het laagste bemonsterde kaartmaaiveld ligt op ellipsoïdehoogte +131,7165 m. Het overeenkomende AHN-terreinpeil is NAP +86,0334 m. De modelvoet reikt 0,55 m onder het gekozen maaiveldanker. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) · [Doorsnede parochie](https://federatiedeweg.nl/wp-content/uploads/2024/04/parochiefederatie-de-weg-herinrichting-img-doorsnede.png)
- De gemeten PDOK-reconstructie bevat de hoofdvolumes en een afgeknotte torenspitstop, tot ellipsoïdehoogte +150,21 m. Het landmark reconstrueert de doorlopende leien spits en de zelfstandige oostelijke klokkengevel. Rondboogvensters aan de lange zijden, galmgaten, vier ronde wijzerplaten, drie lage zuidelijke daklichten en de drie gebogen gevels zijn op grond van foto’s uitgewerkt. [RCE-zuidwestfoto uit 2021](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/37884) · [Noordwestfoto](https://www.kerkgebouwen-in-limburg.nl/files/1410/h239/kerkvoerendaal4klein.jpg) · [Noordfoto](https://www.kerkgebouwen-in-limburg.nl/files/43687/h239/dsc_0125.jpg) · [Oostzuidoostfoto](https://www.kerkgebouwen-in-limburg.nl/files/43680/h239/dsc_0118.jpg)

## Schattingen en schaal

De leien spits met kleine bekroning is geschat op NAP +111,65 m uit fotovorm en de gemeten lagere spitsvlakken. De afzonderlijke AHN-reflectie op +113,56 m hoort vermoedelijk bij de fijne metalen bekroning. De windvaan en het kruis zijn voor deze schaal weggelaten. De precieze breedtes, hoogtes en dieptes van de vensters, portalen, klokvelden, daklichten en goten volgen verhoudingen uit de foto’s. De wijzerplaten zijn ondiep opliggend reliëf. De open klokkengevel is als een smalle kap boven tweezijdige ondiepe nissen uitgevoerd. Gevelankers, maaswerk, fijn buitenbeslag en eventuele kleine dakdoorvoeren zijn weggelaten.

De GLB bevat één gesloten `building:kerk`-volume met 5.356 driehoeken. Het 1:1000-STL meet 51,62 × 32,80 × 26,17 mm inclusief de voet onder maaiveld. Beide STL’s en de GLB hebben nul neerwaarts gerichte facetten steiler dan 45° boven de bodem. De zelfstandige V2- en V3-controle berekent 0,00 mm³ steun bij beide schalen. Het 1:100-STL is 516,23 × 328,03 × 261,67 mm en is bedoeld als referentie voor grootformaat of segmentatie.

## Genereren

Vanuit de modelrepository

```sh
node scripts/generate-sint-laurentiuskerk-voerendaal.mjs
```

De volledige proefuitsnede bevat de kerk met de 3MF zonder steundelen. Bambu Studio maakte 131 lagen tot 26,2 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/192966.18/321655.10/1:380/1x1/0.42)
