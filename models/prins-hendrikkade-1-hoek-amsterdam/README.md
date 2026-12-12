# Prins Hendrikkade 1 / Nieuwendijk 1 (Amsterdam)

Hoekhuis met dwarskap, asymmetrische kadegevel, ronde lichtopeningen, hoge winkelpui op de hoek en een dakkapel.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179080`. De oorsprong in RD is
  `[121475.863, 488010.646]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het zuidwesten, de Y-as wijst het pand in.
- De voorgevel is circa 9.99 m breed. Straathoogte bij de voorgevel circa
  45.35 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `prins-hendrikkade-1-hoek-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-1-hoek-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-1-hoek-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 740 driehoeken).
  De print meet circa 10.3 × 5.6 × 16.1 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-1-hoek-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179080),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_01197/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Gemeente Amsterdam, extra gevelbeeld](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_06-42-40_02586/?format=json), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
