# Prins Hendrikkade 8 (Amsterdam)

Licht hoekpand met brede vensterstroken, geprofileerde borstweringen, uitkragende kroonlijst en middenkapel.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179616`. De oorsprong in RD is
  `[121506.789, 488017.029]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het westen, de Y-as wijst het pand in.
- De voorgevel is circa 3.84 m breed. Straathoogte bij de voorgevel circa
  45.18 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `prins-hendrikkade-8-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-8-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-8-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 708 driehoeken).
  De print meet circa 5.8 × 6.6 × 17.8 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-8-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179616),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_02753/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
