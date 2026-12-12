# Prins Hendrikkade 84–85 (Batavia), Gebouw Batavia (Amsterdam)

Expressionistische voorgevel met vijf smalle vensterassen, verticale muurdammen en de hogere zijtravee met een enkele reeks vensters. De diepe portiek en het uitspringende metselwerk zijn als reliëf uitgevoerd.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012171926`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121936.999, 487763.429. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 8.27 m breed. Het
straatpeil is geschat op NAP +2.40 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 45.42 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-prins-hendrikkade-84-85-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `prins-hendrikkade-84-85-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `prins-hendrikkade-84-85-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `prins-hendrikkade-84-85-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171926)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03756/equirectangular/panorama_2000.jpg)
