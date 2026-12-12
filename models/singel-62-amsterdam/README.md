# Singel 62 (Amsterdam)

Trapgevel met twee vensterassen onder diepe rondbogen, een klein zolderlicht en een linkerstoep naast de brede winkelruit.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012175357`. De oorsprong in RD is
  `[121300.9004, 487867.4292]` aan de linkerzijde van de gekozen gevel. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as wijst het pand in.
- De referentiegevel is circa 5.49 m breed. Straathoogte bij de voorgevel circa
  43.71 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De stoep voor de ingang behoort tot het pand. Voor de verdiepingen is de breedte van de volledige gevel gebruikt, inclusief de travee boven de stoep.

## Bestanden en controle

- `singel-62-amsterdam.glb` in meters met Y omhoog.
- `singel-62-amsterdam.json` voor de plaatsing op de kaart.
- `singel-62-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1486 driehoeken).
  De print meet circa 5.6 × 28.5 × 18.1 mm.
- Genereer alle modelbestanden met `node scripts/generate-singel-62-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175357),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00928/equirectangular/panorama_4000.jpg),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Gemeente Amsterdam, aanvullende gevelopname](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00929/equirectangular/panorama_4000.jpg), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
