# DeLaMar (Amsterdam)

Landmarkmodel voor Kanzo-taak `nederprint-landmarks#3547`. Het theater aan de Marnixstraat opende in 2010 en is ontworpen door Jo Coenen en Arno Meijs. De afgeronde noordzijde hoort bij de Wim Sonneveldzaal. De Mary Dresselhuyszaal ligt in het zuidelijke deel. De glazen foyer verbindt de historische straatgevels, waaronder die van de voormalige Spieghelschool en Maison Stroucken.

## Ligging en afbakening

- RD-anker `[120495, 486397]` in EPSG:28992. De lokale x-as draait 42,8° tegen de klok in vanaf RD-oost en wijst naar de Marnixstraat.
- De hoofdvolumes voor de adressen Marnixstraat 402 en 404 komen overeen met `NL.IMBAG.Pand.0363100012571556` en `NL.IMBAG.Pand.0363100012169858`. Het ingelijfde gevelpand Marnixstraat 396 heeft een eigen BAG-omtrek, `NL.IMBAG.Pand.0363100012169853`, die eveneens wordt vervangen. De drie panden beslaan samen 2.096,7 m².
- De andere tussenbouw aan de zijde van Theater Bellevue en het American Hotel vallen buiten de opgenomen panden. De geprojecteerde GLB-volumes van DeLaMar en beide bestaande landmarks hebben 0 m² overlap. De kortste afstand tot de Stadsschouwburg is 18,04 m en tot de Melkweg inclusief Rabozaal 19,55 m.
- Het modelpeil komt overeen met circa +1,74 m NAP, gemeten langs het trottoir van de Marnixstraat. De grondoffset op de kaart is 0 m. De bodem ligt 0,72 m onder het lokale modelpeil.

## Vorm en schattingen

De twee toneelvolumes, de zaalbouw, het afgeronde uiteinde, de foyer en de gemetselde fronten zijn afzonderlijk gevormd en versmolten tot één volume. De hooggelegen actieve dakzone van de twee toneelhuizen ligt circa +23,34 m NAP. De hoogste gemeten dakopbouw ligt op +28,606 m NAP.

De afmetingen van de kleine installaties, afzonderlijke dakovergangen en het gevelreliëf zijn geschat uit de AHN-punten en foto’s. De glazen pui is een massieve huid met ondiepe glas- en deurvelden. Kroonlijsten, torentjes in de gevel en erkers zijn vereenvoudigd voor steunloos printen. Dunne leidingen, leuningen, letters en gevelornamenten zijn op printschaal weggelaten.

## Controle

[Controlekaart op de lokale webshop](http://localhost:3000/kaart/52.36438/4.88096/200/1x1/0)

Vier schuine modelaanzichten zijn vergeleken met de PDOK 3D Basisvoorziening. Straatfoto’s tonen de foyer en gevels vanaf de Marnixstraat. De actuele PDOK-luchtfoto en de openbare theaterplattegronden zijn gebruikt om de ingebouwde achterzijde en de ligging van de zalen te vergelijken.

De geprojecteerde modelvoet bedekt afgerond 100,0% van de gezamenlijke BAG-omtrek. Voor 7.936 vergelijkbare AHN5-dakcellen is de gemiddelde absolute afwijking 0,50 m. De binaire STL op 1:1000 meet circa 43,65 × 77,52 × 27,59 mm. Het bestand bevat één gesloten volume van circa 39,94 cm³ en 4.248 driehoeken. De controle vond geen randen met afwijkend aantal aanliggende driehoeken, exact collineaire driehoeken of vlakken met een steunbehoevende overhang.

## Bronnen

- [Officiële zaal- en foyerplattegronden](https://delamar.nl/zakelijk/plattegrond/)
- [Arcam, bouwgeschiedenis en exterieur](https://arcam.nl/architectuur-gids/de-la-mar-theater/)
- [Amsterdam op de kaart, voormalige Spieghelschool 404](https://www.amsterdamopdekaart.nl/1850-1940/Marnixstraat/404)
- [Amsterdam op de kaart, Maison Stroucken 398–400](https://amsterdamopdekaart.nl/1850-1940/Marnixstraat/398-400)
- [Amsterdam op de kaart, opgenomen pand Marnixstraat 396](https://amsterdamopdekaart.nl/1850-1940/Marnixstraat/396)
- [Straatfoto Lindner](https://www.lindner-group.com/en/references/delamar-theater)
- [Straatfoto Leidsebuurt](https://www.leidsebuurt.amsterdam/en/theatres/delamar-theater)
- [3DBAG 402](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012571556), [3DBAG 404](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012169858), [3DBAG 396](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012169853)
- [Actueel Hoogtebestand Nederland](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 140 × 140 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
