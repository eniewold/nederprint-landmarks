# Sint Olofskapel, Zeedijk 2 (Amsterdam)

Driebeukige Sint Olofskapel met drie evenwijdige kappen, verbindend dwarsdak, achtkantige dakruiter en twee grote boogvensters aan de Zeedijk. De lasertriangulatie trok een dakvlak door tot een onjuiste hoge punt aan de achterzijde. De noklijnen en positie van de dakruiter zijn daarom herbouwd naar AHN op de doorsnede van het pand. De portalen met frontons en de lage voorbouw met luiken zijn vereenvoudigd.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012177887`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121838.522, 487693.390. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 23.40 m breed. Het
straatpeil is geschat op NAP +2.51 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 45.37 m als ellipsoïdale terugvalhoogte.

De basis volgt de doorsnede van het 3DBAG-pand. Het dak volgt de nokken uit AHN.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-sint-olofskapel-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `sint-olofskapel-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `sint-olofskapel-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `sint-olofskapel-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177887)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250114_1026_Track08_Sphere_00124/equirectangular/panorama_2000.jpg)
- [Amsterdam Monumentenstad](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6670)
