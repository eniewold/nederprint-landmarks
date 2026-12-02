# Heilige Antonius van Paduakerk (Heusden, Asten)

De neogotische kruiskerk op Vorstermansplein 14 is in 1921 gebouwd naar ontwerp van Hendrik Vorstermans en in 1924 geconsacreerd. Ze is een gemeentelijk monument en in gebruik bij de Franciscusparochie. Het kerkpand `0743100000002037` omvat de beide lage portaal­kapellen, de hoofdkerk en de achteraanbouwen. De nabijgelegen pastorie en het vrijstaande straatmeubilair liggen buiten dit kerkpand. [Erfgoed Brabant](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-antonius-van-paduakerk-5/) · [Franciscusparochie](https://www.rkfranciscus.nl/?ids=geschiedenis&p=info)

## Bronnen en maten

- Grondvlak, aanbouwen en hoofdassen volgen [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het pand beslaat 586,56 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0743100000002037).
- De dakvlakken volgen [AHN5 DSM/DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en de LoD2.2-dakvlakken. Maaiveldreferentie NAP +26,64 m, hoofdnok +40,62 m, tentdak op de viering +42,50 m, toppen van de dwarsschipgevels circa +39,05 m. De hoogste zekere AHN-rasterwaarde op de spits van de dakruiter is +54,10 m. De automatische 3D BAG-reconstructie stopt bij ongeveer +42,54 m.
- Foto’s bij [Open Monumentendag](https://www.openmonumentendag.nl/monument/rk-kerk-h-antonius-van-padua-3/) en op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Heilige_Antonius_van_Padua_kerk_(Heusden)) tonen de voorgevel met klok, de flankerende kapellen, het spitsboogvenster, de dakruiter en de westelijke aanbouwen.

## Model en print

De RD-oorsprong is `[181199,377238]`. +X loopt 8,63° rechtsom vanaf RD-oost langs de hoofdnok naar de voorgevel aan het plein. De voet steekt 0,40 m onder het referentievlak.

Het model bevat het langsschip, de afgeschuinde viering met tentdak en dakruiter, de topgevels van de dwarsbeuken, het oostelijke portaal met zijn twee kapellen de twee kleine daklichten als reliëf op de zuidhelling en de afzonderlijke vlakke daken van de achteraanbouwen. Vensters, galmgaten, de wijzerplaat en het gevelreliëf zijn met blinde nissen weergegeven. De vorm van de dakruiter, de kapelhoogtes en de precieze breedtes en dieptes van portaal, vensters, daklichten en nissen zijn geschat uit de foto’s en het AHN. Boomkronen beperken het zicht op de kleine dakovergangen en vensters aan de westzijde. Het dunne metalen kruis en het maaswerk in de vensters zijn weggelaten.

Het model is van vier kanten vergeleken met de PDOK-gebouwtegel, schuine foto’s en de luchtfoto. De STL meet 37,70 × 23,46 × 27,86 mm op 1:1000, met bodem op 0 mm. De geometrie bestaat uit één gesloten volume zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-heilige-antonius-van-paduakerk-heusden.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.38370/5.76354/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2060 driehoeken zonder steungroepen.
