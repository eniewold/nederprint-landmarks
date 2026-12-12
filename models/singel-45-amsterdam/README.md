# Singel 45, hoekhuis met kuif (Amsterdam)

Hoekgevel met middeningang en witte onderpui, vier verdiepingen met drie vensterassen en een hoge, gebogen kuif met twee zijstukken. Het panorama van maart 2023 geeft een helder beeld van het silhouet. Klein beeldhouwwerk is in reliëf samengevat.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175249`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121307.809, 487788.759. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 5.02 m breed. Het
straatpeil is geschat op NAP +1.33 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.32 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-45-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `singel-45-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-45-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-45-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175249)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002988/pano_0022_000419/equirectangular/panorama_4000.jpg)
- [Gemeente Amsterdam, opname januari 2025](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00019/equirectangular/panorama_4000.jpg)
