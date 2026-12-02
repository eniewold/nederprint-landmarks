# Noorderkerk (Hoorn)

De Noorderkerk aan Kleine Noord 32 is rijksmonument 22452. De oorspronkelijk aan Maria gewijde kerk kreeg haar huidige gotische hoofdvorm tussen 1441 en 1519. Het koor en de dwarskap dateren uit het midden van de vijftiende eeuw. Aan het Kleine Noord staan drie scheef ten opzichte van de nokken geplaatste topgevels. Voor de middelste gevel hangt een tweezijdige wijzerplaat. Het gebouw is tegenwoordig een evenementenlocatie.

## Plaats en opbouw

- RD-oorsprong `[132423, 517367]`. De lokale X-as volgt de lengtenok naar het koor en de lokale Y-as wijst naar de noordflank. Het gekozen referentiemaaiveld ligt circa +1,22 m NAP.
- Het model vervangt `NL.IMBAG.Pand.0405100000538083`, inclusief de lage noordoostelijke sacristie en het koorportaal. Het vloeroppervlak dekt 1.091,05 m² van de BAG-contour van 1.093,14 m². De kosterij en aangrenzende volumes op de zuidflank hebben eigen BAG-identificaties `0405100000551327` en `0405100000551893`.
- De drie langskappen en de dwarskap zijn opgebouwd uit kruisende, doorlopende dakvlakken. De koornok loopt over in de schildvlakken van het vijfzijdige koor. De richting en hoogte van de daken komen uit 3D BAG en zijn getoetst aan AHN en de actuele PDOK-luchtfoto.
- Bij de houten dakruiter meet AHN circa +21,4 m NAP voor de bovenkant van het onderste bouwdeel en +29,57 m NAP nabij het uiteinde van de spits. De spits is vanaf het gemeten punt geëxtrapoleerd tot +29,93 m NAP.

## Schattingen en printschaal

De ingesnoerde achtzijdige spits, de vorm van de galmlantaarn, de spitsboogvensters, de portalen en de steunbeerprofielen zijn vereenvoudigd uit schuine foto’s. De beugel van de uithangende klok is een schuine voet en het klokhuis is plaatselijk verdikt. De wijzerplaten en galmopeningen zijn ondiepe nissen. Kleine pinakels, fijne raamverdeling en de metalen topbekroning vallen onder de schaalgrens.

De GLB bevat één gesloten gebouwvolume. Op 1:1000 meet de STL 56,08 × 30,78 × 28,71 mm. De generator controleert de 2.816 driehoeken op gesloten geometrie en steunbehoevende vlakken.

Genereer met `node scripts/generate-noorderkerk-hoorn.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000538083) voor contouren en dakvlakken.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de hoogtes en dakovergangen.
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/22452), [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0086.php) en [Open Monumentendag Hoorn](https://www.openmonumentendag.nl/monument/noorder-of-olv-kerk/) voor de bouwgeschiedenis en de uithangende klok.
- [Gevelbeelden van Rijksdienst voor het Cultureel Erfgoed, Hnapel en Erik Baas](https://commons.wikimedia.org/wiki/Category:Noorderkerk,_Hoorn) en [Stichting Noorderkerk Hoorn](https://noorderkerkhoorn.nl/) voor het actuele gebruik.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.64332/5.05364/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
