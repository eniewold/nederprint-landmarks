# Damrak 19 (Amsterdam)

Winkelhuis met drie brede glaspuien boven elkaar, daarboven twee teruglopende boogvensters en een gebogen geveltop met bekroning.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012253755`. De oorsprong in RD is
  `[121636.798, 487739.439]` links aan de voorgevel, gezien vanaf het Damrak. De lokale X-as
  volgt de gevel naar het noordoosten, de Y-as loopt het pand in.
- De oorspronkelijke BAG-voorgevel is circa 5.92 m breed. Straathoogte bij de voorgevel circa
  44.19 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  LoD2.2-dakvlakken in een lokaal stelsel gebruikt en vergeleken met AHN.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

## Perceelgrenzen

De oorspronkelijke BAG-contour overlapt de percelen van Damrak 18
met 1,95 m² en Damrak 20–21 met 15,75 m². De RD-oorsprong blijft op
de oorspronkelijke BAG-hoek. De linker gevelrand is in het model 0,36 m
naar binnen geplaatst. De zijmuren zijn over hun volledige hoogte
teruggesneden langs beide buurgevels en het achtkant van Damrak 20–21.
Het pand is aan de straat circa 5,50 m breed na correctie.


## Bestanden en controle

- `damrak-19-amsterdam.glb` in meters met Y omhoog.
- `damrak-19-amsterdam.json` voor de plaatsing op de kaart.
- `damrak-19-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 738 driehoeken).
  De print meet circa 15.1 × 34.6 × 19.9 mm.
- Genereer alle modelbestanden met `node scripts/generate-damrak-19-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012253755),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Straatfoto Amsterdam, gevelreeks aan het Damrak](https://www.straatfoto-amsterdam.nl/d/damrak.htm).
- [MforAmsterdam, Damrak](https://mforamsterdam.com/nl/damrak/).
- De straatbeelden zijn alleen als kijkreferentie gebruikt. Het auteursrecht berust bij de fotografen.
