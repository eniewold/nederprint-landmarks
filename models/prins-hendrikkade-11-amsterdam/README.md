# Prins Hendrikkade 11 (Amsterdam)

Klokgevel met gebogen schouders, drie vensterassen, onderpui met dubbele ingang en een zolderraam voor de langskap.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179074`. De oorsprong in RD is
  `[121522.37, 488008.489]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as wijst het pand in.
- De voorgevel is circa 5.87 m breed. Straathoogte bij de voorgevel circa
  44.89 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De kleine opbouw aan de schuine zijde is een ruim één meter brede dakkapel in de dakmeting. De lagere verbinding naar het achterhuis blijft behouden.

## Bestanden en controle

- `prins-hendrikkade-11-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-11-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-11-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 940 driehoeken).
  De print meet circa 19.9 × 29.5 × 16 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-11-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179074),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_02757/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK 3D](https://www.pdok.nl/).
