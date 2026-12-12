# Prins Hendrikkade 15 (Amsterdam)

Lijstgevel met drie raamassen, afzonderlijke uitkragende bovendorpels, centrale winkelruit, zijdeuren en een fronton boven de goot.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179072`. De oorsprong in RD is
  `[121544.725, 487991.89]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as wijst het pand in.
- De voorgevel is circa 6.55 m breed. Straathoogte bij de voorgevel circa
  44.53 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `prins-hendrikkade-15-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-15-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-15-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1198 driehoeken).
  De print meet circa 18.7 × 26.2 × 19.4 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-15-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179072),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_06-42-40_02611/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
