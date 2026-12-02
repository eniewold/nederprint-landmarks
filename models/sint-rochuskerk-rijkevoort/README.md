# Sint-Rochuskerk (Rijkevoort)

De neogotische kerk aan Meester van den Bergplein 8 is een gemeentelijk monument. Zij werd gebouwd in 1887–1888 naar ontwerp van J. Kayser. J. Franssen ontwierp de uitbreiding in 1927. De zijbeuken en doopkapel kwamen in 1955 tot stand naar ontwerp van J. Strik. Rond 1985 is de torenspits vereenvoudigd. De laatste dag van het kerkelijk gebruik was 24 januari 2016. BAG registreert bij het pand een bijeenkomst- en woonfunctie.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (189576, 407712). De lokale X-as loopt van de westtoren naar het koor, 3,55° met de klok mee vanaf RD-oost.
- De binaire STL meet 46,55 × 29,35 × 45,53 mm op schaal 1:1000.

De kerk met zijbeuken, doopkapel en sacristie vervangt BAG-pand `0756100000000523`. De pastorie aan Meester van den Bergplein 6 en dorpshuis De Poel liggen in afzonderlijke pandcontouren. Negen AHN-grondmonsters liggen langs en rondom de kerk, op ongeveer NAP +12,81 tot +13,51 m. Het model heeft een lokale referentie van NAP +13,00 m, een vlakke voet 0,55 m daaronder en een maaiveldcorrectie van −0,08 m.

Genereer de bestanden met `node scripts/generate-sint-rochuskerk-rijkevoort.mjs`.

## Bouwvorm en maten

De westtoren heeft drie vierkante geledingen met steunberen, een hoog spitsboogportaal, een octogonale lantaarn met galmgaten en een versmalde leien spits. Naast de langskap liggen op elke zijde twee dwarse kappen. Het koor heeft een veelhoekige afsluiting met schuin aflopende dakvlakken. Lagere zijruimtes sluiten aan op de hoofdvorm. De noordelijke doopkapel en de zuidoostelijke sacristie hebben hun eigen afgeschuinde kappen.

BAG en PDOK-luchtfoto bepalen de contour en kapgeleding. De vlakke BAG-footprint beslaat 808,07 m² volgens de WFS-geometrie. De daknok van het schip ligt rond NAP +30,90 m. AHN meet de spits bij de top rond +57,98 m. De LoD2.2-reconstructie bevat de hogere delen van de toren niet. De torengeledingen, lantaarn, profiel van de spits, dieptes van de vensters en details van de steunberen zijn deels uit referentiefoto's en AHN-hoofdprofielen geschat. Het beeld van Rochus blijft als nis herkenbaar. Het beeld zelf, fijner steenprofiel, tracering en de windvaan zijn op deze schaal weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 2656 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Beschermd erfgoed van Land van Cuijk](https://www.gemeentelandvancuijk.nl/beschermd-erfgoed-gemeente-land-van-cuijk), [BHIC](https://beta.bhic.nl/verhalen/de-h-rochuskerk-in-rijkevoort), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01.pdf#page=542) en [Erfgoed Brabant](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-rochuskerk/) voor identiteit, bouwgeschiedenis en sluiting.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0756100000000523), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0) voor de contour, oriëntatie en hoogten.
- [Torenfoto van Henk Buijks bij BHIC](https://www.bhic.nl/ontdekken/verhalen/rk-kerken-in-wanroij) en [zijgevel op Archimon](https://www.archimon.nl/noordbrabant/landvancuijk.html) voor torenopbouw en gevels.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.65714/5.88688/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2656 driehoeken zonder steungroepen.
