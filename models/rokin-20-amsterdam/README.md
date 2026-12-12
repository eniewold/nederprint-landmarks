# Rokin 20 (Amsterdam)

Hoge lijstgevel met vier verdiepingen boven de winkel, drie vensterassen en een geprofileerde kroonlijst naast de Spaarpotsteeg.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012175343`. De oorsprong in RD is
  `[121321.019, 487221.35]` aan de zuidkant van de voorgevel. De lokale X-as
  volgt de gevel naar het noorden, de Y-as loopt naar de Kalverstraat.
- De voorgevel is circa 6.03 m breed. Straathoogte bij de voorgevel circa
  43.62 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `rokin-20-amsterdam.glb` in meters met Y omhoog.
- `rokin-20-amsterdam.json` voor de plaatsing op de kaart.
- `rokin-20-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 986 driehoeken).
  De print meet circa 6.9 × 17.2 × 19 mm.
- Genereer alle modelbestanden met `node scripts/generate-rokin-20-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175343),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gevelbeelden van de westzijde van het Rokin](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/).
- [Amsterdam op de kaart](https://amsterdamopdekaart.nl/1850-1940/Rokin).
