# Ontmoetingskerk (Koudekerk aan den Rijn)

Voormalige gereformeerde kerk aan de Dorpsstraat 15. Jan Hengeveld ontwierp de neorenaissancistische zaalkerk, die in 1911–1912 is gebouwd. De laatste eredienst was op 2 juni 2024. Dit model toont het gebouw met de aangebouwde volumes zoals die in BAG en de luchtfoto voorkomen.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 100249, 460618 m. De lokale x-as maakt een hoek van 117,86° tegen de klok in vanaf RD-oost en wijst van de kerktoren naar de achteraanbouwen.
- Het model vervangt uitsluitend BAG-pand `NL.IMBAG.Pand.1672100000000262`. Het oppervlak van de BAG-contour is 676,76 m². De modelvoet heeft daarmee 675,80 m² gemeen en het symmetrische verschil is 4,42 m².
- Het referentiemaaiveld ligt op 0,06 m NAP. De nok van het schip komt uit op circa 13,64 m NAP, het dak van het lage achterste volume op 3,42 m NAP.
- De langskap, aanbouwen en twee ingangspartijen zijn uit afzonderlijke door dakvlakken begrensde volumes opgebouwd. De gemetselde fronttoren, lantaarn, daklijst en spits vormen samen met het schip één gesloten model. Rondboogvensters en het oculus zijn ondiepe uitsparingen.
- In AHN komt het hoogste rasterpunt op 23,443 m NAP. Het 3D Basisvoorziening-model houdt circa 20,50 m boven zijn lokale basis op. De precieze overgang naar de lantaarn en de bovenste dakvlakken zijn geïnterpreteerd uit het AHN-hoogtebeeld en de schuine foto's. De spits zonder kruis komt uit op 24,05 m NAP. Open bogen zijn verdiept uitgevoerd en fijne balusters, metselwerkbanden, tracering en kruis ontbreken.

## Controle

Vier aanzichten van het model vergeleken met de PDOK-reconstructie, de luchtfoto en schuine bronfoto’s. Daarbij zijn vooral de steile doorlopende langskap, de fronttoren met lantaarn, de zijportalen en de lage achteraanbouwen gecontroleerd.

Het binaire STL-bestand meet 42,09 × 26,06 × 24,77 mm op 1:1000. Het bevat één gesloten schaal met 3.272 driehoeken. Iedere rand hoort bij twee vlakken, er zijn geen degeneraties en er zijn geen steunvlakken nodig bij een overhanglimiet van 45°. De verticale uitsparingen lopen onder een afschuining toe.

Genereren met `node scripts/generate-ontmoetingskerk-koudekerk-aan-den-rijn.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.13105/4.58757/200/1x1/0)

## Bronnen

- [Rijksmonumentenregister 526844](https://monumentenregister.cultureelerfgoed.nl/monumenten/526844)
- [Open Monumentendag](https://www.openmonumentendag.nl/monument/ontmoetingskerk-voormalige-gereformeerde-kerk/)
- [Verbij Hoogmade](https://www.verbij.nl/projecten/kerken/gereformeerde-kerk-koudekerk-aan-den-rijn)
- [Gereformeerde Kerken in Nederland](https://gereformeerdekerken.info/2024/06/03/samen-zijn-wij-het-huis/)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000262)
- [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
