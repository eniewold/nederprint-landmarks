# Zeedijk 3, breed pand tegenover de kapel (Amsterdam)

De dubbele pui met smalle zijdeuren draagt een gelede lijst. Vier brede vensterassen onder een dwarskap. Huisnummer op basis van de zichtbare ingang, dit pand heeft geen eigen adres in de BAG-inventaris.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012171654`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121833.847, 487711.234. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 9.14 m breed. Het
straatpeil is geschat op NAP +2.51 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 45.41 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-zeedijk-3-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `zeedijk-3-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `zeedijk-3-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `zeedijk-3-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171654)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00125/equirectangular/panorama_2000.jpg)
