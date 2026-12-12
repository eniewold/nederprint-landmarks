# Damrak 24 (Amsterdam)

Diep winkelpand tot aan Nieuwendijk 101 met vier vensterlagen, een brede witte kroonlijst en lage zolderopening. De achtergevel en de eigen kap aan de Nieuwendijk volgen de gemeten dakvlakken.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012178242`. De oorsprong in RD is
  `[121621.974, 487721.664]` links aan de voorgevel, gezien vanaf Damrak. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as loopt het pand in.
- De voorgevel is circa 6.70 m breed. Straathoogte bij de voorgevel circa
  44.22 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  LoD2.2-dakvlakken in een lokaal stelsel gebruikt en vergeleken met AHN.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Bestanden en controle

- `damrak-24-amsterdam.glb` in meters met Y omhoog.
- `damrak-24-amsterdam.json` voor de plaatsing op de kaart.
- `damrak-24-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 898 driehoeken).
  De print meet circa 16.9 × 48.9 × 18.9 mm.
- Genereer alle modelbestanden met `node scripts/generate-damrak-24-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178242),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Straatfoto Amsterdam, gevelreeks aan het Damrak](https://www.straatfoto-amsterdam.nl/d/damrak.htm).
- [MforAmsterdam, Damrak](https://mforamsterdam.com/nl/damrak/).
- De straatbeelden zijn alleen als kijkreferentie gebruikt. Het auteursrecht berust bij de fotografen.
