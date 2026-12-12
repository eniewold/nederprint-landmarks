# Damrak 31, Winkelpand met verspringende panelen (Amsterdam)

Na de winkelpui volgen vier vensterlagen met afwisselend brede en smalle vensters en een strakke rechte dakrand.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012178319`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121594.949, 487691.249. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 6.42 m breed. Het
straatpeil is geschat op NAP +1.26 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.26 m als ellipsoïdale terugvalhoogte.

De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Controle van de pui

De oude BGT-pandcontour met uitbouw is sinds 16 juni 2022 vervallen. Het rode zonnescherm op de oudere foto is op de recentere opname opgerold. De vaste bak is als korte afgeschuinde lijst gemodelleerd.

## Reproductie

Draai `node scripts/generate-damrak-31-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `damrak-31-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-31-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-31-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012178319)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://mforamsterdam.com/nl/damrak/)
- [Gemeente Amsterdam, panorama 3 juli 2025](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02511/equirectangular/panorama_2000.jpg)
- [PDOK BGT, panden en gebouwinstallaties](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections)
