# Prins Hendrikkade 91, restaurantgevel (Amsterdam)

Twee brede raampartijen per bouwlaag onder een rechte lijst met een klein centraal zolderlicht. De pui heeft een brede deur en een smaller zijvak.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012170908`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121964.133, 487754.042. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 3.98 m breed. Het
straatpeil is geschat op NAP +2.66 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 45.69 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-prins-hendrikkade-91-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `prins-hendrikkade-91-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `prins-hendrikkade-91-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `prins-hendrikkade-91-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012170908)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03747/equirectangular/panorama_2000.jpg)
