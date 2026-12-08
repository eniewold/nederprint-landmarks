# Kerkhofkapel (Noordwijk)

De neogotische kapel op de rooms-katholieke begraafplaats aan de Gooweg 37 werd in 1889 ingewijd. Ze heeft een kruisplattegrond, een voorportaal, een lage kooruitbouw en een houten dakruiter boven de viering. De dakruiter is bij een recente restauratie gedemonteerd, hersteld en teruggeplaatst.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 91268, 472659 m. De lokale x-as maakt een hoek van 138,50° met RD-oost en wijst van de ingang naar de kooruitbouw.
- Het model vervangt uitsluitend `NL.IMBAG.Pand.0575100000055825`. De BAG-contour beslaat 105,76 m². Daarvan komt 105,42 m² overeen met de modelvoet. Het symmetrische verschil is 2,93 m².
- Het referentiemaaiveld ligt op 2,40 m NAP. De nok van de grote kappen ligt rond 10,31 m NAP, circa 7,9 m boven het lokale AHN-maaiveld. Daardoor voldoet de kapel aan de profielgrenzen voor zowel oppervlak als hoogte.
- De langskap en de dwarskap volgen afzonderlijke hellende vlakken. Portaal, kooruitbouw en achtkantige dakruiter zijn afzonderlijke bouwdelen en vormen samen één gesloten model.
- AHN meet 15,595 m NAP op de spits. De top zonder kruis ligt in het model op 15,63 m NAP. De spitsvorm en de houten lantaarn zijn geïnterpreteerd uit de rasterpunten en de restauratiefoto’s. De lantaarn heeft verdiepte openingen, zodat de smalle stijlen ook op 1:1000 als één volume printen. Ramen, ronde oculi en portaal zijn uit foto's vereenvoudigd.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s. De voorkapel met portaal, het kruisdak, de toren boven de viering en de lage kooruitbouw zijn gecontroleerd.

Het binaire STL-bestand meet 16,43 × 9,21 × 14,01 mm op 1:1000. Het bevat één gesloten schaal met 1.174 driehoeken. Iedere rand hoort bij twee vlakken. Een exacte toets van de als float32 opgeslagen hoekpunten vindt geen collineaire driehoeken. Er zijn geen steunvlakken nodig bij een overhanglimiet van 45°.

Genereren met `node scripts/generate-kerkhofkapel-noordwijk.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.23830/4.45415/200/1x1/0)

## Bronnen

- [Parochie Sint Maarten, Begraafplaats Sint Jeroen](https://parochiesintmaarten.nl/onze-kerken/noordwijk-sint-jeroen/begraafplaats-sint-jeroen/)
- [Kerkfotografie Nederland](https://kerkfotografie.nl/kerkhofkapel-noordwijk/)
- [Restauratie van de klokkentoren, Timmerfabrikant](https://www.timmerfabrikant.nl/houtbewerking/restauratie-en-renovatie/bijzondere-restauratie-klokkentoren-en-klokkenstoel-kerkhofkapel-noordwijk/7459/)
- [Wikimedia Commons, schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Kerkhofkapel_(Noordwijk))
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0575100000055825) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
