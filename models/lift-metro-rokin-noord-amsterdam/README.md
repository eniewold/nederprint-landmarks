# Lifthuis metrostation Rokin, noordzijde (Amsterdam)

Glazen lifthuis aan de Damzijde met een naar binnen hellende westwand en een ronde zuil op de zuidelijke sokkel.

Het dak van circa 2,6 bij 3,3 m ligt in het AHN rond 4,97 m NAP. Het dak en de plaats van de ronde zuil volgen de PDOK-luchtfoto. De deur, de helling van de glaswand en de vakverdeling zijn geschat op basis van de GVB-foto.

De oorsprong op RD-coördinaten `[121350.85, 487201.34]` ligt in het hart van het dak,
met lokale X-as `[-0.990981667, 0.133997521]`. Straatniveau circa 0.74 m NAP.
Het ondergrondse station is een BGT-pand op niveau −1 (BAG
`0363100012240258`). Er is hier geen bovengronds PDOK-gebouw om te
vervangen. Trappen onder het maaiveld en hekwerken vallen buiten het model.
De glasvlakken zijn ondiepe nissen in een doorlopend printvolume dat 0,50 m
in het terrein steekt.

## Bestanden en controle

- `lift-metro-rokin-noord-amsterdam.glb` in meters met Y omhoog.
- `lift-metro-rokin-noord-amsterdam.json` voor de plaatsing op de kaart.
- `lift-metro-rokin-noord-amsterdam-1-100.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 642 driehoeken).
  De print meet circa 31.6 × 53.6 × 54.7 mm.
- Genereer met `node scripts/generate-lift-metro-rokin-noord-amsterdam.mjs --scale 100`.

## Bronnen

- <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
- <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- <https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand>
- <https://www.benthemcrouwel.com/projects/north-south-metro-line>
- <https://over.gvb.nl/nieuws/een-inkijkje-in-de-stationsingangen/>
- <https://over.gvb.nl/content/uploads/2018/07/stationsingangen-6435-1024x683.jpg>
