# Sint-Gertrudiskerk · Ossendrecht

De Sint-Gertrudiskerk aan Dorpsstraat 1 is gemeentelijk monument Woe-1. P.J. van Genk ontwierp de neogotische driebeukige kruisbasiliek uit 1897. Het model omvat BAG-pand `0873100000427782`, inclusief de ingebouwde westtoren, lagere zijbeuken, dwarsarmen en nevenruimten rond het koor. [Gemeente Woensdrecht](https://www.woensdrecht.nl/rk-parochiekerk-st-gertrudis-ossendrecht), [Gemeentelijk erfgoedregister, p. 2](https://cuatro.sim-cdn.nl/woensdrecht/uploads/erfgoedregister-gemeente-woensdrecht.pdf#page=2)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 80908 / 378869 |
| Oriëntatie | Lokale +X wijst van de westtoren naar het koor, 23,75° met de klok mee vanaf RD-oost |
| Buitenwerks | 50,29 × 30,30 × 55,47 m |
| Geldige AHN-terreinmonsters | 11,142–11,898 m NAP, mediaan 11,71 m NAP |
| Referentievlak en terrein-offset | 11,13 m NAP en −0,58 m terrein-offset |
| Schip en dwarsschip | Nokken circa 31,4–31,5 m NAP |
| Westtoren | AHN-cellen tot 41,83 m NAP, 3DBAG-geveltoppen tot 44,9 m NAP |
| Naaldspits westtoren | Modeltop 66,60 m NAP, geschat aan de hand van foto's en de historisch vermelde torenhoogte van 57 m |
| Vieringruiter | AHN-lantaarncellen tot 33,87 m NAP, fotogebaseerde modeltop 42,45 m NAP |

De lage maaiveldreferentie bij de westtoren laat de sokkel aansluiten op het talud van de Brabantse Wal. BAG, 3DBAG LoD2.2 en AHN bepalen de reeks dakvlakken van het schip, de dwarskap en het veelzijdig gesloten koor. De westtoren heeft een vierkante romp met vier geveltoppen om de voet van de achtkantige spits. Het traptorentje naast de westtoren en de kleinere vieringruiter staan als afzonderlijke bouwdelen in het model.

Beide spitsen zijn boven de betrouwbare AHN-metingen geschat uit de verhoudingen op schuine foto's. Voor de hoogte van de westtoren is ook de historische opgave van 57 m gebruikt. De uitgevoerde top eindigt bij de kap. Verder zijn posities en maten van de wijzerplaten, spitsboogvensters, steunberen en galmgaten geschat. De galmgaten zijn als blinde nissen uitgevoerd. Uurwijzers, glasroeden, kruis en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-sint-gertrudiskerk-ossendrecht.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 3030 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de slanke westspits en kleinere vieringruiter, de topgevels van het dwarsschip en de aansluiting van de lage nevenruimten op het koor. [Controlekaart](http://localhost:3000/kaart/51.39411/4.32265/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0873100000427782](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0873100000427782)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Historische torenhoogte. [Heemkundekring Het Zuidkwartier, Tijding, p. 23](https://www.hkk-zuidkwartier.nl/files_static/tijding/1997-1.pdf#page=23)
- Voorgevel, zijgevels, koor en beide spitsen. [Galerij Wikimedia Commons, inclusief Beeldbank RCE](https://commons.wikimedia.org/wiki/Category:Exterior_of_Sint_Gertrudiskerk,_Ossendrecht)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.39411/4.32265/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3030 driehoeken zonder steungroepen. De geometriecontrole en app-export zijn geslaagd. Een afzonderlijke Bambu Studio-slicertest gaf lokaal geen uitvoer.
