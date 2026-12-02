# Dorpskerk in Akersloot

Waterstaatskerk uit 1836 aan Dielofslaantje 4, gebouwd ter vervanging van de laatgotische voorganger. Het Rijksmonumentenregister noemt 1836 als bouwjaar, de BAG registreert 1900. Sinds 1967 staat het gebouw in het Rijksmonumentenregister onder nummer 7087. Het gemeentelijke kerkenlandschap vermeldt kerkelijk gebruik en activiteiten zoals concerten, vergaderingen en huwelijken. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/7087) · [Kerkenlandschap Castricum](https://www.castricum.nl/fileadmin/Castricum/documenten-per-onderwerp/kerkenaanpak/Kerkenlandschap-Castricum.pdf#page=19)

## Model

- `dorpskerk-akersloot.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit de geveltoren naar de consistorie op −12,04° vanaf RD-Oost. De RD-oorsprong ligt op (110389, 508338) en het referentiemaaiveld ligt op NAP +2,08 m.
- `dorpskerk-akersloot.json` bevat de plaatsing, twaalf terreinmonsters rond de kerk en de twee te vervangen BAG-panden. Het schip, zijportaal en de consistorie vallen onder `0383100000003815`. De houten geveltoren valt onder `0383100000041151`.
- `dorpskerk-akersloot-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 23,24 × 10,80 × 23,96 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-dorpskerk-akersloot.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contouren. AHN en BAG-3D bepalen de afzonderlijke dakvlakken van het schip en de lagere consistorie met afgeschuinde hoeken. Hun nokken liggen op NAP +12,78 en +9,22 m. De torengeleding in BAG-3D eindigt bij de kroonlijst rond NAP +18,1 m. De foto’s en het AHN tonen daarboven de naaldspits, met de hoogste gemeten cel op NAP +25,44 m. [BAG-3D kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0383100000003815) · [BAG-3D toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0383100000041151) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het slanke profiel van de spits, de dubbele torenlijst, de galm- en uurwerknissen, de drie ronde voorgevelvensters en de rondboogvensters langs het schip geschat. De kleine vensters van de consistorie en het noordportaal zijn vereenvoudigd. Glasroeden, uurwerkwijzers, de windvaan en de metalen kruisbekroning zijn op deze schaal weggelaten. [Schuine bronfoto’s](https://kerkfotografie.nl/dorpskerk-akersloot/) · [Schuine RCE-opnamen](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Akersloot)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. Het model houdt de verschillende dakhoogtes en torengeledingen zichtbaar. De mesh vormt één volume met 2.622 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.56084/4.72935/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.56084/4.72935/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2622 driehoeken zonder steungroepen. Kerk en aansluitende geveltoren beslaan twee BAG-panden en vormen samen één printvolume.
