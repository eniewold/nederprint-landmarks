# Damrak 51, Huis met hoge gevelpenanten (Amsterdam)

Vier smalle verticale lichtstroken naast drie brede middenvensters en twee opstaande gevelpenanten.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012180397`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121525.660, 487606.519. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 5.51 m breed. Het
straatpeil is geschat op NAP +1.37 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.29 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Controle van de pui

De foto toont de deur en etalages direct onder de verdieping. De vooruitstekende balkonranden beginnen hoger. Het trottoir voor de winkel is vrij. De naastgelegen BGT-luifel ligt bij nummer 52.

## Reproductie

Draai `node scripts/generate-damrak-51-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `damrak-51-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-51-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-51-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012180397)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=3719)
- [Gemeente Amsterdam, panorama 3 juli 2025](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02533/equirectangular/panorama_2000.jpg)
- [PDOK BGT, panden en gebouwinstallaties](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections)
