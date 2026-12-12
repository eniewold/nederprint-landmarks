# Prins Hendrikkade 16–19 (Amsterdam)

Vier gevels op één BAG-pand. Afwisselende kroonlijsten, een centrale boog in de tweede gevel, een balkon met vensteromlijsting in de derde en lagere vensters boven de laatste pui.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012170969`. De oorsprong in RD is
  `[121565.88, 487972.049]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as wijst het pand in.
- De voorgevel is circa 29.00 m breed. Straathoogte bij de voorgevel circa
  44.41 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De hoge snippers van de naastgelegen daken langs de erfgrenzen aan weerszijden zijn verlaagd tot kort boven de aangrenzende eigen dakvlakken.

## Bestanden en controle

- `prins-hendrikkade-16-19-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-16-19-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-16-19-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 2478 driehoeken).
  De print meet circa 41.6 × 39.3 × 19.7 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-16-19-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170969),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00528/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [Gemeente Amsterdam, extra gevelbeeld](https://api.data.amsterdam.nl/panorama/panoramas/TMX7316010203-002537_pano_0001_001056/?format=json), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK 3D](https://www.pdok.nl/).
