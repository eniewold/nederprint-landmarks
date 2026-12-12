# Prins Hendrikkade 2–3 (Amsterdam)

Afgeronde hoek met hoger torenvolume, staande vensters rond de knik en vier raamassen boven de winkel aan de kade.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179612`. De oorsprong in RD is
  `[121490.07, 488015.383]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het zuidwesten, de Y-as wijst het pand in.
- De voorgevel is circa 9.69 m breed. Straathoogte bij de voorgevel circa
  45.26 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `prins-hendrikkade-2-3-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-2-3-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-2-3-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1076 driehoeken).
  De print meet circa 12.8 × 13.4 × 17.6 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-2-3-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179612),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_01200/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
