# Rokin 80, Nieuwezijds Kapel, kerk en poort (Amsterdam)

Entree met spitse bekroning tussen Rokin 78 en 82, met daarachter de kapel, haar veelhoekige lantaarn en de zijgevels aan de stegen.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012168346`. De oorsprong is het zuidelijke
einde van de Rokin-gevel op RD 121286.356, 487031.681. De lokale
X-as loopt langs de gevel naar het noorden. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 5.03 m breed. Het
straatpeil is geschat op NAP +0.62 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.56 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-rokin-80-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `rokin-80-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `rokin-80-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `rokin-80-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168346)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Straatfoto’s van de westzijde van het Rokin, MforAmsterdam](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/)
