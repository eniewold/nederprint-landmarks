# Prins Hendrikkade 38 · Steigerhuisje (Amsterdam)

Klein loket bij de opstapplaats aan de Prins Hendrikkade. De hoogte van circa drie meter boven de steiger en de gevelindeling zijn geschat.

De [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) geeft een contour van 2,40 bij 2,00 m aan op RD 121701,51 / 487859,78. De [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) toont een klein licht dak. Het pandnummer is `NL.IMBAG.Pand.0363100012571271`. De [straatopname](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250108_1349_Track28_Sphere_00198/equirectangular/panorama_2000.jpg) en het AHN laten geen betrouwbare hoogtebepaling toe. De vensters en deur zijn een vereenvoudigde interpretatie. Er is geen afzonderlijke bovengrondse PDOK-mesh aangetroffen.

Op de kaart is het waterpeil 42,86 m. De sokkel loopt 0,55 m onder dit peil door, zodat het model ook zonder steiger aansluit. Het veronderstelde steigerniveau ligt circa 0,9 m boven het water. Het grote ondergrondse fietsgebouw blijft buiten het model. De eigen X-as volgt de lange zijde van het huisje.

## Genereren

`node scripts/generate-prins-hendrikkade-38-amsterdam.mjs` bouwt de catalogus, GLB en STL op 1:100 met `scripts/efteling-kit.mjs`. De print meet 26.8 × 22.8 × 44.2 mm en bevat 92 driehoeken. De onderkant van de daklijst en de bovenzijde van de nissen zijn afgeschuind. Manifold-status is `NoError`.
