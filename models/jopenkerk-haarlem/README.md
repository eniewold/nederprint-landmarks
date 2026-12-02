# Jopenkerk (Haarlem)

De voormalige Vestekerk of Jacobskerk aan Gedempte Voldersgracht 2 werd omstreeks 1910 gebouwd voor de Vrijzinnig Hervormden. ABC Architectuurcentrum Haarlem vermeldt 1910 en de BAG registreert 1911. Sinds de verbouwing in 2010 is het gebouw in gebruik als brouwerij, café en restaurant.

## Plaats en opbouw

- RD-oorsprong `[103432, 488419]`, dicht bij het hart van de dakruiter. De lokale X-as volgt de nok richting de vrije historische topgevel aan de Vestestraat. De positieve lokale Y-as wijst naar het plein.
- Referentiemaaiveld circa +0,77 m NAP uit AHN-DTM rondom het gebouw. De catalogus bemonstert dat maaiveld met `groundOffsetMetres: 0`.
- Het model vervangt kerkgebouw `NL.IMBAG.Pand.0392100000063573` met de lage brouwerijaanbouwen aan het plein. De aansluitende voormalige pastorie heeft een eigen BAG-identificatie `0392100000036617` en behoudt haar gemeentelijke geometrie. De voetafdruk van het model dekt 354,59 m² van 355,05 m² van de BAG-contour van de kerk (99,87%).
- De doorlopende leien kerkzaal heeft een zadeldak, twee gemetselde topgevelranden en aan de zuidzijde een kleine dwarskap met gemetselde tuit. Aan beide lange zijden staan de rondboogvensters, twee ronde vensters en de lisenen. In de voorste topgevel zijn het roosvenster, de gebogen opschriftband, drie hoge smalle sleuven en het oorspronkelijke rondboogportaal opgenomen.
- Nok +15,92 m NAP en langsgoten circa +9,2 m NAP uit de combinatie van AHN-DSM en dakvlakken van 3D BAG. De polygonaal uitgewerkte dwarskap haalt ongeveer +12,55 m NAP. De lage brouwerijaanbouwen bereiken ongeveer +3,30 en +4,14 m NAP.

## Schattingen en printschaal

De AHN-puntwaarden reiken bij de dakruiter tot +20,64 m NAP. De volledige spits is geschat op +22,26 m NAP uit de verhoudingen tot de gemeten daknok en goot in de zijfoto van Takeaway. De breedtes van de vierkante romp en galmgaten, de knik van de spits, het portaal, de nissen, de opschriftband en het overige gevelreliëf zijn vereenvoudigd naar foto's. Het opschrift, de lamellen en het raamrooster zijn te fijn voor deze schaal. Bovenkanten van de blinde nissen lopen naar binnen af en de uitkragende daklijst heeft een schuine onderkant.

De GLB bevat één gesloten gebouwvolume. De STL meet 24,90 × 16,45 × 21,49 mm op 1:1000, met 2.440 driehoeken en zonder neerwaartse vlakken die de generator als steunbehoevend markeert. De vier modelaanzichten zijn naast de overeenkomstige PDOK-tegels en gevelbeelden gelegd.

Genereer met `node scripts/generate-jopenkerk-haarlem.mjs`.

## Bronnen

- BAG-contouren en dakvlakken via [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG kerkgebouw](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000063573).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [ABC Architectuurcentrum Haarlem](https://www.architectuurhaarlem.nl/activiteit/dag-van-de-architectuur-zelf-verzonnen-zelf-bedacht) en [Jopenkerk](https://www.jopenkerk.nl/) voor bouwgeschiedenis, restauratie en huidig gebruik.
- [Takeaway, pleingevel, 2015](https://commons.wikimedia.org/wiki/File:2015_0512_Jopenkerk.jpg) (CC BY-SA 4.0), [Dan Kamminga, Vestestraat, 2006](https://commons.wikimedia.org/wiki/File:Raakskerk_flickr.jpg) (CC BY 2.0), [Isoglas, verbouwde pleingevel](https://isoglas.nl/portfolio/jopenkerk/) en [Tasty Tales, kopgevel en dakruiter](https://www.tastytales.tv/breweries/jopen-bier/).

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38121/4.62982/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
