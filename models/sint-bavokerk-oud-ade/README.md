# Sint-Bavokerk (Oud Ade)

Neoromaanse dorpskerk aan de Leidseweg, gebouwd in 1868 naar ontwerp van H.J. van den Brink en geconsacreerd in 1869. De kerk en bijbehorende pastorie vormen rijksmonument 386998. De hoge fronttoren staat tussen twee arkeltorens.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 98852, 467399 m. De lokale x-as maakt een hoek van 100,88° met RD-oost en loopt van de voorgevel naar het koor.
- Het model vervangt uitsluitend het kerkgebouw, `NL.IMBAG.Pand.1884100000018646`. De pastorie heeft een eigen BAG-pand. De kerkcontour omvat 528,95 m², waarvan 527,62 m² samenvalt met de modelvoet. Het symmetrische verschil is 4,20 m².
- Het referentiemaaiveld ligt op −0,96 m NAP. De nok van het schip komt uit rond 13,63 m NAP. De langskap, het zevenzijdige koor, zijtopgevels en beide sacristieën zijn opgebouwd uit afzonderlijke gemeten dakvlakken.
- Het historische bestek noemt een torenhoogte van 34 m. De huidige AHN-punten reiken tot 37,108 m NAP en bepalen samen met schuine foto's het huidige torensilhouet. De modelspits eindigt op 36,53 m NAP zonder kruis. De exacte spitsaanzet en hoogtes van de kleine arkeltorens zijn geschat uit de foto's.
- Rondboogvensters, roosvensters en klokopeningen zijn ondiepe uitsparingen. Metselwerkfriezen, maaswerk en andere fijne profielen zijn vereenvoudigd voor schaal 1:1000.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s. De twee arkeltorens, de oculi en gekoppelde ramen van de zijtopgevels, het gesloten koor en beide sacristieën zijn gecontroleerd.

Het binaire STL-bestand meet 37,91 × 18,72 × 38,27 mm op 1:1000. Het bevat één gesloten schaal met 3.622 driehoeken. Iedere rand hoort bij twee vlakken. Een exacte toets van de als float32 opgeslagen hoekpunten vindt geen collineaire driehoeken. Er zijn geen steunvlakken nodig bij een overhanglimiet van 45°.

Genereren met `node scripts/generate-sint-bavokerk-oud-ade.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.19185/4.56604/200/1x1/0)

## Bronnen

- [Rijksmonument 386998](https://monumentenregister.cultureelerfgoed.nl/monumenten/386998)
- [Open Monumentendag](https://www.openmonumentendag.nl/monument/sint-bavo-kerk/)
- [Stichting Oud Alkemade, jubileumboek Sint-Bavokerk](https://stichtingoudalkemade.nl/losse%20artikelen/ST%20Bavokerk%20OudAde.pdf#page=12)
- [Omgevingsvisie Kaag en Braassem, schuine foto](https://kaagenbraassem.debatrijk.nl/documents/24/5780/documents/71588/Bijlage%201%20Omgevingsvisie%202025.pdf#page=36)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1884100000018646) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
