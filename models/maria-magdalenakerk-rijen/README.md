# Maria Magdalenakerk · Rijen

De Maria Magdalenakerk aan Hoofdstraat 60 is gemeentelijk monument WN021. De neogotische kruisbasiliek is ontworpen door H. van Groenendael. De eerste steen werd gelegd in 1905 en de kerk werd in 1906 ingewijd. Het model omvat BAG-pand `0784100000001612`, inclusief de ingebouwde westtoren, lagere zijbeuken, dwarsarmen en aanbouwen bij het koor. De oude pastorie en het parochiecentrum vormen een afzonderlijk pand. [Gemeente Gilze en Rijen](https://www.gilzerijen.nl/overzicht-gemeentelijke-monumenten-rijen), [Parochie Heilige Geest, bouwgeschiedenis](https://www.parochieheiligegeest.nl/wp-content/uploads/2014/01/Geschiedenis-MMKerk.pdf#page=2)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 122542 / 400347 |
| Oriëntatie | Lokale +X wijst van de westtoren naar het koor, 4,46° tegen de klok in vanaf RD-oost |
| Buitenwerks | 61,64 × 27,91 × 62,61 m |
| Geldige AHN-terreinmonsters | 8,627–9,229 m NAP, mediaan 8,936 m NAP |
| Referentievlak en terrein-offset | 8,59 m NAP en −0,35 m terrein-offset |
| Schip en dwarskap | Nokken circa 32,6 m NAP |
| Westtoren | Hoogste AHN-cellen 69,28–71,12 m NAP, modeltop 71,20 m NAP |
| Vieringruiter | AHN-cellen rond de lantaarn tot 37,26 m NAP, fotogebaseerde spits 45,19 m NAP |

BAG, 3DBAG LoD2.2 en AHN bepalen de kapvlakken van het schip, dwarsschip, veelzijdig gesloten koor, zijbeuken en nevenruimten. De westtoren heeft een verjongende romp, hoeksteunberen, vier pinakels naast de leien spits en blinde galmgaten. De gemeentelijke beschrijving vermeldt 80 m voor de toren. Voor de modeltop zijn de hoogste AHN-cellen en de verhoudingen op schuine foto's gebruikt.

De hoekpinakels, beide spitsprofielen, portaalnissen, klokvlakken en raam- en galmopeningen zijn uit foto's aangevuld of geschat. De galmgaten zijn als blinde nissen uitgevoerd voor de print. Glasroeden, uurwijzers, fijn siermetselwerk, kruisen en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-maria-magdalenakerk-rijen.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. Een rastercontrole op 0,15 m laat zien dat de modelvoet ongeveer 99% van de BAG-contour dekt. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 3092 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de gelede westtoren met vier pinakels, de spits op de viering en de zevenzijdige koorsluiting met lagere aanbouwen. [Controlekaart](http://localhost:3000/kaart/51.59111/4.91883/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0784100000001612](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0784100000001612)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Westtoren, zijgevels, koor en beide spitsen. [Galerij Wikimedia Commons, inclusief Beeldbank RCE](https://commons.wikimedia.org/wiki/Category:Exterior_of_Maria_Magdalenakerk_(Rijen))

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.59111/4.91883/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3092 driehoeken zonder steungroepen.
