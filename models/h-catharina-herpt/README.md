# H. Catharina (Herpt)

De kerk van de H. Catharina van Alexandrië aan de Torenstraat 4 is ontworpen door C. de Kort en ingewijd op 9 november 1924. Het gebouw is sinds 1991 een gemeentelijk monument. De voormalige parochiekerk werd aan de eredienst onttrokken en in februari 2021 overgedragen aan Stichting Dorpshuis Herpt. In november 2026 waren de plannen voor een nieuwe bestemming nog in ontwikkeling.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (139044, 415870). De lokale X-as loopt van het noordoostelijke straatfront naar het zuidwestelijke koor, 143,13° met de klok mee vanaf RD-oost.
- De binaire STL meet 29,69 × 21,35 × 23,25 mm op schaal 1:1000.

De kerk met toren, portaal en sacristie valt binnen BAG-pand `0797100000000988`. De naastgelegen pastorie en het dorpshuis vallen buiten dit pand. Zes grondmonsters liggen langs en vóór de kerk. De voet ligt 0,50 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-h-catharina-herpt.mjs`.

## Bouwvorm en maten

De dorpskerk heeft een kort breed schip, dwarsarmen onder zadeldaken, een vijfzijdige apsis en een lagere sacristie. De transeptkoppen hebben elk vijf smalle vensters. De vierkante toren staat naast het straatportaal. Een uitlopende voet en een knik geven het tentdak zijn profiel. De galerij van galmgaten, de wijzerplaten en de grote gevelvensters zijn in het model als reliëf uitgevoerd.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN en de LoD2.2-kapvlakken geven de kerknok rond NAP +16,00 m, het lage maaiveld rond +2,65 m en de torenspits rond +25,40 m. De LoD2.2-vlakken van de tentkap wijzen buiten de juiste torenspits. De torenkap is daarom uit AHN en fotoverhoudingen gereconstrueerd. De knik, dakrand, maatvoering van galmgaten, wijzerplaten en blinde vensters zijn geschat uit foto's. De kleine puntkappen aan de transeptvoet volgen de dakvlakken, met vereenvoudigde aansluitingen. Het kruis, uurwijzers, glasroeden en fijn metselreliëf zijn weggelaten.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 1456 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

## Bronnen

- [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/de-h-catharinakerk-in-herpt) en [Monumenten en Heusdens Erfgoed, Weekblad Heusden](https://digikrant.emdejong.nl/bouwen--wonen/monumenten-en-heusdens-erfgoed--312--kerk-heilige-catharina-van-alexandri-torenstraat-herpt-6.115.708963.9d46799e7a) voor bouwgeschiedenis, architectuur en dronefoto's.
- [Parochie Wonderbare Moeder, februari 2021](https://www.wonderbaremoeder.nl/storage/content/2021/Flitsen%20februari%202021%5B40%5D.pdf#page=2) en [Gemeente Heusden, november 2026](https://www.heusden.nl/nieuws/wijkbezoek-herpt-klein-dorp-grote-betrokkenheid) voor eigendomsoverdracht en herbestemming.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0797100000000988), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Straatfront in 2024](https://commons.wikimedia.org/wiki/File:Herpt_GM_H_Catharinakerk_4_28022024.jpg), Wikimedia Commons.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.73132/5.15624/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1456 driehoeken zonder steungroepen. Vier aanzichten van de definitieve geometrie zijn vergeleken met de PDOK-apptegels, een straatfoto en drie droneopnamen.
