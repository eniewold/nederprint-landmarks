# Sint-Willibrorduskerk (Geerdijk)

De Sint-Willibrorduskerk aan de Schoolstraat 80 is in 1867–1868 gebouwd naar ontwerp van H.J. Wennekers. Het is een driebeukige pseudobasiliek met een half ingebouwde westtoren, een steil tentdak en een smaller, rechtgesloten koor. De kerk is in september 2022 aan de eredienst onttrokken. Stichting Kerkbehoud Sint Willibrord houdt het gebouw in gebruik voor samenkomsten.

- Oorsprong RD (235464, 499592,70) op NAP +10,42 m. De X-as loopt van de westtoren naar het koor onder 4,64° vanaf RD-oost.
- Schipnok circa NAP +23,5 m, dak van de lage achteraanbouw NAP +13,8 m. De hoogste AHN-terugkaatsing op het tentdak ligt op NAP +35,10 m. De tentdakvlakken lopen in het model door tot NAP +37,78 m.
- De GLB vervangt BAG-pand `1700100000001505`, waaronder kerk, toren en lage achteraanbouw. Het afzonderlijke pand ten zuiden, `1700100000021938`, blijft zichtbaar op de kaart. De modelcontour volgt daar de BAG-grens.
- De GLB bevat één gesloten node `building:kerk` met 2594 driehoeken. De STL meet 30,05 × 14,92 × 28,14 mm op 1:1000. De controle op te steile ondervlakken slaagt. Maak de bestanden opnieuw met `node scripts/generate-sint-willibrorduskerk-geerdijk.mjs`.

BAG, 3DBAG en AHN bepalen de gebouwindeling, richting en dakvlakken. Van 1381 bruikbare AHN-punten binnen de BAG-contour komt 96,4 procent binnen 1 m van het model. De gemiddelde absolute hoogteafwijking is 0,20 m. De spits is uit de gemeten dakvlakken en buitenfoto’s afgeleid. Steunberen, lijstwerk, raamprofielen, galmgaten, uurwerken, toegangstreden en schoorsteen zijn deels geschat of vereenvoudigd. Vensters en galmgaten zijn blind uitgevoerd. Slanke deelzuiltjes, roeden, balustrades, wijzers en de bekroning boven het tentdak zijn voor de schaal weggelaten.

Vier schuine modelaanzichten zijn naast de oorspronkelijke PDOK-tegel en buitenbeelden gelegd. De app-bron volgt de hoofdkappen en de achteraanbouw. AHN en buitenfoto’s vullen de bovenbouw en de spits van de westtoren aan, die in de app-bron ontbreken. De zuidoostelijke overgang naar het afzonderlijke buurpand is controleerbaar op de loodrechte luchtfoto. Een foto uit precies die schuine richting ontbrak.

## Bronnen

- [Geschiedenis, Stichting Kerkbehoud Sint Willibrordus](https://www.kerkbehoudgeerdijk.nl/over-ons/), [geschiedenis van de geloofsgemeenschap, Sint Marcellinusparochie](https://sintmarcellinus.nl/vroomshoop-geerdijk/over-de-geloofsgemeenschap/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu03_01/sten009monu03_01_0101.php).
- [RCE-buitenfoto’s, Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Geerdijk)), [foto van de westgevel](https://commons.wikimedia.org/wiki/File:Geerdijk_kerk_voorgevel_met_toren.jpg) en [Kerkfotografie Nederland](https://kerkfotografie.nl/sint-willibrord-vroomshoop/).
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1700100000001505), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

## Kaart en export

De [lokale controlekaart](http://localhost:3000/kaart/52.47814/6.57161/200/1x1/0) centreert een uitsnede van 200 × 200 mm op de kerk. Controleer het steile tentdak van de half ingebouwde westtoren, het rechtgesloten koor en de lage achteraanbouw.
