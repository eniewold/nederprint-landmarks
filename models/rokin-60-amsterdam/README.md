# Rokin 60 (Amsterdam)

Hoekhuis aan de Duifjessteeg met drie assen, lichte rondbogen boven de hoogste rij, een forse dakkapel en een hoge kap.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012175305`. De oorsprong in RD is
  `[121303.59, 487101.959]` aan de zuidkant van de voorgevel. De lokale X-as
  volgt de gevel naar het noorden, de Y-as loopt naar de Kalverstraat.
- De voorgevel is circa 7.16 m breed. Straathoogte bij de voorgevel circa
  43.37 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `rokin-60-amsterdam.glb` in meters met Y omhoog.
- `rokin-60-amsterdam.json` voor de plaatsing op de kaart.
- `rokin-60-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 2264 driehoeken).
  De print meet circa 9.2 × 26.4 × 22.7 mm.
- Genereer alle modelbestanden met `node scripts/generate-rokin-60-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175305),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gevelbeelden van de westzijde van het Rokin](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/).
- [Amsterdam op de kaart](https://amsterdamopdekaart.nl/1850-1940/Rokin).
