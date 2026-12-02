# Sint-Servatiuskerk (Boerdonk)

De neogotische Sint-Servatiuskerk aan de Pastoor van Schijndelstraat 35 is ontworpen door M.H. Verhoeckx en was volgens de Franciscusparochie in 1871 gereed. BAG registreert bouwjaar 1863. Het gebouw is gemeentelijk monument G0153. Boerdonk is de dorpsnaam en Erp de BAG-woonplaats. In april 2026 vond hier nog een concert plaats. De dorpsraad onderzoekt de toekomst van de kerk.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog en node `building:kerk`.
- De catalogus plaatst het model op RD (171584, 396900). De lokale X-as loopt van het zuidelijke straatfront naar het koor, 98,27° tegen de klok in vanaf RD-oost.
- De binaire STL meet 27,67 × 14,63 × 26,84 mm op schaal 1:1000.

De kerk en de twee tegen het koor aangebouwde dienstruimten vallen binnen BAG-pand `0860100001200498`. Het naastgelegen gemeenschapshuis en het kerkhof hebben een eigen contour. Zes grondmonsters liggen langs en vóór de kerk. De voet ligt 0,50 m onder het lokale nulpunt.

Genereer de bestanden met `node scripts/generate-sint-servatiuskerk-erp-2.mjs`.

## Bouwvorm en maten

De zaalkerk heeft een zadeldak en een driezijdige koorsluiting. Aan de straat steekt een vierkante klokkentoren door het dak. De gevel heeft een spitsboogportaal en hoge spitsboogvensters. Steunberen verdelen de zijgevels. Twee lage aanbouwen liggen aan weerszijden van het koor.

BAG en PDOK-luchtfoto bepalen de voetafdruk. AHN en de LoD2.2-kapvlakken geven de kerknok rond NAP +29,81 m. Het AHN meet in de spitszone +40,09 m. De LoD2.2-reconstructie bevat alleen het onderste deel van de torenbekroning. Fotoverhoudingen bepalen het verloop van de spits, de galmgaten, de klokken, de steunbeerafzaten en de maatvoering van de blinde gevelnissen. De dakvormen van de achteraanbouwen zijn uit de hoogtevlakken en luchtfoto afgeleid. De diepte van de koornissen is geschat. De windwijzer, uurwijzers en het maaswerk vallen onder de printmaat.

## Geometriecontrole

De generator meldt `NoError`, één gesloten volume, genus 0 en 1290 driehoeken. Het model bevat boven de vlakke voet geen neerwaarts gerichte vlakken met een overhang steiler dan 45°.

Vier aanzichten zijn naast de apptegels van de PDOK 3D Basisvoorziening beoordeeld. Drie schuine grondfoto's bevestigen de spits, het portaal en de steunberen. Het noordwestaanzicht is met de PDOK-luchtfoto beoordeeld.

De [controlekaart](http://localhost:3000/kaart/51.56080/5.62636/200/1x1/0) toont de kerk op het juiste pand. De preview van 200 × 200 mm bevat het volledige model. De 3MF-export bevat één kerkvolume van 1290 driehoeken zonder steungroepen.

## Bronnen

- [Franciscusparochie Meierijstad](https://franciscusparochiemeierijstad.nl/algemeen/geschiedenis/st-servatius-boerdonk/) en [gemeentelijke monumentenlijst](https://meierijstad.bestuurlijkeinformatie.nl/Document/View/758dc4b0-5a91-4f0b-b004-c325b89238be#page=4) voor bouwgeschiedenis en identiteit.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001200498), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [Straatfront door John Scholte](https://commons.wikimedia.org/wiki/File:Sint_Servatiuskerk_-Boeronk_-_Pastoor_van_Schijndelstraat_35.jpg), [voorgevel door Busspotter](https://commons.wikimedia.org/wiki/File:Sint_Servatiuskerk_Boerdonk.jpg) en [Bezoek Meierijstad](https://www.bezoekmeierijstad.nl/dorpen-en-kernen/boerdonk) voor het exterieur.
- [Dorpsraad Boerdonk](https://meierijstad.bestuurlijkeinformatie.nl/Document/View/fd2301f0-02dc-4088-8d58-3e13be39c04d#page=3) en [concert in april 2026](https://www.kliknieuwsveghel.nl/nieuws/kunst-en-cultuur/250402/passie-in-woord-en-klank-in-de-boerdonkse-kerk) voor het recente gebruik.
