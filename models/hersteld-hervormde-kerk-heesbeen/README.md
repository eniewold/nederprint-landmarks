# Hersteld Hervormde kerk (Heesbeen)

De dorpskerk aan de Grotestraat 29 in Heesbeen is rijksmonument 22118 en is in gebruik bij de Hersteld Hervormde Gemeente. Het bakstenen onderstuk van de westtoren dateert uit de veertiende eeuw. De eenbeukige, rechtgesloten kerk kreeg haar huidige hoofdvorm in de achttiende eeuw en heeft in het westen oudere tufsteenresten. De BAG vermeldt bouwjaar 1801. Dit model omvat het kerkpand `0797100000001295` met de toren en oostaanbouw. Het vrijstaande poortgebouwtje en de afzonderlijke consistorie vallen buiten dit pand. [Gemeentelijke monumentenlijst](https://www.heusden.nl/fileadmin/heusden_website/Documenten/Bouwen_Wonen/Cultuurhistoriekaart_Heusden_tekstrapportage_2013.pdf#page=57) · [Kerkelijke gemeente](https://www.hersteldhervormdekerk.nl/gemeenten)

## Bronnen en maten

- Grondvlak, aanbouwgrenzen en kerknok zijn afgeleid uit [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het pand beslaat 225,63 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000001295).
- Het schip en de platte oostaanbouw volgen [AHN5 DSM/DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en de 3D BAG-dakvlakken. Maaiveldreferentie NAP +3,43 m, nok van het schip +13,75 m, dak van de aanbouw circa +6,56 m. Aan de noordelijke gevelvoet ontbreken enkele rastercellen. De grondpunten liggen op de nabije paden en grasstroken met metingen.
- Het hoogste AHN-rasterpunt op de torenspits ligt op NAP +22,90 m. De geometrische punt van de leien kap is op +23,18 m geschat uit de omliggende rasterpunten en de fotoverhoudingen. Het model brengt de naar het schip leunende toren terug, met 0,53 m oostwaartse verschuiving aan de bovenzijde van de schacht. [Historisch Heusden](https://heusden.nieuws.nl/historisch-heusden/historisch-heusden-de-hersteld-hervormde-kerk-van-heesbeen)
- Vensters, de lage noorddeuren, ingemetselde westdeur, dakvoet en het noordelijke uurwerkhuisje zijn vergeleken met [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_hervormde_kerk,_Heesbeen) en [Breda en omgeving](https://breda-en-omgeving.nl/fotos-oudheusden-heesbeen-doeveren.htm).

## Model en print

De RD-oorsprong is `[136523,415701]`. +X loopt 16,43° linksom vanaf RD-oost langs de nok naar het koor en +Y wijst naar de Grotestraat. De voet steekt 0,35 m onder het referentievlak.

Het model is opgebouwd uit een lang zadeldak, een platte oostaanbouw, de scheve westtoren met kleine steunberen, de gerende dakvoet, de achtkantige spits en het noordelijke uurwerkhuisje. De rondbogen, galmgaten, westdeur en wijzerplaat zijn uitgevoerd als nissen. De maten van de steunberen, dakvoet, vensters, deuren en het uurwerkhuisje zijn geschat uit de foto’s. Taxussen ontnemen het zicht op de uiterste vensterposities aan de noordkant. Het fijne dakbeslag, de windvaan en het dunne metselwerkreliëf zijn weggelaten.

Het model is van vier kanten vergeleken met de PDOK-gebouwtegel en schuine foto’s. De STL meet 31,95 × 8,71 × 20,10 mm op 1:1000, met bodem op 0 mm. De geometrie bestaat uit één gesloten volume zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-hersteld-hervormde-kerk-heesbeen.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.72974/5.11975/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1588 driehoeken zonder steungroepen.
