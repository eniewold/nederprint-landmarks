# Gerardus Majellakerk · Tilburg

De Gerardus Majellakerk aan Wassenaerlaan 34 werd in 1923 in gebruik genomen. Jos Cuypers en Pierre Cuypers jr. ontwierpen de driebeukige bakstenen kerk. Aan de koorzijde staat een smalle klokkentoren met een houten bekroning. De BAG vermeldt bouwjaar 1922 voor de kerk met aangebouwde oude pastorie. Beide liggen in pand `0855100000196040`. De nabijgelegen multifunctionele accommodatie en het losse bijgebouw hebben hun eigen BAG-contour. [Parochie De Goede Herder](https://parochiedegoedeherder.nl/over-ons/locaties/h-gerardus-majella-trouwlaan/), [Heemkundekring Tilburg](https://www.monumententilburg.nl/monumenten/kerk-wassenaerlaan/)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 133649 / 395634 |
| Oriëntatie | Lokale +X loopt langs de nok naar het koor, 1,24° met de klok mee vanaf RD-oost |
| Buitenwerks | 46,27 × 39,45 × 19,45 m |
| Geldige AHN-terreinmonsters | 13,675–14,195 m NAP, mediaan 13,825 m NAP |
| Referentievlak en terrein-offset | 13,65 m NAP en −0,18 m terrein-offset |
| Hoofdnok | AHN circa 32,23 m NAP, model 32,2 m NAP |
| Kleine klokkentoren | Hoogste AHN-cel 33,04 m NAP, modeltop 33,10 m NAP |
| Pastorie en lage nevenruimten | Pastorie circa 25,8 m NAP, lage aanbouwdaken circa 16,6–22,6 m NAP |

BAG en 3DBAG LoD2.2 bepalen de contour, de kapvlakken van het schip en de lagere zijbeuken, de twee schildkappen bij het koor en de aangebouwde voormalige pastorie. De lange hoofdkap heeft zes kleine dakkapellen. De entreegevel heeft een rondboogportiek onder een kleine topgevel en een groep hoge vensters. Aan de koorzijde staan de ronde raamnis en de smalle toren links van het midden vanuit het schip gezien.

De raam-, deur- en galmnissen, de dakkapelprofielen en de precieze overgang naar het kapje op de klokkentoren zijn geschat uit AHN en schuine foto's. De galmgaten zijn als blinde nissen uitgevoerd voor de print. Siermetselwerk, glasroeden en de houten schoren in het klokkenkapje zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-gerardus-majellakerk-tilburg.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 2654 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Een rastercontrole op 0,12 m laat zien dat de modelvoet ongeveer 99,7% van de BAG-contour dekt. Controleer op de kaart de smalle klokkentoren naast het ronde koorvenster, de zes dakkapellen en de aansluiting op de oude pastorie. [Controlekaart](http://localhost:3000/kaart/51.54921/5.07943/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0855100000196040](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000196040)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Historische plattegrond, voorgevel, zijgevels en koortoren. [Galerij Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk_(Tilburg)), [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/de-h-gerardus-majellakerk-in-tilburg)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.54921/5.07943/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2654 driehoeken zonder steungroepen.
