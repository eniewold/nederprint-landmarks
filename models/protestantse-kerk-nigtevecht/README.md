# Protestantse kerk Nigtevecht (Nigtevecht)

De Nederlands Hervormde kerk aan Dorpsstraat 45 is rijksmonument 30624. Het gebouw heeft een middeleeuwse oorsprong en werd herbouwd na de brand van 1673. De huidige kerk bestaat uit een eenbeukig schip, een smaller driezijdig koor, een voormalige sacristie aan de noordkant en een westtoren met een vierkante houten uurwerkopbouw uit de negentiende eeuw.

## Bestanden en plaatsing

- De GLB bevat node `building:kerk`. De JSON plaatst deze op RD [130552, 476149], met de lengteas 0,584° linksom vanaf RD-oost en BAG-pand `NL.IMBAG.Pand.0329100000005514`. De BAG-contour uit 3D BAG beslaat 245,61 m².
- Het AHN5-maaiveld rond de kerk ligt op mediaan +0,81 m NAP. De grondmeetpunten liggen rond het gebouw, de modelvoet reikt 0,72 m onder het lokale nulpunt en de ingestelde grondoffset is 0 m.
- De STL meet 28,8 × 12,1 × 25,7 mm op 1:1000. Genereer de bestanden opnieuw met `node scripts/generate-protestantse-kerk-nigtevecht.mjs` vanuit de landmarkrepo.

## Opbouw en schattingen

- Schip, driezijdig koor, sacristie en lage aanbouw naast de westtoren volgen afzonderlijke met 3D BAG ingemeten dakvlakken. De nok van het schip meet ongeveer +13,09 m NAP. De toren bestaat uit de gemetselde schacht, de stenen overgang, de houten uurwerkopbouw, de omloopvloer en de slanke spits.
- De omloopvloer is gemodelleerd op +19,44 m NAP en de spitspunt op +25,82 m NAP, nabij de hoogste AHN5-terugkaatsing op +25,889 m NAP. De verdeling tussen kroonlijst, uurwerkopbouw en spitsbasis volgt de foto's en is benaderd.
- De ondiepe galmgaten, wijzerplaten, pilasters, portalen en vensterprofilering zijn vereenvoudigd naar de foto's. De korfbogen van het schip zijn vlakker dan de bogen van het koor. Balustrade, metselwerkdetail, raamroeden en metalen topwerk zijn weggelaten op 1:1000.

## Controle

Vier schuine aanzichten van model en PDOK-reconstructie zijn naast gevelbeelden en de PDOK-luchtfoto gelegd. Het driezijdige koor, de noordelijke voormalige sacristie, het lage bijgebouw bij de toren en de hoge spits zijn zichtbaar. De PDOK-reconstructie toont de houten bovenbouw zonder de slanke spits. De generator gaf `NoError`, één verbonden volume, genus 0 en 1.530 driehoeken. De 45°-overhangcontrole gaf nul probleemvlakken. In het binaire STL-bestand heeft iedere rand exact twee vlakken en zijn er geen degeneraties.

[Controle op de kaart](http://localhost:3000/kaart/52.27281/5.02901/200/1x1/0)

## Bronnen

- [Rijksmonument 30624](https://monumentenregister.cultureelerfgoed.nl/monumenten/30624)
- [Geschiedenis van de Hervormde kerk in Nigtevecht](https://kerknigtevecht.nl/kerkgebouw/geschiedenis/geschiedenis-hervormde-kerk/)
- [Monumenten in Nederland — Nigtevecht](https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0061.php)
- [Schuine gevelbeelden en RCE-archiefopnamen](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Nigtevecht))
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0329100000005514) en [AHN](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
