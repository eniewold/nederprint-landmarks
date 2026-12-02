# Protestantse kerk · Uitwijk

De Hervormde kerk aan Kerkplein 2 in Uitwijk is rijksmonument 39623 en wordt gebruikt door de Protestantse gemeente Uitwijk-Waardhuizen. Het eenbeukige schip dateert uit de 14e eeuw. Het smallere, driezijdig gesloten koor is vroeg-15e-eeuws en de zware westtoren dateert van omstreeks 1300. De BAG vermeldt bouwjaar 1241 voor het gehele pand `0874100000001660`, waaronder zowel de kerkzaal als de toren vallen. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/39623), [Protestantse Gemeente Uitwijk-Waardhuizen](https://www.uw-kerk.nl/onze-kerk/uitwijk.html), [Kerkenpaspoort gemeente Altena](https://open.gemeentealtena.nl/fileadmin/Altena_bestanden/woo/Actief_openbare_informatie/Onderzoeken/Altena_KerkenPaspoort_klein.pdf#page=53)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 128847 / 421918 |
| Oriëntatie | Lokale +X loopt van de westtoren naar het koor, 8,48° tegen de klok in vanaf RD-oost |
| Buitenwerks | 30,27 × 9,12 × 24,72 m |
| Geldige AHN-terreinmonsters | 1,719–2,523 m NAP, mediaan 1,951 m NAP |
| Referentievlak en terrein-offset | 1,68 m NAP en −0,27 m terrein-offset |
| Schipnok | Circa 13,2 m NAP |
| Westtoren | Metselwerk tot circa 14,9 m NAP, hoogste AHN-cellen 26,26–26,45 m NAP |
| Ingesnoerde spits | Modeltop 26,40 m NAP |

BAG en 3DBAG LoD2.2 bepalen de contour, de kapvlakken van het schip en de driezijdige koorsluiting. De vierkante westtoren heeft twee waterlijsten, een klokkengeleding en een steile achtkantige spits met een kleine dakkapel. AHN bevestigt de hoogte en ligging van de spits.

De profilering van de spitsvoet en dakkapel, de waterlijsten, raam- en galmnissen, wijzerplaat en steunberen zijn geschat uit AHN en schuine foto's. De galmgaten zijn als blinde nissen uitgevoerd voor de print. Glasroeden, uurwijzers, antenne en windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-protestantse-gemeente-uitwijk-waardhuizen.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 1192 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Een rastercontrole op 0,10 m laat zien dat de modelvoet ongeveer 99,9% van de BAG-contour dekt. Controleer op de kaart de ingesnoerde spits met kleine dakkapel, de waterlijsten van de vierkante toren en het driezijdig gesloten koor. [Controlekaart](http://localhost:3000/kaart/51.78531/5.00819/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0874100000001660](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0874100000001660)
- Terrein, dak- en torenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Westtoren, spits, zijgevels en koor. [Galerij Wikimedia Commons, inclusief Beeldbank RCE](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Uitwijk)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.78531/5.00819/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1192 driehoeken zonder steungroepen.
