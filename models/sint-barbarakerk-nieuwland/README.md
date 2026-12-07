# Sint Barbarakerk (Nieuwland)

De hervormde kerk aan Dorpsplein 2 bestaat uit een veertiende-eeuwse westtoren, een vijftiende-eeuws koor en een zestiende-eeuws schip. De toren is gedeeltelijk ingebouwd en draagt een zeshoekige ingesnoerde naaldspits. De kerk en toren staan in het rijksmonumentenregister onder 30531 en 30532. Het bij BAG geregistreerde bouwjaar 1833 wijkt af van de bouwdatering in de monumentbronnen.

## Model

- Het RD-ankerpunt is `[129292, 434855]` en de lokale x-as wijst onder 9,15° van de westtoren naar het koor. Het model vervangt het gezamenlijke BAG-pand `NL.IMBAG.Pand.0707100000374065`. De grondcontour overlapt 99,8% van de BAG-contour.
- Het schip, het driezijdig gesloten koor met steunberen en de lage consistorie zijn afzonderlijk opgebouwd aan de hand van de BAG-contour en de dakvlakken van 3DBAG. De nok van het schip ligt op circa +14,32 m NAP. Het maaiveld rond het pand is op basis van het AHN-terreinraster +1,371 m NAP.
- De spitsvorm is afgeleid uit de schuine foto’s en het AHN-oppervlakteraster. De hoogste rastertreffer is +25,992 m NAP en de gemodelleerde punt ligt op +26,52 m NAP. De PDOK-reconstructie bevat alleen de aanzet van de spits.
- De precieze knik van de zeshoekige spits, de vorm van de steunbeerkappen en de diepte van de vensters en galmgaten zijn geschat. Het metalen kruis en fijn raamwerk zijn weggelaten voor schaal 1:1000.

## Controle

- De binaire STL is teruggelezen en bevat één gesloten volume met een vlakke voet op Z = 0, 1.610 driehoeken en geen ontaarde vlakken. Elke rand wordt door precies twee driehoeken gedeeld. Er zijn boven de voet geen ondervlakken gevonden die steiler dan 45° naar beneden wijzen. Het model meet 28,1 × 13,4 × 25,8 mm op schaal 1:1000.
- De renders zijn uit vier richtingen naast de PDOK-reconstructie en schuine bronfoto’s gelegd. [Controlekaart](http://localhost:3000/kaart/51.90160/5.01368/200/1x1/0)

## Bronnen

- Rijksmonumenten en bouwgeschiedenis. [Kerk](https://www.monumenten.nl/monument/30531), [toren](https://www.monumenten.nl/monument/30532), [Tussen Lek & Linge](https://www.bezoeklekenlinge.nl/nl/locaties/4206248808/hervormde-kerk-nieuwland), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0113.php)
- BAG-pandomtrek, 3DBAG-dakvlakken en AHN-raster op 0,5 m. [Pand in 3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0707100000374065), [AHN](https://www.ahn.nl/ahn-viewer)
- Schuine gevel- en overzichtsfoto’s. [Reeks op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwland), [noordoostgevel](https://commons.wikimedia.org/wiki/File:Overzicht_noordoostgevel_-_Nieuwland_-_20410652_-_RCE.jpg), [zuidoostgevel](https://commons.wikimedia.org/wiki/File:Overzicht_zuidoostgevel_-_Nieuwland_-_20410650_-_RCE.jpg), [westtoren](https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_toren_met_ingangsportaal_-_Nieuwland_-_20410655_-_RCE.jpg)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
