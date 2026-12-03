# Kerk Zuiderwoude (Zuiderwoude)

Zuiderwouder Dorpsstraat 1. De Hervormde bakstenen zaalkerk werd in 1877 gebouwd en heeft een houten geveltoren. Het model vervangt uitsluitend BAG-pand `0852100000008923` (rijksmonument 11090).

## Opbouw en plaatsing

- De kerkzaal heeft een lang zadeldak met een westelijk dakschild. De nok ligt rond NAP +14,55 m. De oostgevel draagt de klok en heeft een verdiept deurportaal, spitsboognissen en vooruitstekende steunberen.
- De houten geveltoren heeft gekoppelde galmgaten, een afgeschuinde kroonlijst en een ingesnoerde spits. De spits eindigt op NAP +25,24 m. De AHN5-retouren tot NAP +27,49 m vallen bij de metalen bekroning. De windwijzer, dunne stang, galmlamellen en raamtracering zijn weggelaten voor de schaal.
- De geometrie staat op RD `[130916.68, 493924.54]`. De lokale x-as volgt de schipnok, 3,26° noordwaarts vanaf RD-oost. Het AHN-referentiemaaiveld ligt op NAP +0,30 m. De vlakke modelvoet ligt 0,34 m onder die referentie.
- De vensters, deuropening en galmgaten zijn als blinde reliëfs verwerkt. Dieptes van de vensters, maten van het portaal en de klok, de precieze overgang van kroonlijst naar spits en de kleine geveldetails zijn geschat uit de foto's en de puntenwolk.

## Bronnen en controle

- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000008923), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [AHN5-puntenwolk](https://viewer.pointclouds.nl/) voor de voetafdruk, dakvlakken, terreinhoogte en hoge torendelen.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/11090), [Kennisbank RCE](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/11090) en [gevelbeelden op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Zuiderwoude)).
- Vier schuine modelaanzichten zijn vergeleken met de PDOK-appreconstructie. De zuidoostelijke en westelijke gevelbeelden bevestigen de toren, het gevelreliëf en het westelijke dakschild. Voor het noordoosten zijn de frontfoto, de zichtbare noordelijke gevel op een westelijk aanzicht en de luchtfoto gecombineerd.
- De generator controleert op één gesloten volume zonder gaten of steunbehoevende vlakken boven de vlakke voet. De STL meet circa 21,8 × 11,1 × 25,3 mm op 1:1000.

Opnieuw genereren met `node scripts/generate-kerk-zuiderwoude.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.43258/5.03308/200/1x1/0)

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
