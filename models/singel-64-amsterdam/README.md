# Singel 64 (Amsterdam)

Brede trapgevel met drie vensterassen, een opvallende middenopening in de top, twee kleine zijlichten en een verhoogde rechteringang.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012185841`. De oorsprong in RD is
  `[121297.043, 487861.735]` aan de linkerzijde van de gekozen gevel. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as wijst het pand in.
- De referentiegevel is circa 6.88 m breed. Straathoogte bij de voorgevel circa
  43.73 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

Het kleine uitstekende element op de hoek van het perceel is als lage stoep weergegeven. De treden van de gevel volgen het gemeten kapprofiel.

## Bestanden en controle

- `singel-64-amsterdam.glb` in meters met Y omhoog.
- `singel-64-amsterdam.json` voor de plaatsing op de kaart.
- `singel-64-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1480 driehoeken).
  De print meet circa 7.5 × 28.9 × 18.8 mm.
- Genereer alle modelbestanden met `node scripts/generate-singel-64-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012185841),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00930/equirectangular/panorama_4000.jpg),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
