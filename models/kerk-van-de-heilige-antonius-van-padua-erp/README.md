# Kerk van de Heilige Antonius van Padua (Keldonk, Erp)

De kerk aan de Morgenstraat 55 in Keldonk is in 1912 gebouwd naar ontwerp van Jos Margry. Het gebouw staat in de gemeentelijke monumentenlijst als G0127. De kerk en pastorie zijn als ensemble te koop aangeboden. Het model volgt het kerkpand `0860100001390929`, inclusief de ingebouwde toren, ronde zijkapel, doopkapel en sacristie. De pastorie aan de Morgenstraat 57 staat afzonderlijk in de BAG als `0860100001300929`.

## Bronnen en maten

- Grondvlak, aanbouwen en de richting van schip en zijgevels volgen [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het pand beslaat 561,97 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0860100001390929).
- De dakvlakken volgen [AHN5 DSM/DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en 3D BAG LoD2.2. Maaiveldreferentie NAP +11,20 m, hoofdnok +26,26 m, koornok +24,36 m, nokken van de dwarskapjes +18,59 m. De torenspits valt buiten de automatische 3D BAG-dakvlakken. Het hoogste AHN-rasterpunt op de spits is NAP +38,96 m. De punt is met de hoogtepunten direct rond de top geschat op +39,38 m.
- Foto’s van [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Antonius_van_Padua_(Keldonk)), [BHIC](https://beta.bhic.nl/verhalen/rk-kerken-in-erp) en [Spitsvastgoed](https://www.fundainbusiness.nl/religieus/erp/object-80045104-morgenstraat-55/) tonen de torenkap, de entree en de zijgevel. [Erfgoed Brabant](https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-antonius-van-paduakerk-4/) en de [gemeentelijke monumentenlijst](https://meierijstad.bestuurlijkeinformatie.nl/Document/View/758dc4b0-5a91-4f0b-b004-c325b89238be#page=4) bevestigen datering, architect en monumentenstatus.

## Model en print

De RD-oorsprong is `[168728, 399936]`. +X loopt 0,83° linksom vanaf RD-oost langs de straatgevel. +Y loopt naar het koor. De voet steekt 0,40 m onder het referentievlak.

Het brede schip, de vier dwarskappen aan weerszijden, het lagere ronde koor, de kapellen en de sacristie zijn gebouwd uit afzonderlijke wand- en dakvlakken. De torenkap is opgebouwd als acht dakdriehoeken tussen de vier hoekdalen, vier gemetselde spitsgevels en de torenpunt. De entree, lichtbeukramen, galmgaten en wijzerplaten zijn als blinde nissen uitgevoerd.

De precieze maatvoering van de torenlijsten, galmgaten, wijzerplaten, vensters, gevelsteunen, de vier oostelijke en twee westelijke rondbogige dakkapellen en de rondboogentree is uit beelden geschat. Rond de achterzijde bevestigen de kaart en hoogtemetingen de dakvorm en aanbouwen. Boomkronen beperken het actuele zicht op delen van de achter- en westgevel. Het dunne metalen kruis op de toren en maaswerk zijn weggelaten.

Het model is van vier kanten vergeleken met de PDOK-gebouwtegel, schuine foto's van de zuid- en oostzijde en de luchtfoto. De STL meet 19,38 × 38,12 × 28,58 mm op 1:1000, met bodem op 0 mm. De geometrie bestaat uit één gesloten volume zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-kerk-van-de-heilige-antonius-van-padua-erp.mjs`.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.58816/5.58529/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 5760 driehoeken zonder steungroepen.
