# Singel 65, klokgevel met souterrain (Amsterdam)

Links twee lage keldervensters onder de hoge hoofdverdieping. De buitentrap sluit rechts op de voordeur aan. Twee verdere rijen van drie vensters en een centraal zolderraam in de kloktop. Een dunne meetstrook boven de achteraanbouw is volgens het AHN op de hoogte van het platte dak begrensd.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012167986`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121283.509, 487752.219. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 4.84 m breed. Het
straatpeil is geschat op NAP +0.76 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.75 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-65-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `singel-65-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-65-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-65-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167986)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00010/equirectangular/panorama_4000.jpg)
