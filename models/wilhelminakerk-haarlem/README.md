# Wilhelminakerk Haarlem

Kanzo nederprint-landmarks#2982. A. de Maaker ontwierp de gereformeerde kerk aan de Gedempte Oude Gracht. Het gebouw is in 1919–1921 gebouwd en op 31 augustus 1921 geopend. De gemeente gebruikt sinds 2025 de naam Stadshartkerk.

## Bronnen en maatvoering

- [Stadshartkerk Haarlem](https://www.stadshartkerkhaarlem.nl/), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php), [RCE-gevelbeeld](https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_ingangsportaal_en_toren_-_Haarlem_-_20406932_-_RCE.jpg) en [foto's uit 2026](https://rondje-om-de-kerk.blogspot.com/2026/07/wilhelminakerk-haarlem.html).
- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000037678), [AHN DTM en DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het BAG-pand 0392100000037678 bevat kerk, toren en lagere nevenruimten. De voetafdruk is 584,69 m². Oorsprong RD [103647, 488328]. De lokale lengte-as draait 96°. +Y wijst naar de Gedempte Oude Gracht. Het maaiveld rond het pand is circa +1,64 m NAP.

## Opbouw en print

Vier bouwvolumes volgen de gemeten kapvlakken. In het midden staat de lage vieringruiter tot +25,98 m NAP. De hoge hoektoren aan de straat heeft een uitkragende lijst met schuine onderzijde en een vierkante spits. De lus van AHN-retours rond de spitsvoet en de zichtbare leien vorm bepalen de aanzet rond +27,8 m NAP. De spits reikt tot +38,47 m NAP. De zeven geledingen van het grote straatvenster en de drie rondboogportalen zijn als ondiep reliëf uitgevoerd. De vorm van de spitsvoet en het dakkapelletje, de diepte van raam- en galmnissen en enkele lage achteraansluitingen zijn geschat. Haan en fijne wijzers zijn op printschaal weggelaten.

De GLB bevat één gesloten gebouwvolume met 1390 driehoeken. Het STL meet 27,74 × 28,63 × 37,37 mm op 1:1000, met vlakke voet. De generator controleert op neerwaartse vlakken steiler dan 45° boven de voet.

- **Herbouwen:** `node scripts/generate-wilhelminakerk-haarlem.mjs`

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38041/4.63298/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
