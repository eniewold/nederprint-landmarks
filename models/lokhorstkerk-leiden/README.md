# Lokhorstkerk (Leiden)

De doopsgezinde schuilkerk aan de Pieterskerkstraat 1 (1a) is in 1638 gebouwd en in 1648 uitgebreid. De neoklassieke straatgevel dateert uit 1823. J.W. Schaap verbouwde het complex in 1859–1860. De vroegere woningen aan de straat vormen de lage voorbouw van de kerk.

## Model en plaatsing

- Nulpunt in RD New (EPSG:28992) op 93453, 463721 m. De positieve lokale x-as wijst van de kerkzaal naar de Pieterskerkstraat en maakt 24,77° met RD-oost.
- Het model vervangt de kerkzaal (`NL.IMBAG.Pand.0546100000048153`), de lage straatbouw (`NL.IMBAG.Pand.0546100000040810`) en het aansluitende kleine volume aan de zuidkant (`NL.IMBAG.Pand.0546100000048190`). De drie BAG-contouren beslaan samen 519,37 m². Daarvan komt 519,36 m² overeen met de gemodelleerde voet. Het symmetrische verschil is 0,35 m².
- Het referentiemaaiveld ligt op 1,48 m NAP. De twee parallelle zadeldaken van de kerkzaal liggen rond 15,71 en 13,86 m NAP. De dwars geplaatste voorbouw heeft een nok rond 9,41 m NAP.
- De kappen volgen de gemeten dakvlakken. Het lichthof naast het verbindingsvolume blijft open. De twee dakkapellen aan de straatzijde, het timpaan met oculus, de ingang, ramen en de nokopbouw zijn bouwdelen of ondiepe uitsparingen.
- De maatvoering van het timpaan, de dakkapellen en raamdetails is uit de schuine foto's geschat. De plaats en hoogte van de nokopbouw volgen de concentratie hoogtepunten rond 17,30 m NAP. Roeden, lijsten op ware dikte en de decoratieve stoepdetails zijn vereenvoudigd voor schaal 1:1000.

## Controle

Vier zijden vergeleken met de PDOK-reconstructie van alle drie de panden, de luchtfoto en de schuine foto's uit de Leidse kerkenvisie. De twee zadeldaken achter de lage straatbouw, de drie aansluitende BAG-panden en het lichthof zijn gecontroleerd.

Het binaire STL-bestand meet 29,67 × 24,90 × 16,61 mm op 1:1000. Het bevat één gesloten schaal met 1.162 driehoeken. Iedere rand hoort bij twee vlakken, er zijn geen degeneraties en er zijn geen steunvlakken nodig bij een overhanglimiet van 45°. De doorlopende ruimte van het lichthof geeft de gesloten schaal genus 1.

Genereren met `node scripts/generate-lokhorstkerk-leiden.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.15823/4.48777/200/1x1/0)

## Bronnen

- [Rijksmonument 25465](https://www.monumenten.nl/monument/25465)
- [Leids religieus erfgoed, pagina 120–122](https://sleutelstad.nl/wp-content/uploads/2021/10/21.0465-Bijlage-Collegevoorstel-de-conceptnota-Leids-religieus-erfgoed_-kaders-voor-de-toekomst-d.d.-5-okt.-2021-vaststellen-voor-inspraak.pdf#page=120)
- 3D BAG [kerkzaal](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000048153), [straatbouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040810) en [aansluitende zijbouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000048190)
- [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
