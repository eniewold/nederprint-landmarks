# Kapel van St. Barbara (Utrecht)

De neogotische rouwkapel op begraafplaats St. Barbara aan de Prinsesselaan is rijksmonument 514396. Alfred Tepe ontwierp de eenbeukige kapel met transept, vijfzijdig koor en dakruiter. De kapel dateert uit 1880. Het BAG-jaar 1875 valt samen met de aanleg van de begraafplaats.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [138248, 456192], met de lengteas 21,04° linksom vanaf RD-oost en BAG-pand `NL.IMBAG.Pand.0344100000059536`. De BAG-contour uit 3D BAG beslaat 299,90 m².
- Het AHN5-maaiveld rond de kapel ligt op mediaan +2,45 m NAP. De grondpunten liggen rond het gebouw, de modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 29,0 × 19,0 × 30,1 mm op 1:1000, inclusief de voet. Genereer de bestanden opnieuw met `node scripts/generate-kapel-van-st-barbara-utrecht.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- De profielen van schip en dwarskap zijn uitgetrokken langs hun assen. Het schip heeft een nok rond +19,14 m NAP. De koorsluiting, sacristie, trapuitbouw en portalen volgen hun eigen dakvlakken. De markante steunberen en grote vensteropeningen sluiten aan op de BAG-contour en de gevelbeelden.
- De achtkante dakruiter is gemodelleerd tot +31,86 m NAP. De hoogste rasterretouren reiken tot +31,526 m NAP in AHN5 en +30,236 m NAP in AHN4. De spitspunt, breedte en kroonlijst van de dakruiter en de aansluiting van de trapspits zijn benaderd uit de puntenwolken en foto's.
- De dieptes van de vensters, klimmende blindnissen, rondboogportalen en kleine dakkapellen zijn vereenvoudigd naar foto's. Raamtracering, metselwerkdetail, siersmeedwerk en het metalen kruis op de spits zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast gevelbeelden gelegd. De controle toont het kruisdak, de vijfzijdige koorsluiting, de lage sacristie, het uitgeschoven portaal en de volledige dakruiter. PDOK toont op de plek van de dakruiter een afgeknot fragment. De generator gaf `NoError`, één verbonden volume, genus 0 en 1.840 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.09372/5.14275/200/1x1/0)

## Bronnen

- [Rijksmonument 514396](https://www.monumenten.nl/monument/514396)
- [Historische Wandeling Oost over begraafplaats St. Barbara](https://historischewandelingoost.nl/sint-barbara-begraafplaats/)
- [Schuine gevelbeelden](https://commons.wikimedia.org/wiki/Category:Chapel_St_Barbara_(Utrecht)), [RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Begraafplaats_Sint_Barbara,_Utrecht) en [kapelfoto Uitvaart Utrecht](https://uitvaartutrecht.com/crematorium/st-barbara)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000059536) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
