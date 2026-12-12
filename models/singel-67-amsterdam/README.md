# Singel 67, halsgevel met portaal (Amsterdam)

Twee vensterlagen boven drie hoge puivakken met rechts de toegang. Een geprofileerd portaal met eigen lijst en een hoge rechte hals met ronde kuif onderscheiden het huis van de buurpanden. De korte kap boven het voorhuis is op basis van de luchtfoto en het AHN tot circa 5,3 m achter de gevel doorgezet. De achterbouw heeft een plat dak.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175186`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121280.830, 487748.190. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 4.99 m breed. Het
straatpeil is geschat op NAP +0.75 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.74 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-67-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `singel-67-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-67-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-67-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175186)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00009/equirectangular/panorama_4000.jpg)
