# Singel 31, versierde topgevel (Amsterdam)

Stoep aan de rechterkant met drie getoogde vakken daarboven, een paar grote bovenvensters en een geknikte geveltop met bekroning. Een smalle opstaande meetstrook boven de rechter hoek is vervangen door de gemodelleerde top.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175241`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121336.559, 487830.289. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 5.65 m breed. Het
straatpeil is geschat op NAP +0.92 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.91 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-31-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `singel-31-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-31-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-31-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175241)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01138/equirectangular/panorama_4000.jpg)
