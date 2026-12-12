# Damrak 53, Voorhuis Damrak 53–54 (Amsterdam)

Winkelhuis met brede vensterpartijen en een klokgevel met klein zoldervenster.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012179701`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121519.149, 487598.164. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 5.78 m breed. Het
straatpeil is geschat op NAP +1.33 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.27 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Aansluiting op de achterhuizen

De smalle strook aan de achterzijde hoort bij dit BAG-pand. 3DBAG trekt
er één hellend vlak door tot 17,5 m hoogte. Het AHN laat eerst een lage
verbinding van 3 tot 5 m zien en daarna een sprong bij de aansluiting
op Damrak 54. Het model houdt de strook op de BAG-grens en begrenst de
twee delen op respectievelijk 3,65 en 14,03 m boven straatpeil. Het hoge
deel sluit zo aan op het gemodelleerde dak van nummer 54.

## Reproductie

Draai `node scripts/generate-damrak-53-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. De correctie van de
dakvlakken gebruikt `scripts/damrak-b-dakvlakken.mjs`.

- `damrak-53-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-53-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-53-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179701)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://bookmaster.humanities.uva.nl/cloppenburgh/huizenonderzoek.htm)
