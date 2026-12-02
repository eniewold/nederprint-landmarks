# Heilig Hartkerk · Oss

De Heilig Hartkerk aan Kromstraat 109 staat ook bekend als Bloemskerk. De laat-neogotische kruiskerk uit 1921 is ontworpen door W.Th. van Aalst. De geplande grote toren bleef ongebouwd. Rechts van het hoofdportaal staat de achthoekige traptoren. Boven de viering staat een open ogende dakruiter met naaldspits. Het model omvat BAG-pand `0828100001454885`, inclusief de gebouwde portieken en nevenruimten. De pastorie `0828100001466855` vormt een afzonderlijk BAG-pand. [Parochie Willibrordus](https://parochiewillibrordus.nl/?ids=kerk_heilighart&p=kerkpagina), [Cultuurhistorische waardenkaart Oss, p. 71](https://data.oss.nl/sites/default/files/open-data/17-rapport-toelichting-bij-chwk-oss-deel2.pdf#page=71)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 163533 / 419287 |
| Oriëntatie | Lokale +X loopt van de Kromstraat naar het koor, 68,65° tegen de klok in vanaf RD-oost |
| Buitenwerks | 58,73 × 43,99 × 35,46 m |
| Geldige AHN-terreinmonsters | 6,875–7,280 m NAP, mediaan 7,042 m NAP |
| Referentievlak en terrein-offset | 6,94 m NAP en −0,10 m terrein-offset |
| Schip en dwarsschip | Nok rond 31,1 m NAP |
| Traptoren naast de ingang | Hoogste AHN-cel 33,13 m NAP, modeltop 33,10 m NAP |
| Dakruiter boven de viering | AHN-lantaarncellen tot 34,71 m NAP. De spits erboven is uit fotoproporties geschat op 42,40 m NAP |

BAG en 3DBAG LoD2.2 bepalen de contour, de zijbeuken met lessenaarsdaken, de dwarskap, het veelzijdige koor en de lager gelegen aanbouwvolumes. De AHN-hoogtes bevestigen de kappen, de traptoren en de onderbouw van de vieringruiter. De twee lage achthoekige kapellen aan de voorgevel flankeren de ingangsvleugels. De voorgevel heeft een groot spitsboograam onder de wijzerplaat en drie lagere ingangen.

De breedten, posities en vormen van het gevelreliëf, portaalnissen, ramen en de galmopeningen zijn uit foto's geschat. De galmopeningen zijn blinde nissen voor de print. Glasroeden, uurwijzers, fijn siermetselwerk en spitskruisen zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-heilig-hartkerk-oss.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 2440 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de slanke spits op de viering, de traptoren rechts van het hoofdportaal en het lage front met twee achthoekige hoekkapellen. [Controlekaart](http://localhost:3000/kaart/51.76219/5.51082/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0828100001454885](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001454885)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Front, hoekkapellen, traptoren en spits. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Heilig_Hartkerk_(Oss)), [Parochiefoto Heilig Hartkerk](https://parochiewillibrordus.nl/?ids=kerk_heilighart&p=kerkpagina)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.76219/5.51082/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2440 driehoeken zonder steungroepen.
