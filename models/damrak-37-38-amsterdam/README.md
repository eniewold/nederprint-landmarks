# Damrak 37–38, Hoekpand Oudebrugsteeg (Amsterdam)

Asymmetrische art-nouveaugevel met een hoge winkelboog, drie gekoppelde rondbogen, een erker, een verhoogde top en twee puntige dakkapellen.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012178237`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121570.961, 487664.313. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 8.57 m breed. Het
straatpeil is geschat op NAP +1.43 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.32 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-damrak-37-38-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Het script gebruikt `scripts/damrak-b-dakvlakken.mjs` voor de correctie van de meetschil.

- `damrak-37-38-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-37-38-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-37-38-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178237)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://mforamsterdam.com/nl/damrak/)
