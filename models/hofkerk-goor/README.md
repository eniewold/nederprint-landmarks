# Hofkerk in Goor

Kerkstraat 23, Goor. Het model omvat de historische kerk en de westtoren. De toren met ingesnoerde achtkante leien spits en vier wijzerplaten, het langgerekte schip met oostelijk schild, de driezijdig gesloten noordarm, het oostportaal met twee pinakels en de lage nevenruimten zijn als afzonderlijke bouwdelen opgebouwd en vervolgens verenigd.

## Bronnen

- BAG-pand [1735100000038497 in PDOK](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/1735100000038497) voor voetafdruk en plaatsing. De westhoek aan de kant van De Klokkenkamp sluit aan op de aangrenzende panden 1735100000040744 en 1735100000057536, die als zelfstandige objecten in de kaart staan.
- [3DBAG LoD2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000038497) voor dakvlakken, aansluitingen en torenvoet. [AHN4 DSM en DTM](https://www.ahn.nl/) voor het dakprofiel en maaiveld. Controle met [PDOK 3D Basisvoorziening](https://www.pdok.nl/introductie/-/article/3d-basisvoorziening) en de [PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok).
- Monumentbeschrijvingen voor [kerk 16532](https://monumentenregister.cultureelerfgoed.nl/monumenten/16532) en [toren 16533](https://monumentenregister.cultureelerfgoed.nl/monumenten/16533) en de [bouwgeschiedenis van Hofkerk Goor](https://www.hofkerkgoor.nl/formulier-instemmng-gebruik-persoonsgegevens/geschiedenis).
- Schuine beelden uit [Open Monumentendag](https://www.openmonumentendag.nl/wp-content/uploads/2019/01/Goor-Hofkerk-2-30x45-kopie.jpg), [het kerkelijk beleidsplan](https://www.hofkerkgoor.nl/wp-content/uploads/2023/07/20230508-Beleidsplan-Hofkerk-Goor-2023-2026-def.pdf#page=1) en de [fotoreeks van Archimon](https://www.archimon.nl/overijssel/goorherv.html).

## Maat en print

- De lokale x-as volgt het schip onder −15,43° in RD. Referentie voor de bouwhoogten is NAP +13,18 m. De terugvalhoogte voor de export is 56,01 m ellipsoïdisch, het laagste van 26 bemonsterde punten op de PDOK-terreintegels.
- Het schip bereikt NAP +31,05 m, de oostelijke nok NAP +29,29 m en de noordarm circa NAP +29,2 m. Het begin van de spits ligt rond NAP +39,2 m. De hoogste twee bruikbare AHN-pixels meten tot NAP +55,12 m. De modeltop is uit de dakhelling en foto’s geschat op NAP +56,75 m.
- De schouder en acht hoeken van de spits, klokschijven, dakkapellen, blindnissen, twee steunberen, pinakels en diepte van de muuropeningen zijn vereenvoudigd of geschat aan de hand van foto’s. Smalle onderdelen zoals het torenkruis, de windvaan en het hekwerk vallen onder de printmaat.
- De STL is één gesloten onderdeel met 2.222 driehoeken. Het voetvlak ligt op Z = 0. Het formaat is circa 38,3 × 22,1 × 44,6 mm op 1:1000. De generator controleert op neerwaartse vlakken die steun vereisen.
- De buitenvorm is uit vier richtingen naast de PDOK-reconstructie en schuine bronfoto’s gelegd. Van de 2.005 geldige AHN-dakpunten binnen de BAG-contour ligt 92,7% binnen 1 m van de modelhoogte. De gemiddelde absolute hoogteafwijking is 0,48 m.

[Controlekaart](http://localhost:3000/kaart/52.23227/6.58053/200/1x1/0)

Opnieuw genereren met `node scripts/generate-hofkerk-goor.mjs`.

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 200 × 200 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
