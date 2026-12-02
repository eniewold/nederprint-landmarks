# Nieuwe Kerk (IJmuiden)

De Nieuwe Kerk aan Kanaalstraat 250 werd in 1910–1911 gebouwd naar ontwerp van W.A. Forsyth en G. Meppelink. Het is een neogotische driebeukige kruiskerk met anglicaanse invloeden, een rechte koorsluiting en een houten dakruiter boven de viering. De kerk is rijksmonument 520708 en wordt gebruikt door de Hervormde Gemeente IJmuiden-West.

## Plaats en opbouw

- RD-oorsprong `[101729, 497481]`. Positieve lokale X volgt de dwarsnok naar de oostgevel. Positieve Y wijst naar de hoofdentree aan de Kanaalstraat. Het referentiemaaiveld ligt circa +8,02 m NAP.
- Het model vervangt `NL.IMBAG.Pand.0453100000018929`, inclusief de zuidwestelijke consistorie en de tussenbouw. De vloer dekt 760,38 m² van de BAG-contour van 761,42 m². De westelijke laagbouw De Rank heeft een eigen BAG-identificatie `0453100000019572`.
- De lange kap van het schip en het koor kruist de dwarskap, met lagere lessenaardaken op de flanken. De gemeten daken zijn getoetst aan de actuele orthofoto. Rond de viering is de daknok circa +23,2 m NAP. Het hoogste AHN-punt van de dakruiter ligt op +31,57 m NAP. Het uiteinde is geschat op +31,83 m NAP.

## Schattingen en printschaal

De achtzijdige dakruitervoet, de galmlantaarn, de spitsboogvelden, de vensterverdeling en de metselwerkprofielen van het portaal en de steunberen zijn vereenvoudigd uit schuine foto’s. De galmopeningen en verdiepte glasvelden zijn ondiepe nissen. Het fijne maaswerk en het metalen kruis boven de dakruiter vallen onder de schaalgrens. De vrijstaande houten toegangspoort bij de straat hoort bij de erfscheiding en valt buiten het bouwvolume van dit 1:1000-model.

De GLB bevat één gesloten gebouwvolume. Op 1:1000 meet de STL 29,53 × 42,42 × 23,81 mm. De generator controleert de 4.474 driehoeken op gesloten geometrie en steunbehoevende vlakken.

Genereer met `node scripts/generate-nieuwe-kerk-ijmuiden.mjs`.

## Bronnen

- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000018929) voor de contouren en dakvlakken.
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de hoogtes en dakovergangen.
- [Rijksdienst voor het Cultureel Erfgoed](https://kennis.cultureelerfgoed.nl/index.php/Monumenten/520708), [monumentbeschrijving](https://www.monumenten.nl/monument/520708) en [Hervormde Gemeente IJmuiden-West](https://denieuwekerk.nl/kerkgebouw-de-nieuwe-kerk/) voor de bouwgeschiedenis en buitengevels.
- [Anton van Daal, 2016, Reliwiki](https://reliwiki.nl/index.php/IJmuiden,_Kanaalstraat_250_-_Nieuwe_Kerk#Exterieur) en [Marcel Mulder, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Nieuwe-kerk-IJmuiden.JPG) voor de schuine foto’s.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.46248/4.60337/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
