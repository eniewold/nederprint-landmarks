# Sint-Antoniuskapel in Thorn

De Sint-Antoniuskapel staat bij de kruising van de Heerbaan en Boekenderweg. Het wegkapelletje is gesticht in 1742 en werd in 1923 gerestaureerd. Na een aanrijding in 2005 is het in 2006 opnieuw gebouwd en enkele meters teruggezet, op een hoger peil dan voorheen. Het geregistreerde rijksmonumentnummer is 35452. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/35452) · [Verslag van de herbouw](https://www.kruisenenkapellenlimburg.nl/files/3924/k%26k-nummer%2B31.pdf#page=5)

## Bronnen en maatvoering

- De webshoptegel levert in deze uitsnede van 100 × 100 m geen gebouwmesh. Ook de actuele BAG heeft hier geen pand. Het model voegt de kapel toe met een eigen BGT-voetafdruk van 1,640 × 1,640 m en 2,690 m². De projectie dekt 100,00% van die voetafdruk. De uitkragende dakplaten en omlijsting voegen circa 0,266 m² toe, zonder overlap met omringende BGT-bouwwerken. [BGT-contour](https://api.pdok.nl/lv/bgt/ogc/v1/collections/overigbouwwerk/items/764d771c-e159-5140-8ffb-f800e549eb30) · [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items)
- De RD-oorsprong ligt op `[186769.078, 353675.848]`. De lokale +X-as wijst onder −40,351° vanaf RD-oost naar de voorgevel en het toegangspad. De vijf ankers geven +28,549 tot +28,625 m NAP in AHN-DTM en minimaal +73,2616 m ellipsoïdaal in het webshopterrein. De modelvoet ligt 0,50 m onder het maaiveld.
- Het modelleerniveau volgt de luchtfoto, het vooraanzicht en de twee schuine foto's van na de herbouw. De nokhoogte van +30,688 m NAP is geschat uit de gemeten gevelbreedte en de foto's. De tien AHN-DSM-cellen boven de BGT-voet liggen op +31,16 tot +37,83 m en zijn vervuild door de omringende bomen. De gesloten achtergevel en doorlopende dakvorm zijn afgeleid uit de zijfoto's en de luchtfoto. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) · [Voor- en zijfoto's](https://www.kerkgebouwen-in-limburg.nl/kerken/thorn/antoniuskapel-thorn) · [Schuine foto uit 2014](https://commons.wikimedia.org/wiki/File:Wegkapelletje_H._Antonius,_Thorn.JPG) · [Frontfoto uit 2019](https://commons.wikimedia.org/wiki/File:Antoniuskapel_(49072365768).jpg)

De plint, beide puntgevels, het zadeldak met afgeplatte nok en de getoogde nis met hardstenen omlijsting zijn afzonderlijk gevormd en verenigd in één printvolume. De nis bevat een afgeschuinde binnenwand om zonder steun te sluiten. De plaatteksten, het traliewerk, het fijne smeedijzer, het beeldje en het vlakke toegangsmozaïek zijn op schaal weggelaten.

## Printcontrole

| Uitvoer | Losse afmetingen | Steile ondervlakken bij 45° | V2 | V3 met bruglimiet 5 mm |
|---|---:|---:|---:|---:|
| STL 1:1000 | 1,667 × 1,790 × 2,639 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 16,672 × 17,902 × 26,390 mm | 0 | 0 mm³ | 0 mm³ |

V2 en V3 zijn per schaal uitgevoerd na de RD-plaatsingsrotatie. De GLB en beide STL's bevatten één gesloten volume van 162 driehoeken.

## Reproductie

```powershell
node scripts/generate-sint-antoniuskapel-thorn.mjs
```

Bambu P1S met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit verwerkt het model in 13 lagen zonder waarschuwingen. De volledige kapel is aanwezig in de preview-export en 3MF op 1:1000, zonder steun. [Controlekaart](http://127.0.0.1:3000/kaart/rd/186768.87/353676.10/1:380/1x1/0.36)
