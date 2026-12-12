# Damrak 47–48, De Vier Heemskinderen (Amsterdam)

Samengestelde voorgevel met ronde vensterbogen, erker en balkon rechts, een middenrisaliet en hoog oplopende geveltop.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012179635`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121536.539, 487620.929. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 8.70 m breed. Het
straatpeil is geschat op NAP +1.38 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.31 m als ellipsoïdale terugvalhoogte.

De naam volgt de zichtbare gevelreeks 47–48, 49 en 50. De BAG-adrespunten liggen anders verdeeld over de drie panden. De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-damrak-47-48-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Het script gebruikt `scripts/damrak-b-dakvlakken.mjs` voor de correctie van de meetschil.

- `damrak-47-48-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-47-48-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-47-48-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179635)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://mforamsterdam.com/nl/damrak/)
