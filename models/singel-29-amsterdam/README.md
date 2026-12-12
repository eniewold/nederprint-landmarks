# Singel 29, hoekpand naast de Koggestraat (Amsterdam)

Drie gepleisterde assen en een centraal zoldervenster dat de kroonlijst onderbreekt. De hoek heeft een verhoogde stoep rechts en een kleine balkonlijst. Op de opname uit 2025 is de gevel afgedekt, daarom is de indeling ontleend aan het panorama van februari 2023.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012170998`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121340.660, 487835.880. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 6.93 m breed. Het
straatpeil is geschat op NAP +0.94 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.93 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-29-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `singel-29-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-29-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-29-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170998)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2023/02/13/TMX7316010203-002967/pano_0000_000036/equirectangular/panorama_4000.jpg)
- [Gemeente Amsterdam, recente opname met steiger](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01140/equirectangular/panorama_4000.jpg)
