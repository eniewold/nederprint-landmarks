# Nieuwe Kerk (Wormer)

Kerkstraat 8, Wormer. De Hervormde zaalkerk werd tussen 1807 en 1809 gebouwd. Het model vervangt uitsluitend BAG-pand `0880100000009273` (rijksmonument 39524).

## Opbouw en plaatsing

- De kerkzaal, het oostelijke dakschild, de noordelijke dwarsvleugel en de lage aanbouw volgen de BAG-contouren, de gemeten dakvlakken en de luchtfoto. De hoofdschipnok ligt rond NAP +12,35 m.
- Een vierkante houten toren met galmnissen, wijzerplaten, afgeschuinde kroonlijst en slanke spits staat boven de westgevel. De spits eindigt op NAP +24,70 m. Het hoogste AHN5-retour rond NAP +25,72 m ligt bij de metalen bekroning. De windvaan en dunne stang zijn weggelaten voor 1:1000.
- De geometrie staat op RD `[117636.25, 501730.48]`. De lokale x-as volgt de schipnok, 7,14° noordwaarts vanaf RD-oost. Het AHN-maaiveld is NAP +0,74 m. De modelvoet ligt 0,30 m onder de nulhoogte.
- De ramen, de deur en de galmgaten zijn als blinde reliëfs opgenomen. De maten en dieptes van de vensters, de steunberen, de zonnewijzer, de houten torengeleding en de kleine gevelbekroning zijn geschat uit de zichtbare kenmerken. De oostelijke en noordelijke gevelopeningen zijn vereenvoudigd omdat het beschikbare beeld vooral de dakvormen toont.

## Bronnen en controle

- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0880100000009273), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0), [AHN5-puntenwolk](https://viewer.pointclouds.nl/) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de contouren, dakvlakken, terreinhoogte en torenbekroning.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/39524) voor het gebouw en de zonnewijzer. [Protestantse Gemeente Wormer](https://www.pknwormer.nl/) en haar [profielschets](https://www.pknwormer.nl/uploads/klant73/files/Profielschets%20PKN%20Wormer.pdf#page=2) voor de schuine westelijke en zuidelijke foto's. [Historisch Genootschap Wormer](https://genootschapwormer.nl/wp-content/uploads/2018/05/Torenklanken_2_2006.pdf#page=3) voor de bouwperiode en de historische miniatuur.
- De vier schuine modelaanzichten zijn naast dezelfde aanzichten van de PDOK-appreconstructie gelegd. De schuine foto's bevestigen de westgevel, toren en zuidgevel. De luchtfoto en AHN ondersteunen het oostelijke dakschild en de noordelijke aanbouwen.
- De generator controleert op één gesloten volume zonder gaten of steunbehoevende vlakken boven de vlakke voet. De STL meet circa 22,2 × 17,8 × 24,3 mm op 1:1000.

Opnieuw genereren met `node scripts/generate-nieuwe-kerk-wormer.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.50200/4.83695/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
