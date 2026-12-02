# Oosterkerk (Eindhoven)

De Oosterkerk aan de Fazantlaan 17 is in 1911 als gereformeerde kerk gebouwd naar ontwerp van Tjeerd Kuipers. Ze deed onder meer dienst als moskee en als rooms-katholieke Antonius van Paduakerk. Tegenwoordig huisvest het gebouw Trifecta Sport. De gemeentelijke aanwijzing uit 2024 vermeldt Fazantlaan 17–19 / Lakerstraat 1A. Het model omvat kerk en kerkelijke aanbouwen binnen BAG-pand `0772100000290138`. De voormalige pastorie op nummer 19 heeft een eigen BAG-pand (`0772100000290139`).

Op de 3D-controlekaart zijn de kerk en de afzonderlijke pastorie op hun plek bekeken. De vier schuine renders zijn naast de standaardtegel en de beeldbronnen gelegd. Een preview-uitsnede van 200 × 200 mm op 1:1000 bevat het hele model. De gebouwmesh en de previewmesh zijn identiek met v3 en met ondersteuning uit. Beide exports bevatten nul steungroepen.

## Bronnen en maten

- Grondvlak, aanbouwen en aansluiting op de pastorie zijn afgeleid uit [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en de [actuele PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0). Het BAG-polygon beslaat 342,24 m² volgens [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0772100000290138).
- De hoogte van de dakvlakken is gemeten met [AHN5 DSM/DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en afgelezen uit 3D BAG LoD2.2. Maaiveldreferentie NAP +16,40 m, hoofdnok +29,04 m, hoogste dwarsnok +29,12 m, lagere dwarsnokken +25,69 en +25,95 m. De torennok volgt 3D BAG op +34,08 m, ongeveer 8 cm boven het hoogste rasterpunt dat op de kap valt. De platte achteraanbouwen liggen op NAP +24,05 en +19,46 m.
- De entree, de topgevel met drie hoge rondboogvensters en de toren zijn vergeleken met [een actuele frontfoto van Eindhoven in Beeld](https://www.eindhoveninbeeld.com/photodetail.php?id=55198), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Eindhoven_-_Fazantlaan_17_-_Oosterkerk.jpg), [het historische hoekaanzicht](https://www.eindhoveninbeeld.com/photodetail.php?id=12408) [het rechtstreekse frontaanzicht](https://www.eindhoveninbeeld.com/photodetail.php?id=15380) en [een detail van de toren](https://www.eindhoveninbeeld.com/photodetail.php?id=27380).
- Bouwgeschiedenis en gebruik zijn gecontroleerd bij [BHIC](https://bhic.nl/ontdekken/verhalen/de-h-antonius-van-paduakerk-in-eindhoven), [Eindhoven365](https://www.thisiseindhoven.com/nl/locaties/trifecta-sport) en het [gemeenteblad](https://zoek.officielebekendmakingen.nl/gmb-2025-514694.html).

## Model en print

De RD-oorsprong is `[162155, 383458]`. +X loopt 6,65° linksom vanaf RD-oost langs de voorgevel naar het oosten. +Y loopt naar de Fazantlaan. De voet steekt 0,35 m onder het referentievlak. Het schip, de drie oostelijke dwarskappen, het driezijdige schild aan de zuidkant, de ingebouwde westelijke toren en de twee lage achteraanbouwen bestaan uit afzonderlijk geconstrueerde muur- en dakvlakken die tot één gesloten model zijn samengevoegd.

De precieze breedtes en dieptes van de vensters, entreeboog, galmgaten, geveltop en pilaster zijn uit de foto's geschat. De posities van de oostelijke zijvensters zijn vereenvoudigd per daktravee. Voor afgedekte delen van de west- en achtergevel geeft de geodata wel de muur- en dakvorm, terwijl de foto's daar slechts beperkt zicht op geven. De dunne metalen torenhaan en het traliewerk zijn weggelaten. De openingen zijn blinde nissen met een aflopend gewelf voor de print.

Het model is van vier kanten vergeleken met de PDOK-gebouwtegel, schuine foto's van de straatgevel en de luchtfoto voor de zij- en achterdaken. De STL meet 15,56 × 26,41 × 18,03 mm op 1:1000, met bodem op 0 mm. De geometrie bestaat uit één gesloten volume zonder neerwaartse vlakken steiler dan 45°.

Genereer de GLB, catalogus-JSON en binaire STL opnieuw met `node scripts/generate-oosterkerk-eindhoven.mjs`.
