# Hervormde Kerk · Made

De Hervormde Kerk aan Patronaatstraat 27 is rijksmonument 28088. De huidige zaalkerk bewaart het driezijdig gesloten koor van de vroeg-zestiende-eeuwse voorganger. De kerkgemeente noemt een stichting in 1511 en beschrijft hoe de kerk in 1778–1779 werd verkleind en een dakruiter kreeg. Het monumentenregister vermeldt de ingrepen van 1776 en het herstel in 1905. Het actuele BAG-pand `1719100000013826` heeft bouwjaar 1511 en een bijeenkomstfunctie. De 3DBAG-snapshot draagt bouwjaar 1800. Het model omvat zaal, koor, hoofdportiek en consistorie binnen hetzelfde BAG-pand. [Kerkgeschiedenis](https://protestantsekerkmadedrimmelen.nl/41/geschiedenis-kerk-made), [Rijksmonument 28088](https://www.monumenten.nl/monument/28088)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 114257 / 410223 |
| Oriëntatie | Lokale +X wijst naar het koor, 9,62° met de klok mee vanaf RD-oost |
| Buitenwerks | 23,24 × 17,49 × 20,89 m |
| AHN-terreinmonsters | 2,905–3,050 m NAP, mediaan 2,957 m |
| Referentievlak en terrein-offset | 2,91 m NAP en −0,05 m terrein-offset |
| Zaalnok | Rond 16,34 m NAP |
| Noordelijke consistorie en zuidelijke portiek | Nok circa 8,6 en 7,0 m NAP |
| Dakruiter | Hoogste bruikbare AHN-cel 22,10 m NAP, fotogebaseerde spits zonder windvaan 23,80 m NAP |

De langskap heeft een schild in het westen en drie aflopende koorvlakken in het oosten. Het koor, de hoofdportiek en de consistorie zijn afzonderlijk bemeten aan de hand van BAG, 3DBAG LoD2.2 en AHN op 0,5 m. Rondboogvensters en getrapte steunberen geven de geleding van de zaal. Het meest oostelijke, dichtgemetselde koorvenster is herkenbaar aan een ondiepe spitsboog. De positie en maat van vensters, deuren, klokvlak en steunberen zijn geschat uit foto's. De gebogen spits en het bovenste deel voorbij de hoogste AHN-retour volgen fotoproporties. De open klokkenstoel krijgt blinde nissen voor de print. Glasroeden, uurwijzers, balusters en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-hervormde-kerk-made.mjs
```

Vier schuine aanzichten van de definitieve geometrie zijn vergeleken met de apptegels van de PDOK 3D Basisvoorziening, de luchtfoto en bronfoto's. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 1216 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de slanke dakruiter, de driezijdige koorsluiting met steunberen en de twee lage aanbouwen aan weerszijden van de zaal. [Controlekaart](http://localhost:3000/kaart/51.67933/4.79811/200/1x1/0)

## Bronnen

- BAG-contour en dakvlakken. [3DBAG 1719100000013826](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1719100000013826)
- Hoogtes van terrein, kappen en dakruiter, plus de luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Schuine en frontale foto's van de zuidgevel, koorsluiting en westgevel. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Made)
- Het kleine deurtje in de westgevel hield vroeger de toegang voor de klokkenluider gescheiden van die voor de kerkgangers. [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/over-het-lui-deurtje-in-de-hervormde-kerk-van-made)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.67933/4.79811/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1216 driehoeken zonder steungroepen. De definitieve versie is vanuit vier hoeken vergeleken met PDOK, drie foto's en een luchtfoto.
