# Kamerlingh Onnes Gebouw (Leiden)

Dit model toont het onderwijsgebouw aan het Steenschuur. De schildkappen langs
het water en het hoge dak aan de noordkant omsluiten een hellend groen dak
met een ronde patio en een groter rond daklicht. De categorie is `architectuur`.

## Bestanden en plaatsing

- [GLB](pand-0546100000042227.glb) in meters, Y omhoog, één node `building:Kamerlingh Onnes Gebouw`.
- [Catalogus](pand-0546100000042227.json) met RD-plaatsing en bronadressen.
- [Binaire STL](pand-0546100000042227-1-1000.stl) op 1:1000, Z omhoog, 101,46 × 100,42 × 20,10 mm.
- [Generator](../../scripts/generate-pand-0546100000042227.mjs) met vaste meetwaarden en de BAG-buitenring.

De oorsprong op RD (93595,31, 463495,10) ligt in de zuidvleugel achter de
hoofdingang. De lokale X-as volgt de lange voorgevel en de hoofdnok naar
het oosten, ongeveer 1,64° ten noorden van oost. De Y-as wijst de hof in.
De andere vleugels volgen hun eigen gevelrichtingen. De 159 punten van de
BAG-ring bepalen ook de bolle westkop, de ronde zuidoosthoek en de kleine
ronde uitbouw in het noordoosten. Alleen `NL.IMBAG.Pand.0546100000042227`
wordt vervangen. Het terrein blijft behouden.

De vier meetpunten langs het plein buiten de opgang liggen volgens het DTM
rond +0,75 tot +0,79 m NAP. De straat aan de oostkant ligt hoger. De
3D BAG geeft +0,823 m NAP voor het maaiveld. Voor de modelhoogten geldt
+0,80 m NAP als nul. Tien lokale meetpunten rondom het pand en een
plaatsingscorrectie van −0,12 m zorgen voor aansluiting op de kaart.

## Dak en gevels

| Bouwdeel | Maat in m NAP | Uitwerking |
| --- | ---: | --- |
| Steenschuur | goot 14,71, nok 18,22 | Lang schilddak met daklichten, dwarskap en verdiept fronton boven het portiek |
| Bolle westkop | nok 18,76 | Hoger dak met eigen westelijk schild |
| Westvleugel | nok 15,96 tot 16,13 | Gedraaide kap met twee eindschilden en een lagere aansluiting naar het noorden |
| Noordvleugel | straatrand 16,62, lichtkap 19,39 tot 20,66 | Helling over 6,02 m, lager plat dak met een opbouw tot 20,90, drie groepen zonnepanelen en een lichtstrook |
| Oostvleugel | dak 13,03, opbouw 16,27 | Gebogen dakrand, langgerekte dakopstand en ronde hoekbekroning tot 16,21 |
| Binnenhof | circa 9,3 tot 7,0 | Eén vlak met 5,4% afschot, lagere lichtstraten, patio Ø 8,72 m en schuin daklicht Ø 13,88 m |

De hoogten volgen de dakvlakken van 3D BAG en dwarsprofielen van het AHN.
De luchtfoto geeft het patroon van de daklichten, de zonnevelden en de twee
ronde vormen. De kleinere cirkel toont in het DTM maaiveld rond +1,05 m NAP.
Daarom is deze als patio uitgewerkt. De bodem ligt in het model op +1,82 m
NAP, zodat onder de patio 1,02 mm materiaal overblijft. De grotere cirkel
krijgt een naar het noorden oplopend vlak met brede radiale roeden.

## Schattingen en vereenvoudigingen

De ligging, onderwijsfunctie en dakvorm zijn gebruikt om het gebouw te
herkennen. De meegeleverde bronnen bevatten geen schuine straatfoto’s.
De vensteraantallen, boogvormen, kozijnen, lijsten, pilasters en indeling
van de entrees zijn daarom ontwerpschattingen. De zuidgevel heeft negen
traveeën per zijde van het portiek, afgestemd op het ritme van de daklichten.
De vensters op de twee gebogen gevels volgen de plaatselijke raaklijn.
De oost- en noordvleugel hebben gekoppelde vensters met brede middenstijlen.
Ook de zichtbare gevels boven de lichtstraten zijn uitgewerkt.

Deuren en glas zijn blinde nissen met afgeschuinde bovendorpels. Onder de
lijsten zitten schuine aansluitingen. De hoofddeur ligt 0,66 m terug, het
meeste glas 0,39 tot 0,41 m. De kozijnranden zijn ondiep reliëf in de
massieve gevel. Dragende delen en de breedte van de dakroeden zijn op
minstens 0,9 m ontworpen. Schuine dakvlakken en ribben lopen bovenaan dun
uit. Fijn reliëf kan bij het printen samenvallen.

De individuele zonnepanelen, smalle roeden, kleine ventilatiepijpen en
overige dakinstallaties zijn gegroepeerd of weggelaten vanwege de schaal.
Het interieur en transparante delen zijn dicht. De buitentrappen op het
plein, fietsenstallingen, bomen en bestrating buiten de pandcontour zijn
weggelaten om het omliggende terrein vrij te houden.

## Controle

```sh
node scripts/generate-pand-0546100000042227.mjs
node scripts/generate-pand-0546100000042227.mjs --out reproduce
```

- De GLB is schuin vanuit vier richtingen bekeken en vergeleken met de
  meegeleverde LoD2.2-geometrie. Dakindeling en oriëntatie zijn daarnaast
  gecontroleerd aan de hand van de luchtfoto en het DSM.
- De teruggeplaatste STL-voet heeft een oppervlak van 6534,47 m² in
  werkelijkheid. De maximale afstand van de BAG-hoekpunten tot de
  voetrand is kleiner dan 0,001 m.
- GLB en STL hebben dezelfde 23.020 driehoeken. De teruggelezen STL heeft
  één gesloten component, status `NoError`, genus 0 en volume 81,80 cm³.
  Alle 34.530 randen komen tweemaal in tegengestelde richting voor.
  Er zijn geen driehoeken zonder oppervlak.
- De maximale overhang boven de vlakke voet is 39,36° of minder ten
  opzichte van verticaal. Bij het digitaal doorsnijden van de STL op
  0,10 mm lagen viel iedere volgende doorsnede binnen de vorige met
  0,10 mm uitzetting en 0,0001 mm rekentolerantie. Er is geen fysieke
  proefprint gemaakt.
- De twee uitvoermappen bevatten byte voor byte dezelfde GLB, JSON en STL.

## Meegeleverde bronnen

De vijf adressen zijn overgenomen uit `bronnen.json`. De generator gebruikt
geen netwerk of losse gegevensbestanden.

- [Kadaster via PDOK, BAG Pand](https://service.pdok.nl/lv/bag/wfs/v2_0?service=WFS&version=2.0.0&request=GetFeature&typeNames=bag:pand&outputFormat=application/json&srsName=EPSG:28992&bbox=93484.31,463438.58,93684.31,463638.58,EPSG:28992) voor contour, bouwjaar 1859 en gebruiksfunctie.
- [PDOK, luchtfoto Actueel ortho HR](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS=Actueel_orthoHR&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=1250&HEIGHT=1250&FORMAT=image/png) voor dakdetails en de hof, uitsnede van 200 × 200 m bij 1250 × 1250 pixels.
- [AHN via PDOK, DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dsm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=400&HEIGHT=400) voor dakprofielen en opbouwen, raster 0,5 m.
- [AHN via PDOK, DTM](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&COVERAGE=dtm_05m&FORMAT=GEOTIFF&CRS=EPSG:28992&BBOX=93484.31,463438.58,93684.31,463638.58&WIDTH=400&HEIGHT=400) voor maaiveld en patio, raster 0,5 m.
- [3D BAG, pand 0546100000042227](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000042227) voor LoD2.2-dakvlakken en vergelijking van de bouwmassa.
