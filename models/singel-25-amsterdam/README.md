# Singel 25, tweelinggevel uit 1739 (Amsterdam)

Rechter helft van het paar Singel 23–25 met de voordeur links en de onderingang rechts. Drie assen met een hoge dwarsstoep en verhoogde lijst op consoles. Het middenstuk met kuif en de driepas van de kroonlijst zijn in reliëf samengevat.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012171070`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121353.689, 487855.729. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 6.18 m breed. Het
straatpeil is geschat op NAP +0.90 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 43.89 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-25-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`.

- `singel-25-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-25-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-25-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171070)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01145/equirectangular/panorama_4000.jpg)
- [Amsterdam Monumentenstad, Singel 23–25](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=710)
