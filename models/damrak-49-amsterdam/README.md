# Damrak 49, Modernistisch winkelpand (Amsterdam)

Verticale middenpartij met smalle lichtsleuven, diepe zijpenanten en terugliggende vensters boven de pui.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012179893`. De oorsprong is het zuidelijke
einde van de Damrakgevel op RD 121532.447, 487615.531. De lokale
X-as loopt langs de gevel naar het noordoosten. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 6.77 m breed. Het
straatpeil is geschat op NAP +1.36 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.26 m als ellipsoïdale terugvalhoogte.

De naam volgt de zichtbare gevelreeks 47–48, 49 en 50. De BAG-adrespunten liggen anders verdeeld over de drie panden. De vaste basis omvat de getrianguleerde dak- en muurvlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Controle van de pui

De BAG omvat een strook van circa 3,1 m voor de winkel. De BGT noemt daarnaast een luifel boven een deel van de stoep. De foto toont de pui tussen verticale stijlen met een losse parasol op de stoep. De stijlen en puirand zijn gemodelleerd. Het AHN laat op 1,7 tot 2,8 m voor de gevel straatpeil zien. Daarom volgt het model de bovengrondse gevel in plaats van de volledige BAG-projectie.

## Reproductie

Draai `node scripts/generate-damrak-49-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Het script gebruikt `scripts/damrak-b-dakvlakken.mjs` voor de correctie van de meetschil.

- `damrak-49-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `damrak-49-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `damrak-49-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179893)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Referentie voor de uitwerking](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=3719)
- [Gemeente Amsterdam, panorama 3 juli 2025](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02532/equirectangular/panorama_2000.jpg)
- [PDOK BGT, panden en gebouwinstallaties](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections)
