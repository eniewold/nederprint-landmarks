# Sint Maartenskapel (Utrecht)

De Sint Maartenskapel is gevestigd in het zeventiende-eeuwse huis aan de Herenstraat 27. Het model toont de vijf traveeën van de voorgevel, de rechte kroonlijst, de poort van het voormalige Herenhofje en de samengestelde dakvorm achter de gevel. De kapelruimte zit in het pand. Een aparte toren of kapelkap is hier niet aanwezig. Het landmark bevat het volledige BAG-pand, inclusief de aangebouwde volumes naast en achter de voorgevel, omdat de kaart dit pand als geheel vervangt.

## Bronnen en maten

- [Rijksmonument 36129](https://monumentenregister.cultureelerfgoed.nl/monumenten/36129), [Open Monumentendag](https://www.openmonumentendag.nl/monument/vrij-katholieke-kerk/) en [DBNL](https://www.dbnl.org/tekst/dolf001utre02_01/dolf001utre02_01_0012.php) beschrijven het huis, de pilastergevel en de poort.
- [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening) en [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000014792) leveren de contour en dakvlakken. Het BAG-pand beslaat 593,78 m². De gevel staat langs de Herenstraat en het lange achtervolume sluit aan op het binnenterrein.
- [AHN](https://www.ahn.nl/ahn-viewer) geeft een maaiveld van circa 2,91 m NAP voor de kapel, een hoofdnok van circa 16,10 m NAP en een hoogste schoorsteen van circa 17,57 m NAP.
- [Schuine straatfoto's](https://commons.wikimedia.org/wiki/Category:Herenstraat_27,_Utrecht) bevestigen de pilasters, de blinde bovenste middentravee, de terugliggende poort en de schoorstenen. De lagere achterbouwen zijn beoordeeld met de reconstructie en luchtfoto. De straatfoto's laten het binnenterrein nauwelijks zien.

## Model en print

De generator bouwt de twee zadeldaken, de hogere hofvleugel en de lagere achterbouwen als afzonderlijke bouwdelen met gemeten dakvlakken. De gevel is opgebouwd uit aangebrachte profielen voor de kozijnen, kroonlijst, poort en erker, met oplopende bovenzijden in de uitsparingen. De fotoverhoudingen bepalen de breedte en diepte van de geveldetaillering en dakkapellen. Klein metselwerk, het kapelinterieur en details van gevelopeningen op het binnenterrein zijn weggelaten.

Het model is 23,47 × 42,35 × 15,33 m inclusief 0,67 m voet onder het straatniveau. De STL voor 1:1000 meet afgerond 23,5 × 42,4 × 15,3 mm. De binaire STL heeft 1.206 driehoeken, één gesloten volume en precies twee driehoeken per rand. De overhangcontrole rapporteert geen steunpunten buiten de voet.

- Opnieuw genereren met `node scripts/generate-sint-maartenskapel-utrecht.mjs`.
- [Kaartcontrole](http://localhost:3000/kaart/52.08950/5.12655/200/1x1/0).

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
