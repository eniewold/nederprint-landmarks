# Damrak 41, Lijstgevel met schilddak (Amsterdam)

Rij van drie vensters op elke verdieping en een geprofileerde kroonlijst voor de hoge steile kap.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012178315`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121561.820, 487653.509. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 4.45 m breed. Het
straatpeil is geschat op NAP +1.34 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.33 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-damrak-41-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `damrak-41-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-41-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-41-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178315)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://mforamsterdam.com/nl/damrak/)
