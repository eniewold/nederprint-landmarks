# Singel 47, lijstgevel met hoge stoep (Amsterdam)

Het uitstekende BAG-segment van 1,94 m is de stoep rechts voor het huis. De gehele gevel van circa 4,53 m is achter deze stoep geplaatst. Twee brede assen onder een lager driedelig zolderraam, een kelderopening onder het bordes en een trap vanuit links. De laserreconstructie boven het bordes is tegen de gevel teruggezet.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175288`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121305.014, 487784.585. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 4.53 m breed. Het
straatpeil is geschat op NAP +1.16 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.15 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-47-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `singel-47-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-47-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-47-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175288)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002988/pano_0022_000388/equirectangular/panorama_4000.jpg)
- [Gemeente Amsterdam, opname januari 2025](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00016/equirectangular/panorama_4000.jpg)
