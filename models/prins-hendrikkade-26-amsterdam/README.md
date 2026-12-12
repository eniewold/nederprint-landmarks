# Prins Hendrikkade 26 (Amsterdam)

Breed huis met drie rijen hoge vensters, winkelpui met middeningang, afgedekte dakrand en een rond middenmotief.

## Plaats en opbouw

- Het model vervangt BAG-pand `0363100012170972`. De oorsprong in RD is
  `[121597.805, 487936.48]` aan het begin van de voorgevel. De lokale X-as
  volgt de gevel naar het noordwesten, de Y-as wijst het pand in.
- De voorgevel is circa 8.02 m breed. Straathoogte bij de voorgevel circa
  44.91 m ellipsoïdaal. De voet steekt 0,50 m in het terrein.
- Voor de maatvoering zijn de BAG-contour, de PDOK-luchtfoto en de
  getrianguleerde LoD2.2-dakvlakken in een lokaal stelsel gebruikt.
  De raamverdeling, het gevelreliëf en de hoogte van decoratieve onderdelen
  zijn geschat aan de hand van foto's. De straatingangen zijn blinde nissen.
  Kleine ornamenten, belettering, losse hekwerken en dunne roeden zijn
  vereenvoudigd of weggelaten om het model op 1:1000 te kunnen printen.

De BAG omvat ook het binnenterrein. 3DBAG bevat hier alleen de hoofdbouw. PDOK 3D en de AHN-hoogten tonen een open achterterrein en een smalle, losse achterbouw van circa 10 m lang met een dak op NAP +10,2 m. Een doorlopende lage voet van 0,9 mm op printschaal verbindt beide volumes. De binnenplaats ligt hierdoor 0,40 m boven het lokale grondpeil en is grotendeels verzonken in het kaartterrein.

## Bestanden en controle

- `prins-hendrikkade-26-amsterdam.glb` in meters met Y omhoog.
- `prins-hendrikkade-26-amsterdam.json` voor de plaatsing op de kaart.
- `prins-hendrikkade-26-amsterdam-1-1000.stl` in millimeters met Z omhoog.
- Manifold controleert één samenhangend volume (NoError, 922 driehoeken).
  De print meet circa 26.1 × 48.1 × 16.4 mm.
- Genereer alle modelbestanden met `node scripts/generate-prins-hendrikkade-26-amsterdam.mjs`.

## Bronnen

- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
  [Bronpand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170972),
  lokaal uitgelijnd, getrianguleerd en bewerkt voor de print.
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Gemeente Amsterdam, panoramabeelden 2025](https://api.data.amsterdam.nl/panorama/panoramas/recording_2025-06-16_03-46-32_00540/?format=json),
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK 3D](https://www.pdok.nl/).
