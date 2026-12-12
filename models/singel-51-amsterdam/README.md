# Singel 51, tweeassige donkere gevel (Amsterdam)

Vier raamlagen met een afnemende hoogte en twee gelijkwaardige assen. Een lage souterrainpui met zijdeur en een sterk uitstekende klassieke kroonlijst. De zoldergevel is aangevuld naar de opname van maart 2023. De lage achterbouw is volgens het AHN op circa 4,4 m gehouden. Het hoge smalle dakfragment van het buurhuis aan de achtergrens is weggelaten.

## Plaatsing en uitwerking

Het model vervangt BAG-pand `0363100012175281`. De oorsprong is het linker
uiteinde van de voorgevel op RD 121299.429, 487776.699. De lokale
X-as loopt langs de gevel naar rechts, gezien vanaf de straat. De Y-as wijst het pand in.
De gevel tussen de gemeten hoekpunten is circa 4.25 m breed. Het
straatpeil is geschat op NAP +1.03 m. De kaart bemonstert de stoep voor de
gevel en gebruikt 44.02 m als ellipsoïdale terugvalhoogte.

De basis volgt de getrianguleerde vlakken uit 3DBAG.
De kopgevel, pui en geleding zijn vereenvoudigd naar straatfoto’s.
Vensterdiepte, dagmaten en profielen van de lijsten zijn geschat. Kozijnhout,
letterwerk, kleine beeldhouwwerken en losse reclame zijn op schaal 1:1000
te klein voor afzonderlijke onderdelen. Het script controleert de samenhang,
de sluiting en de overhang van het volume bij het genereren.

## Reproductie

Draai `node scripts/generate-singel-51-amsterdam.mjs` vanuit de modelrepo. De gedeelde
gevelbouwstenen staan in `scripts/rokin-b-gevels.mjs`. Voor lokale correcties gebruikt de generator ook `scripts/damrak-b-dakvlakken.mjs`.

- `singel-51-amsterdam.glb` bevat het kaartmodel in meters met Y omhoog.
- `singel-51-amsterdam.json` bevat de plaatsing en het te vervangen pand.
- `singel-51-amsterdam-1-1000.stl` bevat het printmodel op 1:1000.

## Bronnen

- [3DBAG LoD2.2, TU Delft en 3DGI, CC BY 4.0](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012175281)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Gemeente Amsterdam, panoramabeeld bij de gevel](https://t1.data.amsterdam.nl/panorama/2023/03/06/TMX7316010203-002988/pano_0022_000390/equirectangular/panorama_4000.jpg)
- [Gemeente Amsterdam, opname januari 2025](https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00015/equirectangular/panorama_4000.jpg)
