# Haarlemmerstraat 1 (Amsterdam)

Hoekhuis met een terugliggende kadegevel, verhoogde stoep, twee ronde lichtopeningen en een topgevel met winkelpui aan de Haarlemmerstraat.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179422`. De oorsprong in RD is
  `[121417.42, 488035.144]` aan de linkerzijde van de gekozen gevel. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as wijst het pand in.
- De referentiegevel is circa 7.68 m breed. Straathoogte bij de voorgevel circa
  45.48 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De kadezijde is een zijgevel. De hoge top en winkelpui staan aan de Haarlemmerstraat. De kleine ronde bovenramen zijn op printschaal als nissen met een ronde bovenzijde uitgevoerd.

## Bestanden en controle

- `haarlemmerstraat-1-amsterdam.glb` in meters met Y omhoog.
- `haarlemmerstraat-1-amsterdam.json` voor de plaatsing op de kaart.
- `haarlemmerstraat-1-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 834 driehoeken).
  De print meet circa 12.5 × 7.1 × 15.6 mm.
- Genereer alle modelbestanden met `node scripts/generate-haarlemmerstraat-1-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179422),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01049/equirectangular/panorama_4000.jpg),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Gemeente Amsterdam, aanvullende gevelopname](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02214/equirectangular/panorama_4000.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
