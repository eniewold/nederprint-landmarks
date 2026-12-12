# Singel 54 (Amsterdam)

Drieraamsgevel met twee balkons in de middenas, een ingang links, vier afzonderlijke consoles en een zware dubbele lijst.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012175318`. De oorsprong in RD is
  `[121313.64, 487886.029]` aan de linkerzijde van de gekozen gevel. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as wijst het pand in.
- De referentiegevel is circa 5.86 m breed. Straathoogte bij de voorgevel circa
  43.79 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

In de getrianguleerde dakgeometrie deelden vier vlakken een verticale rib van 1,77 m. Die rib is op de gemiddelde hoogte samengevoegd tot één punt. De balkonhekken zijn vereenvoudigd tot een verhoogde rand.

## Bestanden en controle

- `singel-54-amsterdam.glb` in meters met Y omhoog.
- `singel-54-amsterdam.json` voor de plaatsing op de kaart.
- `singel-54-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1148 driehoeken).
  De print meet circa 6 × 22.9 × 14.6 mm.
- Genereer alle modelbestanden met `node scripts/generate-singel-54-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175318),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00924/equirectangular/panorama_4000.jpg),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
