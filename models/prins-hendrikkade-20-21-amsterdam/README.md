# Prins Hendrikkade 20–21 (Amsterdam)

Monumentaal breed pand tot aan de Nieuwendijk, met drie paar rondbogen boven de plint, een diepe poortnis, doorgaande pilasters, twee middenbalkons en een bekroning boven de middenas.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012170968`. De oorsprong in RD is
  `[121576.769, 487961.509]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as wijst het pand in.
- De voorgevel is circa 15.09 m breed. Straathoogte bij de voorgevel circa
  44.83 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De smalle rand langs het achterste platte dak is beperkt tot een lage dakrand. De bredere, hogere kap aan de Nieuwendijk is behouden.

## Bestanden en controle

- `prins-hendrikkade-20-21-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-20-21-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-20-21-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 5420 driehoeken).
  De print meet circa 41.5 × 57.5 × 26.3 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-20-21-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170968),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00532/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK 3D](https://www.pdok.nl/).
