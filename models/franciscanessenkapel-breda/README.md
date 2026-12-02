# Franciscanessenkapel (Breda)

De Franciscanessenkapel aan Nieuwstraat 27 is in 1904–1905 gebouwd naar ontwerp van J. Lijdsman. De neogotische kloosterkapel maakt tegenwoordig deel uit van Hotel Nassau Breda. De huidige lage restaurantuitbouw ligt aan het Franciscanessenplein.

## Bestanden en plaatsing

- De GLB bevat één gesloten gebouwvolume in meters, met Y omhoog.
- De catalogus-JSON plaatst de kapel op RD [112457, 399961]. De lokale +X-as volgt de nok naar de blinde zuidkop en −Y wijst naar het plein.
- De binaire STL meet 47,28 × 32,06 × 24,03 mm op schaal 1:1000.

De kapel, het restaurant en enkele verbindingsvleugels delen BAG-pand `0758100000105588`. Het landmark bevat die bouwdelen om ze bij vervanging van het PDOK-pand te behouden. De afzonderlijke BAG-panden van de hofhuizen en de overige hotelvleugels blijven op de kaart zichtbaar.

Genereer de bestanden met `node scripts/generate-franciscanessenkapel-breda.mjs`.

## Bouwvorm en maten

Het schip heeft een doorlopend zadeldak, een lager en smaller koor met driezijdige absis, een blinde zuidkop en een westelijke topgevel met portaal, beeldnis en klokkenstoel. Spitsboogvensters, steunberen en dakkapellen vormen de herkenbare gevelritmes. De aangebouwde volumes volgen de huidige BAG-contour en PDOK-luchtfoto. De hoofdvorm en de zijvleugels zijn afzonderlijke bouwdelen met doorlopende dakvlakken. Het platte restaurantdak ligt op NAP +7,57 m, de koornok rond NAP +21,6 m, de dwarskap rond NAP +23,16 m en de schipnok rond NAP +26,63 m.

De hoofdmaten komen uit BAG, LoD2.2 en AHN-dwarsprofielen op 0,5 m. De gevelverdeling, vensterdiepte, dakkapelprofielen, steunbeerafzaten en klokkenstoel zijn uit foto's en luchtfoto geschat. Beglazing, tracering, decoratieve kruisjes, fijne metselwerkbanden en het beeld in de nis zijn op deze schaal weggelaten. De klokkenstoel is vereenvoudigd tot een gesloten vorm met een blinde nis. Technische dakinstallaties van minder dan circa 0,9 m en de detaillering van de aansluitende zijvleugels zijn vereenvoudigd.

## Geometriecontrole

De generator controleert dat de kapel één verbonden, gesloten volume is. De STL heeft status `NoError` en 2210 driehoeken en genus 0. Boven de voet zijn bij meting op de generatorgeometrie geen ondervlakken steiler dan 45° gevonden.

De kapel is in vier schuine aanzichten vergeleken met de PDOK-gebouwtegel en het beschikbare fotomateriaal. Op de kaart sluiten de laagbouw en de kapel aan op het Franciscanessenplein. De uitsnede van 200 × 200 mm op schaal 1:1000 bevat het hele model. De preview- en 3MF-geometrie zijn bytegelijk met en zonder opvulling. De preview bevat geen steungeometrie.

## Bronnen

- [Rijksmonument 518933](https://monumentenregister.cultureelerfgoed.nl/monumenten/518933) en [rijksmonument 518932](https://monumentenregister.cultureelerfgoed.nl/monumenten/518932) voor bouwgeschiedenis en karakteristieke bouwdelen.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000105588), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor contouren en hoogtes.
- [RCE-noordgevel](https://commons.wikimedia.org/wiki/File:Overzicht_kapel,_noordgevel_-_Breda_-_20347443_-_RCE.jpg), [noordoostgevel](https://commons.wikimedia.org/wiki/File:Overzicht_kapel,_noordoostgevel_-_Breda_-_20347442_-_RCE.jpg) en [gevel achter tuinmuur](https://commons.wikimedia.org/wiki/File:Tuinmuur_met_zicht_op_kapel_-_Breda_-_20347441_-_RCE.jpg), foto's van Louk Roëll, Rijksdienst voor het Cultureel Erfgoed, CC BY-SA 4.0.
- [Franciscanessenplein en restaurant](https://commons.wikimedia.org/wiki/File:Franciscanessenplein_Breda_P1340011copy.jpg), actuele gevel en restaurantuitbouw, G.Lanting, CC BY 4.0.
