# Singel 18–20 (Amsterdam)

Twee smalle lijstgevels met verschillende kroonhoogten en verhoogde entrees boven de souterrains tussen de vleugels van het hoekcomplex.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012179485`. De oorsprong in RD is
  `[121375.779, 487976.999]` aan de linkerzijde van de gekozen gevel. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as wijst het pand in.
- De referentiegevel is circa 10.96 m breed. Straathoogte bij de voorgevel circa
  44.06 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

Dit ene BAG-pand omvat twee huizen tussen de vleugels van Singel 16–26. De smalle hoge meetstrook langs de erfgrens is verlaagd naar de hoogte van de eigen kap.

## Bestanden en controle

- `singel-18-20-amsterdam.glb` in meters met Y omhoog.
- `singel-18-20-amsterdam.json` voor de plaatsing op de kaart.
- `singel-18-20-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 1836 driehoeken).
  De print meet circa 13.5 × 20 × 15.9 mm.
- Genereer alle modelbestanden met `node scripts/generate-singel-18-20-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179485),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00901/equirectangular/panorama_4000.jpg),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
