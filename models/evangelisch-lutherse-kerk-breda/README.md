# Evangelisch Lutherse Kerk (Breda)

Een schuilkerk achter de gevels van de Veemarktstraat en de Grote Markt. Het rijksmonumentenregister dateert de kerkzaal op 1784 en de verbouwing met de hoge spitsboogvensters op 1837. De kerk is bereikbaar via de doorgang bij Veemarktstraat 11 K.

## Bestanden en plaatsing

- GLB in meters met één gesloten node, `building:kerk`.
- Catalogus-JSON in RD met de oorsprong op `[112725, 400139]`. De +X-as volgt de nok 11,18° linksom vanaf RD-oost en de +Y-as wijst naar de noordmuur.
- Binaire STL in millimeters op schaal 1:1000, met een vlakke onderzijde.

Het model vervangt uitsluitend BAG-pand `0758100000058186`. De omliggende bebouwing en de afzonderlijke toegang vanaf de straat blijven op de kaart zichtbaar. De app bemonstert het maaiveld langs de zuidgevel. Daar ligt de verharding volgens AHN rond NAP +5 m.

Genereer de bestanden opnieuw met `node scripts/generate-evangelisch-lutherse-kerk-breda.mjs`.

## Bouwvorm en maten

De kerkzaal meet ongeveer 21,17 × 9 m. Het schilddak bestaat uit vier doorlopende vlakken, met de nok op NAP +18,68 m. De BAG-contour volgt de lichte scheefstand van de muren. De dakvlakken uit 3D BAG zijn getoetst aan het AHN-raster. Aan de noordwestelijke dakvoet zit een schoorsteen, met een AHN-rasterpunt op NAP +16,70 m. De lage zuidelijke ingang heeft een dak met fronton op NAP +8,33 m.

De steunberen aan de noord- en zuidzijde volgen de BAG-contour. De zuidgevel heeft spitsboogvensters, waarvan het venster boven de ingang een hogere onderdorpel heeft. De vensters en de deur zijn blinde nissen met printbare dagkanten.

## Schattingen en vereenvoudigingen

De vensterbreedten, dorpel- en booghoogten, het deurprofiel, de schuine afdekkingen van de steunberen, de kroonlijst en de breedte van de schoorsteen zijn geschat uit de foto's, luchtfoto en contouren. De schoorsteen is 0,93 m breed gemaakt om op 1:1000 te kunnen printen. De klokkenstoel en andere details onder 0,9 m, zoals roeden, regenpijpen en metselwerk, zijn weggelaten. De crypte en het interieur vallen buiten het buitenmodel. De hellingbaan bestaat uit bestrating op maaiveld en blijft bij het omringende terrein.

## Geometriecontrole

De generator controleert dat de kerk één verbonden, gesloten volume is en meet de neerwaarts gerichte vlakken boven de vlakke voet tegen de limiet van 45°. De STL heeft status `NoError`, genus 0 en 648 driehoeken. Het model meet 21,17 × 12,39 × 13,65 mm op 1:1000.

De kerk is in vier schuine aanzichten vergeleken met de PDOK-gebouwtegel. De zichtbare zuidgevel is getoetst aan schuine fotomateriaal. De ingesloten noordzijde is gecontroleerd aan de hand van de contour, de luchtfoto en het beschikbare historische beeld. Op de kaart blijven de omliggende panden staan. De uitsnede van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De previewgeometrie is bytegelijk met en zonder opvulling en bevat geen steunonderdelen.

## Bronnen

- [Rijksmonument 10309](https://monumentenregister.cultureelerfgoed.nl/monumenten/10309) en [gemeentelijk archeologierapport](https://erfgoed.breda.nl/upload/downloads/veemarktstraat_11_lutherse_kerk_2013.pdf) voor historie en gevels.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000058186), [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de contour, dakvlakken en hoogtes.
- [Schuin aanzicht zuidgevel](https://commons.wikimedia.org/wiki/File:Exterieur_zijgevel_Veemarktstr._-_Breda_-_20040508_-_RCE.jpg) en [detail van drie vensters](https://commons.wikimedia.org/wiki/File:Zijgevel_-_Breda_-_20040497_-_RCE.jpg), G.Th. Delemarre en Gerard Dukker, collectie Rijksdienst voor het Cultureel Erfgoed, via Wikimedia Commons, CC BY-SA 4.0.
- [Huidige zuidgevel door de doorgang](https://commons.wikimedia.org/wiki/File:10309_Lutherse_schuilkerk_aan_de_veemarktstraat_te_Breda_2.jpg), Johan Bakker, via Wikimedia Commons, CC BY-SA 4.0.
