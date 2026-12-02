# Hervormde Kerk (Marken)

De Hervormde Kerk, ook Grote Kerk genoemd, staat aan Kerkbuurt 13 op Marken. De kerk werd in 1903–1904 gebouwd naar ontwerp van A.H.L. Kups en op 12 december 1904 in gebruik genomen. De driebeukige pseudobasiliek met driezijdig koor en bakstenen westtoren is rijksmonument 28205.

## Plaats en opbouw

- RD-oorsprong `[135896, 496956]`. De lokale X-as volgt de lengtenok naar het koor. Het referentiemaaiveld ligt circa +1,90 m NAP.
- Het model vervangt `NL.IMBAG.Pand.0852100000005093`, inclusief de ingebouwde westtoren en de twee zijportalen. De vloer dekt 265,14 m² van de BAG-contour van 265,24 m². De voormalige pastorie De Zonnewijzer is een zelfstandig gebouw.
- De pseudobasilicale kap bestaat uit twee doorlopende dakvlakken. Drie door AHN en 3D BAG gemeten schilden vormen de overgang naar de koorafsluiting. De twee portalen hebben afzonderlijke kapvlakken.
- De drievoudig gelede toren heeft een klokverdieping, een verbrede kapvoet en een ingesnoerde spits met vier kleine dakopbouwen. Nabij de top meet AHN +29,30 m NAP. De spits is vanaf het gemeten punt geëxtrapoleerd tot +29,63 m NAP.

## Schattingen en printschaal

De afmetingen van de vier kleine spitsopbouwen, de galmopeningen en kloknissen zijn afgeleid van foto’s. Ook de rondboogvensters, de schoorsteen, de lisenen, de portalen en de stoepmaten zijn bij benadering getekend. De kroonlijsten lopen schuin op. Glasverdeling, tandlijsten en de metalen weerhaan vallen onder de schaalgrens.

De GLB bevat één gesloten gebouwvolume. Op 1:1000 meet de STL 23,89 × 13,08 × 27,73 mm. De generator controleert de 4.832 driehoeken op gesloten geometrie en steunbehoevende vlakken.

Genereer met `node scripts/generate-hervormde-kerk-marken.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000005093) voor de contouren en dakvlakken.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de hoogtes en dakovergangen.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/28205), [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/28205) en [Kerkenvisie Waterland, p. 71](https://www.markernieuws.com/2024/images/18830_Kerkenvisie_Waterland.pdf#page=71) voor bouwgeschiedenis en hoofdvorm.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Grote_kerk_(Marken)) en [Mes Marken](https://www.mesmarken.nl/images-Marken/Nederlands_Hervormde_Kerk.htm) voor de foto’s van de toren, portalen en koorafsluiting.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.46002/5.10612/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
