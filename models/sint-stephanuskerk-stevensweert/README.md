# Sint-Stephanuskerk in Stevensweert

De classicistische kruiskerk aan het Jan van Steffeswertplein is in 1781 gebouwd naar ontwerp van Petrus Rutten. De zuidelijke uitbreiding met portaal en de in hoogte verspringende tweede puntgevel dateert uit 1948. De houten toren boven het oudere schip draagt een geknikt helmdak, een achtkante naald en een wijzerplaat aan de pleinzijde. [Rijksmonument 34890](https://monumentenregister.cultureelerfgoed.nl/monumenten/34890) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/stevensweert/stephanus)

Het model houdt het dubbele front met segmentboogportaal, ovaal bovenlicht, twee oculi en een kleine beeldnis herkenbaar. Het bevat ook de ramen en hoekpilasters van schip en kruisarmen, drie dakkapellen, de afgeschuinde koorwanden en de twee lage aangesloten sacristiedelen. De uurwijzers, het torenkruis met haan en fijn dakmetaal zijn weggelaten. De leien naald eindigt in een printvlak van 0,52 mm op schaal 1:1000. Kerkhofmuur, grafstenen en omliggende gebouwen vallen buiten het model. [Gevel- en dakfoto’s](https://commons.wikimedia.org/wiki/Category:Sint_Stefanuskerk,_Stevensweert) · [Oudere opname van de kerk](https://www.dbnl.org/tekst/_voo016voor14_01/_voo016voor14_01_0041.php)

## Ligging en maatvoering

- RD-oorsprong `[187008, 349292]` met lokale X-as 90,178° vanaf RD-oost, vanaf het plein naar het koor. Zeven terreinankers zijn getoetst aan AHN en aan de webshoptegel. Minimum +25,6815 m NAP respectievelijk +70,435982 m ellipsoïdaal. De fundering loopt 0,50 m onder het ankerpeil door. [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- De catalogus vervangt uitsluitend `NL.IMBAG.Pand.1641100001080895`. De projectie dekt 598,94 m² van 598,94 m² BAG en heeft nul overlap met buurpanden. De 36,11 m² buiten de BAG-contour komt voornamelijk van doorlopende daklijsten, hoekpilasters en het toegangsbordes. De kleinste afstand tot een andere BAG-projectie is 2,24 m. [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- De hoofdnok ligt rond +40,90 m NAP, de torendakvoet op +43,46 m en de gemodelleerde leien punt op +53,31 m. De twee hogere AHN-retouren tot +55,11 m vallen samen met de dunne metalen bekroning. De werkelijke webshoptegel telt 563 driehoeken en bereikt geijkt op het middendak ongeveer +48,39 m NAP.
- Van 2.331 gemeenschappelijke AHN-cellen valt 90,05% binnen 1 m en 93,82% binnen 2 m. Voor de webshoptegel is dit 90,65% en 93,95%. In 44 cellen op het helmdak en de naald haalt het model 90,91% en 100%, tegenover 59,09% en 93,18% voor de webshoptegel.

## Printcontrole

| Uitvoer | Losse afmetingen | Steile vlakken bij 45° | V2 | V3 met 5 mm brug |
|---|---:|---:|---:|---:|
| STL 1:1000 | 45,826 × 22,096 × 28,129 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 458,26 × 220,96 × 281,29 mm | 0 | 0 mm³ | 0,02136 mm³ |

Beide schalen bevatten één gesloten volume. De afzonderlijke simulatie is uitgevoerd met de plaatsingsrotatie en een vlakke grondreferentie. Bij 1:100 heeft V3 zes kleine rasterrestjes aan de schouders van de portaalboog. De geometrische 45°-controle vindt daar geen steile onderzijde. De 1:100-STL is 458 mm lang en 281 mm hoog. De controle van deze schaal is digitaal uitgevoerd.

## Bestanden reproduceren

```powershell
node scripts/generate-sint-stephanuskerk-stevensweert.mjs
```

De generator levert de catalogus-JSON en GLB in meters en beide STL-bestanden in millimeters.

De 3D-kaart toont het zuidportaal en de volledige torenspits met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kerkobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 141 lagen zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187008.24/349292.01/1:380/1x1/0.36)
