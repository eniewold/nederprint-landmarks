# Lutherse Kerk (Heusden)

Het voormalige Hoofdwachtgebouw op de hoek van de Putterstraat en Lombardstraat werd in 1774 als lutherse kerk ingewijd. Na oorlogsschade en sloop in 1948 bouwde Ferdinand B. Jantzen op dezelfde plaats de huidige zaalkerk, die op 23 december 1951 in gebruik werd genomen. BAG registreert 1801. De aanduiding als rijksmonument 408720 betreft het historische Vollebregt-orgel. De Evangelisch-Lutherse Gemeente Zuid-Nederland houdt nog vieringen in het gebouw.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (137888, 416104). De lokale X-as volgt de nok naar de noordwestelijke klokkenstoel, 145,99° tegen de klok in vanaf RD-oost.
- De binaire STL meet 12,28 × 6,91 × 11,87 mm op schaal 1:1000.

De kerk valt binnen BAG-pand `0797100000000378`. De aanliggende gebouwen behouden hun afzonderlijke contour. Vijf monsters liggen rondom het pand. De voet ligt 0,30 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-lutherse-kerk-heusden.mjs`.

## Bouwvorm en maten

De zaalkerk bestaat uit twee doorgaande dakvlakken, een gemetselde kopgevel met hoofdportaal en klokkenstoel en drie rondboogvensters aan de Lombardstraat. Een schoorsteen aan het andere nokuiteinde en de lage dorpels staan in het model. De klokkenstoel heeft voor de printbaarheid een dragende kern met een blinde opening. Losse onderdelen zoals de zwanenwindvaan, de klok, het gevelkruis en de raamroeden ontbreken op het schaalmodel.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN 0,5 m geeft een kerknok rond NAP +12,81 m, een schoorsteentop op +13,78 m, een belforttop op +14,52 m en maaiveld rond +2,95 m. De vorm van de klokkenstoel, de maat en diepte van de vensters, de dorpels en het schoorsteenprofiel zijn geschat uit fotoverhoudingen. Het model behoudt de lichte schuinte van de achterste buitenmuur uit BAG.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 372 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Historisch Heusden, Bart Beaard](https://heusden.nieuws.nl/historisch-heusden/historisch-heusden-evangelisch-lutherse-gemeente-heusden) voor de voorganger en wederopbouw. [Rijksmonumentenregister 408720](https://monumentenregister.cultureelerfgoed.nl/monumenten/408720) voor het orgel. [Luthers Zuid-Nederland](https://www.lutherszuidnederland.nl/elg-znl/heusden/vieringen-heusden/) voor de vieringen.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000378), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Straatbeeld, Svenska kyrkan](https://www.svenskakyrkan.se/platser/7360-svenska-kyrkan-nederlanderna-lutherse-kerk-heusden) en [straat- en gevelbeelden in Heusden](https://www.breda-en-omgeving.nl/fotos-heusden-vesting-6.htm) voor de bouwdetails.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.73340/5.13948/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 372 driehoeken zonder steungroepen.
