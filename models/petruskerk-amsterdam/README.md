# Petruskerk in Amsterdam-Sloterdijk

Voormalige hervormde dorpskerk aan Spaarndammerdijk 681. De huidige zaalkerk werd in 1663–1664 herbouwd. Het onderste deel van de ingebouwde westtoren dateert uit de late middeleeuwen. Sinds 1979 is het gebouw rijksmonument 6775. Stichting Behoud Petruskerk beheert de kerk en stelt haar open voor onder meer culturele activiteiten en huwelijken. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/6775) · [Stichting Behoud Petruskerk](https://www.oudsloterdijk.nl/stichting)

## Model

- `petruskerk-amsterdam.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as wijst van de westtoren naar de oostgevel op −1,27° vanaf RD-Oost. De RD-oorsprong ligt op (118192, 488899) en het referentiemaaiveld ligt op NAP +0,96 m. De modelvoet reikt onder het terrein bij de lager gelegen oostgevel.
- `petruskerk-amsterdam.json` bevat de plaatsing, veertien terreinmonsters rond de kerk en vier te vervangen BAG-panden. De kerk met de ingebouwde toren valt onder `0363100012163298`. De drie direct tegen het gebouw opgetrokken graftombes vallen onder `0363100012220863`, `0363100012220864` en `0363100012220865`. Vrijstaande graven liggen buiten het model.
- `petruskerk-amsterdam-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 28,27 × 13,91 × 23,86 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-petruskerk-amsterdam.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contouren van kerk, steunberen en aangebouwde tombes. De afgeknotte kap is opgebouwd uit twee schuine dakvlakken en een vlakke bovenstrook met een gemeten hoogte rond NAP +11,70 m. Het huidige zonnepaneelveld is als ondiep vlak weergegeven. De afzonderlijke vlakken aan de spits zijn bepaald uit het AHN en foto's. BAG-3D eindigt bij de klokkenkamer rond NAP +16,2 m. De hoogste AHN-cel ligt op NAP +23,69 m. [BAG-3D kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012163298) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het verloop van de piramidespits, de galm- en uurwerknissen, de profielen van de zware steunberen, de westluifel, de rondboogvensters en de kleinere ingebouwde graftombes geschat. De dorpels en dakranden zijn vereenvoudigd voor schaal 1:1000. Glasroeden, uurwerkwijzers, de windvaan en losse grafmonumenten zijn vanwege de schaal weggelaten. [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Petruskerk_(Sloterdijk)) · [Geschiedenis van de graftombes](https://dodenakkers.nl/noord-holland/sloterdijk.html)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De mesh vormt één volume met 3.758 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.38672/4.84655/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.38672/4.84655/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 3758 driehoeken zonder steungroepen.
