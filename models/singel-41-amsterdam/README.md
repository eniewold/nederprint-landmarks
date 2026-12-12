# Singel 41, smalle lijstgevel (Amsterdam)

Twee assen onder de zware kroonlijst. Een verdiept middenvenster en een ronde verhoging onderbreken de lijst. Links ligt de stoep naast het kelderluik. Boven het bovenlicht staat een breed, driedelig tussenraam.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175250`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121321.100, 487808.489. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 3.47 m breed. Het
straatpeil is geschat op NAP +1.04 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.03 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-41-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `singel-41-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-41-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-41-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175250)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01133/equirectangular/panorama_4000.jpg)
