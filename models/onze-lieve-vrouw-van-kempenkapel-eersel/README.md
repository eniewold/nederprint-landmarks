# Onze Lieve Vrouw van Kempenkapel (Eersel)

De Mariakapel op Markt 1 is in 1464 gesticht. Vanaf de zeventiende eeuw diende het gebouw lange tijd als raadhuis. Na de restauratie in 1957 is het opnieuw als kapel ingericht. Het is rijksmonument 14570.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog.
- De catalogus-JSON plaatst de kapel op RD [149497, 374573]. De lokale +X-as volgt de nok van de westingang naar het koor, onder 3,22° ten opzichte van RD-oost.
- De binaire STL meet 14,57 × 8,35 × 14,48 mm op schaal 1:1000.

De kapel is vrijstaand en vervangt BAG-pand `0770100000005113`. Vijf grondmonsters liggen op de bestrating rond de kapel. De voet van het model ligt 0,20 m onder het lokale nulpunt. Het aangrenzende marktmeubilair en de dorpspomp vallen buiten het BAG-pand.

Genereer de bestanden met `node scripts/generate-onze-lieve-vrouw-van-kempenkapel-eersel.mjs`.

## Bouwvorm en maten

De eenbeukige kapel heeft een hoge westelijke topgevel met een spitsboogportaal en twee kleine paren rechthoekige vensters. De zijgevels en driezijdige koorsluiting hebben spitsboogvensters en steunberen. Het leien zadeldak heeft doorlopende dakvlakken, drie schilden bij de koorsluiting en een achtzijdige dakruiter.

De BAG-contour levert de plattegrond. Het 0,5 m AHN-raster en de LoD2.2-dakvlakken geven de nok rond NAP +42,56 m, de goot rond +36,93 m en de dakruiter op circa +45,58 m. Fotoverhoudingen zijn gebruikt voor de steunbeerafzaten, geveldetaillering, vensterdiepte, opbouw van de lantaarn en het spitsprofiel. De lantaarn is een gesloten volume met ondiepe nissen. Het model laat glas, fijn metselreliëf, het open klokkenwerk, ijzeren kruisen en de windvaan weg. De historische dakkapellen en schoorstenen uit de raadhuisperiode ontbreken op de actuele beelden.

## Geometriecontrole

De generator controleert de verbondenheid van het gesloten volume en de hoek van neerwaarts gerichte vlakken boven de vlakke voet. De STL heeft status `NoError`, genus 0 en 1040 driehoeken. De controle vond geen ondervlakken steiler dan 45° boven de voet.

Op de 3D-controlekaart is de vrijstaande kapel op de Markt bekeken, inclusief de dakruiter en steunberen. De vier schuine renders zijn naast de standaardtegel en de beeldbronnen gelegd. Een preview-uitsnede van 200 × 200 mm op 1:1000 bevat het hele model. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen

- [Rijksmonument 14570](https://monumentenregister.cultureelerfgoed.nl/monumenten/pdf/14570) en [Heemkundestudiekring De Acht Zaligheden](https://www.hskdeachtzaligheden.nl/hsk-monument/markt-1-5521-aj-eersel/) voor bouwgeschiedenis en bouwdelen.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0770100000005113), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Zuidgevel](https://commons.wikimedia.org/wiki/File:Eersel-Kapel_van_Onze_Lieve_Vrouw_van_de_Kempen_(1).jpg), [westgevel](https://commons.wikimedia.org/wiki/File:Eersel-Kapel_van_Onze_Lieve_Vrouw_van_de_Kempen_(2).jpg) en [noordgevel](https://commons.wikimedia.org/wiki/File:Eersel-Kapel_van_Onze_Lieve_Vrouw_van_de_Kempen_(3).jpg), Romaine, CC0 1.0.
- [Historisch zuidoostaanzicht](https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuidoosten_-_Eersel_-_20323590_-_RCE.jpg), Rijksdienst voor het Cultureel Erfgoed.
