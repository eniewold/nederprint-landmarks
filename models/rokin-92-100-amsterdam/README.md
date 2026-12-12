# Rokin 92–100, De Rijnstroom en de huizen aan de Watersteeg (Amsterdam)

Drie gevels met afzonderlijke kappen. Het brede Hajenius-pand met zijn verticale pijlers sluit aan op twee smalle huizen met een klok- en een tuitgevel.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012168350`. De oorsprong is het zuidelijke
einde van de Rokin-gevel op RD 121269.429, 486959.939. De lokale
X-as loopt langs de gevel naar het noorden. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 27.32 m breed. Het
straatpeil is geschat op NAP +0.62 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.58 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-rokin-92-100-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `rokin-92-100-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `rokin-92-100-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `rokin-92-100-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168350)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Straatfoto’s van de westzijde van het Rokin, MforAmsterdam](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/)
