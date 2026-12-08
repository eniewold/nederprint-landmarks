# Ontmoetingskerk (Nieuwveen)

Zaalkerk aan de Kerkstraat 45, gebouwd in 1832. De toren kreeg in 1929 een andere bekroning. Sinds de fusie van de hervormde en gereformeerde gemeenten in 2011 heet de kerk Ontmoetingskerk. Het Knipscheerorgel uit 1858 geniet bescherming als rijksmonument.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 111943, 467734 m. De lokale x-as maakt een hoek van −70,79° met RD-oost en wijst van de fronttoren naar de afgewolfde achterzijde.
- Het model vervangt uitsluitend `NL.IMBAG.Pand.0569100000004369`. De BAG-contour beslaat 216,57 m². Daarvan komt 216,39 m² overeen met de modelvoet. Het symmetrische verschil is 2,48 m², mede door de toegevoegde pilasters en de topgevel.
- Het referentiemaaiveld ligt op −0,19 m NAP. De nok van de langskap ligt rond 13,12 m NAP. De langskap, het achterschild, de gemetselde fronttoren, de uitkragende lijst en de steile spits zijn als afzonderlijke bouwdelen gemodelleerd.
- AHN meet 21,959 m NAP op de spits. De vorm van de spitsaanzet en de top zonder kruis en windvaan zijn afgeleid uit de rasterpunten en schuine foto's. De spits eindigt op 23,05 m NAP. De klok op het leien dak, de galmgaten, het portaal en de raamverdeling zijn vereenvoudigd voor schaal 1:1000. De achterdeur en sommige zijraamdetails zijn op basis van beperkt zicht geïnterpreteerd.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s. De ligging van de vierkante fronttoren, de spits, het achterschild en de grote ramen naast de ingang zijn gecontroleerd.

Het binaire STL-bestand meet 23,79 × 10,51 × 24,02 mm op 1:1000. Het bevat één gesloten schaal met 1.586 driehoeken. Iedere rand hoort bij twee vlakken. Een exacte toets van de als float32 opgeslagen hoekpunten vindt geen collineaire driehoeken. Er zijn geen steunvlakken nodig bij een overhanglimiet van 45°.

Genereren met `node scripts/generate-ontmoetingskerk-nieuwveen.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.19604/4.75745/200/1x1/0)

## Bronnen

- [Open Monumentendag](https://www.openmonumentendag.nl/monument/protestantse-ontmoetingskerk/)
- [Kerkenvisie Nieuwkoop, pagina 25](https://www.nieuwkoop.nl/_flysystem/media/kerkenvisie-gemeente-nieuwkoop-vastgesteld-raad-12-12-2019.pdf#page=25)
- [Lokale geschiedenis](https://www.nieuwveen.com/en/place/ontmoetingskerk)
- [Wikimedia Commons, schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Nieuwveen)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000004369) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
