# Flint (Amersfoort)

Flint is het theater- en zalencomplex aan de Coninckstraat. Het gebouw van Onno Greiner opende in 1977. Na de brand van 1990 kreeg het een nieuwe grote zaal, glazen foyers en een vergroot toneelhuis. Het theater heropende in 1994. Het ontwerp van Greiner is nog zichtbaar in de rijen vierkante bouwmodules met puntdaken rond de binnenstraten.

## Afbakening en meting

- Het enige te vervangen pand is `NL.IMBAG.Pand.0307100000376037`. De actuele BAG vermeldt bouwjaar 1977, status pand in gebruik en twee verblijfsobjecten met bijeenkomstfunctie aan Coninckstraat 58 en 60. De aansluitende parkeergarage Flintplein aan Walikerstraat 14 staat als afzonderlijk pand geregistreerd en behoudt haar normale kaartweergave.
- De BAG-projectie is 6.360,06 m² en het gekozen nulpunt is RD `155358, 463482`. De lokale x-as maakt −0,47° vanaf RD-oost en volgt de bouwmodules. De 43 grondpunten in AHN5 hebben een mediaan van 2,87 m NAP. Het ontwerp gebruikt 2,85 m NAP met een printvoet van 0,8125 m onder het lokale nulpunt.
- De pleinachtige uitsparing en gekartelde randen komen uit de BAG. De bouwmodules van 6,4 m zijn aan de hand van de luchtfoto en de dakmatrix uit AHN4 en AHN5 ingedeeld. De lage vleugels hebben puntdaken van circa 8,0 m NAP, langs de Stadszaal circa 12,9 m NAP. De zuidoostelijke modules lopen van circa 11,4 tot 13,1 m NAP.
- De AFAS Theaterzaal heeft een plat zaalblok rond 19,8 m NAP. Haar koepel loopt via gemeten dwarsprofielen naar een kruin op 24,31 m NAP. De hoge toneeltoren heeft een aaneengesloten dakvlak rond 26,47 m NAP en een vereenvoudigd raster van dakopstanden tot 27,29 m NAP. Losse hoogtepieken tot 29,09 m NAP in AHN5 en 29,12 m NAP in AHN4 zijn buiten de bouwkundige silhouetmeting gehouden.
- De generator maakt doorlopende bouwdelen met puntkappen, vlakke daken en een facettenkoepel. De hoogte van enkele lage puntdaken, tussendaken en de maten van de daklichten zijn per groep benaderd. Dunne glazen luifels zijn opgenomen in de entreemassa. Gevelroeden, belettering, losse leidingen en kleine technische dakobjecten zijn op schaal 1:1000 weggelaten.

## Controle

Vier schuine renderaanzichten zijn beoordeeld naast de echte PDOK 3D Basisvoorziening, schuine foto's van de architect en actuele beelden van Flint en de Coninckstraat. De uitgevoerde STL meet 76,85 × 115,03 × 25,25 mm op 1:1000. Deze bestaat uit één gesloten schil. De exacte binaire Float32-controle gaf 3.108 driehoeken, 4.662 randen die elk door twee driehoeken worden gedeeld, Eulergetal 2, nul collineaire driehoeken en nul vlakken met meer dan 45° overhang ten opzichte van de printverticaal boven de voet.

- [Kaartcontrole](http://localhost:3000/kaart/52.15975/5.39243/200/1x1/0)
- [Flint over gebouw, ontwerp en heropening](https://flint.nl/over-flint/)
- [Actuele plattegrond met AFAS Theaterzaal en Stadszaal](https://flint.nl/content/uploads/sites/2/2025/02/Plattegrond-Flint-totaal-2025.pdf)
- [GGH over de herbouw met foto's](https://www.ggharchitecten.nl/portfolio/theater-de-flint-amersfoort/)
- [Architectuurgids over de oorspronkelijke dakmodules](https://www.architectuur.org/bouwwerk/946/Theater_De_Flint.html)
- [Actueel BAG-pand Coninckstraat 58 en 60](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/c3f74381-05f7-5cf4-9bed-0f0c9b1c93ab)
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000376037) en [AHN](https://www.ahn.nl/ahn-viewer)
- [Flintpleingarage volgens de gemeente](https://amersfoort.parkeerservice.nl/parkeren-in-garages/parkeergarages/parkeergarage-flintplein/)

Herbouwen met `node scripts/generate-flint-amersfoort.mjs`.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 180 × 180 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
