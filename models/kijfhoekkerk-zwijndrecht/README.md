# Kijfhoekkerk (Zwijndrecht)

Het polderkerkje aan Kijfhoek 30 staat op de stroomrug van de Devel, tussen Heerjansdam en Zwijndrecht. De eenbeukige kerk stamt uit de veertiende eeuw. Rijksmonument 41918 is in de jaren negentig gerestaureerd en wordt nog voor kerkdiensten en andere bijeenkomsten gebruikt. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/41918), [geschiedenis van de kerk](https://www.kijfhoekkerk.nl/geschiedenis/), [Stichting Behoud Kijfhoekkerk](https://www.kijfhoekkerk.nl/sbk/)

## Plaatsing en maatvoering

- RD-oorsprong `[100134, 426641]`. De lokale x-as volgt het schip vanuit de westgevel richting het driezijdige koor, 8,72° met de klok mee ten opzichte van RD-oost. Schip, koor en dakruiter staan op BAG-pand `0642100000003158`. De modelvoet beslaat 154,93 m². Daarvan valt 154,23 m² samen met de BAG-voet van 155,06 m². [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0642100000003158)
- De gemodelleerde kap volgt de gemeten dakvlakken. De nok van het schip komt uit rond 10,10 m NAP. De grond rond het gebouw ligt rond 0,06 m NAP. De hoogste AHN-cel ligt op 17,473 m NAP. Het spitsprofiel is aangevuld tot 18,03 m NAP op basis van de gemeten punten en foto's. Het windvaantje is vanwege de schaal weggelaten. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [gevelbeelden en spitsdetails](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Kijfhoek)
- Hoogtes van de steunberen, de reeksen koorvensters, de kleine schipvensters, de zuidelijke zij-ingang en de galmopeningen zijn uit de foto's geschat. Het gesloten middenveld van het koor is gemodelleerd als een ondiepe spitsboognis. De roeden, lamellen en fijne dakranden zijn vereenvoudigd voor steunvrij printen. [Zuidoostzijde](https://commons.wikimedia.org/wiki/File:Zwijndrecht_kerk_kijfhoekkerk.jpg), [noordwestzijde](https://commons.wikimedia.org/wiki/File:Noord-west_zijde_-_Kijfhoek_-_20125164_-_RCE.jpg), [noordoostzijde](https://commons.wikimedia.org/wiki/File:Noord-oost_zijde_-_Kijfhoek_-_20125163_-_RCE.jpg)

## Controle

Vier schuine aanzichten van het model zijn vergeleken met de PDOK 3D Basisvoorziening en met gevelbeelden. Het noordoostelijke aanzicht toont de koorsluiting met de blinde middennis. Aan de zuidoostkant staan de steunberen en spitsboogvensters. Aan de zuidwestkant zijn de zij-ingang, westgevel en de dakruiter zichtbaar. Het noordwestelijke aanzicht maakt de kleine rondboogvensters en de aansluiting van de dakruiter op de westgevel zichtbaar. De PDOK-reconstructie bevat de hoofdvorm en koorsteunberen en bereikt 10,40 m boven haar eigen grondvlak. De dakruiter is uit AHN en foto's toegevoegd.

Het binaire STL-bestand op schaal 1:1000 meet 21,45 × 8,36 × 18,87 mm inclusief een 0,90 mm ingegraven voet. De 880 driehoeken vormen één gesloten volume. Elke rand hoort bij twee driehoeken. Het bestand heeft geen exact collineaire driehoeken of vlakken buiten de steunlimiet van 45°.

[Controlekaart](http://localhost:3000/kaart/51.82568/4.59134/200/1x1/0)

Opnieuw genereren met `node scripts/generate-kijfhoekkerk-zwijndrecht.mjs`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
