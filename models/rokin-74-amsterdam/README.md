# Rokin 74, Voormalige boekhandel Scheltema (Amsterdam)

Winkelhuis met drie traveeën, een erker, speklagen en brede kapel aan de Wijde Kapelsteeg.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012571538`. De oorsprong is het zuidelijke
einde van de Rokin-gevel op RD 121291.139, 487047.378. De lokale
X-as loopt langs de gevel naar het noorden. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 7.37 m breed. Het
straatpeil is geschat op NAP +0.60 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.53 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-rokin-74-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `rokin-74-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `rokin-74-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `rokin-74-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012571538)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Straatfoto’s van de westzijde van het Rokin, MforAmsterdam](https://mforamsterdam.com/nl/de-westkant-van-het-rokin-deel-1/)
