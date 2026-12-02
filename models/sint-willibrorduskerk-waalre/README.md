# Sint-Willibrorduskerk in Waalre

Neoromaanse kruisbasiliek uit 1925 aan Markt 22, ontworpen door Louis Kooken. Het gebouw is rijksmonument 513711 en is in gebruik bij de parochie. De oudere Willibrorduskerk staat aan de Oude Torenstraat. De pastorie naast de kerk aan de Markt is rijksmonument 513712. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/513711) · [Parochie H. Willibrord](https://www.willibrord-valkenswaard.nl/waar-kunt-u-ons-vinden) · [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-h-willibrorduskerk-in-waalre)

## Model

- `sint-willibrorduskerk-waalre.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit de Markt naar de kooromloop op 101,44° vanaf RD-Oost. De RD-oorsprong ligt op (158939, 377503) en het referentiemaaiveld ligt op NAP +22,16 m.
- `sint-willibrorduskerk-waalre.json` bevat tien terreinmonsters rond de kerk en het te vervangen BAG-pand `0866100000005821`. Onder het model vallen ook de open voorhal buiten de pandcontour en de lage doorgang tot aan de pandgrens met de pastorie. De pastorie heeft een afzonderlijk BAG-pand `0866100000005822`.
- `sint-willibrorduskerk-waalre-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 48,75 × 33,70 × 39,04 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-sint-willibrorduskerk-waalre.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour met de voorhal zoals die op de luchtfoto en in het monumentenregister is vastgelegd. De hoofdassen, goten en dakvlakken van het schip en dwarsschip komen uit het AHN en BAG-3D. Hun nokken liggen op NAP +40,48 en +40,45 m. De halfronde kooromloop en het kegelvormige dak van de absis zijn als afzonderlijke bouwdelen gereconstrueerd. De torenspits ontbreekt in het BAG-3D-dakmodel. De hoogte van de vierkante spits volgt uit de AHN-oppervlakcellen rond NAP +60,60 m, met een aanzet rond NAP +51 m. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0866100000005821) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) · [Complexbeschrijving RCE](https://monumentenregister.cultureelerfgoed.nl/print/pdf/node/570491#page=2)

De vorm en plaats van de galmnissen, de smalle torenvensters, de voorgevelnis, het grote boogvenster en de open voorhal zijn geschat uit foto's. De verdeling van de vensters bij het koor is vereenvoudigd. De boogtoppen van de open voorhal hebben schuine binnenvlakken zodat ze zonder steun kunnen worden geprint. Beeldjes, uurwerkdetails, glasroeden, hekwerk en de kruisbekroning van de toren zijn vanwege de schaal weggelaten. [Schuine bronfoto's](https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Waalre)) · [Schuine archieffoto](https://www.bhic.nl/ontdekken/verhalen/de-h-willibrorduskerk-in-waalre)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel. De foto's bevestigen de hoge toren, het schip en de open voorhal. Voor het koor zijn de AHN-profielen en de luchtfoto gebruikt. De mesh vormt één volume met 5.280 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/51.38668/5.44383/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.38668/5.44383/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 5280 driehoeken zonder steungroepen. De open voorhal blijft zichtbaar en de afzonderlijke pastorie blijft staan.
