# Sint Victorkerk (Noordwijkerhout)

Neogotische kerk aan de Sint Victorlaan 13. De huidige bouw begon in 1851. De kerk kwam in 1872 gereed en werd vanaf 1897 uitgebreid. De bakstenen toren naast de voorgevel dateert uit 1938.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 93670, 474053 m. De lokale x-as maakt een hoek van 140,82° met RD-oost en loopt van de westelijke voorgevel naar het koor.
- Het model vervangt uitsluitend `NL.IMBAG.Pand.0576100000004501`. De pastorie en het aangrenzende latere gebouw hebben eigen BAG-panden. De kerkcontour omvat 840,33 m², waarvan 838,39 m² samenvalt met de modelvoet. Het symmetrische verschil is 9,41 m².
- Het referentiemaaiveld ligt op 0,24 m NAP. De nok van het schip komt uit rond 14,66 m NAP. Het dwarsschip, het veelhoekige koor, de nevenkappen en de lagere aanbouwen zijn uit afzonderlijke dakvlakken en bouwdelen samengesteld.
- AHN meet 28,675 m NAP op de spits. De uitgevoerde top ligt op 29,42 m NAP zonder kruis. De ingesnoerde spitsaanzet en de bovenste decimeters zijn uit AHN en schuine foto’s geïnterpreteerd. Dakkapellen, steunberen, kozijnen, roosvenster en galmgaten zijn vereenvoudigd voor schaal 1:1000. Delen van het koor en de zijgevels zijn op foto's slechts gedeeltelijk zichtbaar.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie, de actuele luchtfoto en schuine bronfoto’s. De positie van de toren naast het schip, de lange dakvlakken met dakkapellen, de dwarskap en het veelhoekige koor zijn gecontroleerd.

Het binaire STL-bestand meet 52,35 × 27,20 × 29,96 mm op 1:1000. Het bevat één gesloten schaal met 2.664 driehoeken. Iedere rand hoort bij twee vlakken. Een exacte toets van de als float32 opgeslagen hoekpunten vindt geen collineaire driehoeken. Er zijn geen steunvlakken nodig bij een overhanglimiet van 45°.

Genereren met `node scripts/generate-sint-victorkerk-noordwijkerhout.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.25109/4.48910/200/1x1/0)

## Bronnen

- [Open Monumentendag 2022, pagina 14](https://www.openmonumentendag.nl/wp-content/uploads/2019/08/Boekje-2022.pdf#page=14)
- [Noordwijkerhout van Toen, route 2023](https://noordwijkerhoutvantoen.nl/site-verslagen/Monumentendag-2023.pdf#page=10)
- [Parochie Sint Maarten, Sint Victor](https://parochiesintmaarten.nl/onze-kerken/sint-victor/)
- [Wikimedia Commons, kerk en pastorie](https://commons.wikimedia.org/wiki/File:St._Victor_(Noordwijkerhout)_01.jpg)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0576100000004501) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
