# Eben Haëzer, Den Burg

Zaalkerk aan Julianastraat 11, gebouwd in 1910. De Baptisten Gemeente Texel gebruikt het gebouw sinds 1985 en houdt er nog steeds diensten. Het kerkpaspoort beschrijft de huidige functie en toont de topgevel met zijn drie grote spitsbogen. De kerkzaal, achterbouw, platte zijvleugel en beglaasde entree vormen samen BAG-pand `0448100000004381`. De zonnepanelen ten noordoosten liggen op het afzonderlijke pand `0448100000004383`.

## Bronnen en maten

- [Kerkpaspoort van de gemeente Texel](https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=4) en [Kerkplein Texel](https://www.kerkpleintexel.nl/baptisten-gemeente/den-burg) voor historie, huidig gebruik en schuine opnamen van entree en bakstenen topgevel.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) voor de buitenomtrek van 333,87 m² en de scheiding met het buurpand. [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de afgeschuinde entree, de aansluitingen van de lagere delen en de posities van de daklichten.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) op 0,5 m resolutie voor maaiveld en hoogteprofielen. De gebruikte grondreferentie ligt op +2,33 m NAP. De nok van het zadeldak ligt rond +9,87 m NAP, de platte zijvleugel rond +5,2–5,4 m NAP en de achterbouw rond +4,9–5,2 m NAP. De twee kapvlakken zijn ook gecontroleerd tegen [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000004381).

Het model is opgebouwd uit afzonderlijke wandvolumes met doorlopende dakvlakken. De gevel heeft een middenrisaliet met topgeveltje, een kleine rechthoekige bekroning, drie grote spitsboognissen en twee kleinere spitsboogvensters. De daklichten liggen op de platte zijvleugel. De maatvoering van het topgeveltje, de bekroning, de dagkanten van de ramen en entree, de daklichten en de deels verscholen aansluitingen is geschat uit de foto's, luchtfoto en hoogteprofielen. Dunne roeden en het siermetselwerk zijn vereenvoudigd voor schaal 1:1000.

## Uitvoer en controle

Genereer de bestanden met `node scripts/generate-eben-haezer-den-burg.mjs`. Het GLB heeft één node `building:kerk` van 652 driehoeken. Het model meet 21,31 × 19,89 m en reikt van −0,50 tot +7,85 m ten opzichte van het maaiveld. Het losse STL op 1:1000 meet 21,31 × 19,89 × 8,35 mm met zijn onderzijde op 0 mm. Het volume is gesloten, bestaat uit één component en heeft geen neerwaartse vlakken steiler dan 45° ten opzichte van verticaal. In de schuine vergelijking wordt de voorgevel gecontroleerd met foto's van Kerkplein Texel en de gemeente, en de achterbouw, daklichten en aansluitingen met luchtfoto's.

[Controlekaart](http://localhost:3000/kaart/53.05402/4.80181/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/53.05402/4.80181/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
