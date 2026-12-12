# Paviljoen parkeergarage Rokin (Amsterdam)

Toegang op de middenstrook van het Rokin tot de parkeergarage en de fietsenstalling. Glazen paviljoen met schuifpui, bovenlichten en zichtbare dakliggers.

Het glazen dak is afgeleid uit de luchtfoto, met opstaande liggers als vereenvoudiging van het stalen frame. De bovenkant van het dak ligt in het AHN rond 4,55 m NAP. De indeling van de pui is geschat op basis van de architectuurfoto.

De oorsprong op RD-coördinaten `[121331.97, 487078.75]` ligt in het hart van het dak,
met lokale X-as `[0.143939846, 0.989586439]`. Straatniveau circa 0.59 m NAP.
Het ondergrondse station is een BGT-pand op niveau −1 (BAG
`0363100012240258`). Er is hier geen bovengronds PDOK-gebouw om te
vervangen. Trappen onder het maaiveld en hekwerken vallen buiten het model.
De glasvlakken zijn ondiepe nissen in een doorlopend printvolume dat 0,50 m
in het terrein steekt.

## Bestanden en controle

- `paviljoen-parkeergarage-rokin-amsterdam.glb` in meters met Y omhoog.
- `paviljoen-parkeergarage-rokin-amsterdam.json` voor de plaatsing op de kaart.
- `paviljoen-parkeergarage-rokin-amsterdam-1-100.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1194 driehoeken).
  De print meet circa 165 × 33.8 × 44.9 mm.
- Genereer met `node scripts/generate-paviljoen-parkeergarage-rokin-amsterdam.mjs --scale 100`.

## Bronnen

- <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
- <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- <https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand>
- <https://www.benthemcrouwel.com/projects/north-south-metro-line>
- <https://www.benthemcrouwel.com/news/the-rokin-parking-garage-is-now-open>
- <https://cms.benthemcrouwel.com/dynamic/images/Fietsenstalling_en_Parkeergarage_Rokin_2.jpg>
