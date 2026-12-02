# Hervormde Kerk in ’s-Graveland

De Hervormde Kerk aan Noordereinde 14 is in 1657–1658 gebouwd naar ontwerp van Daniël Stalpaert. De gelijkarmige bakstenen kruiskerk is rijksmonument 17359. Het model omvat het kruis, het westportaal, de vierkante daklantaarn en de verbonden aanbouwen. De naastgelegen pastorie (Noordereinde 12, rijksmonument 17358) valt buiten het kerkmodel.

## Maten, oriëntatie en bronnen

- De actieve BAG-omtrek van pand `1696100000004256` bevat het kerkgebouw en de aansluitende ruimten. De lantaarn staat op de viering. De modelvoet dekt 99,86% van het BAG-oppervlak. Van de modelvoet ligt 99,46% binnen de BAG-omtrek.
- De RD-oorsprong ligt op (136902, 472661). De lokale +X-as volgt de hoofdnok van het westportaal naar de achterkant (+1,732669° vanaf RD-X). De zestien AHN-DTM-monsters rondom de gevels liggen tussen NAP +1,069 en +1,380 m, met een mediaan NAP +1,1815 m. De modelvoet ligt op NAP +0,98 m (`groundOffsetMetres: -0.20`).
- AHN-DSM en 3D BAG plaatsen de hoofdnokken rond NAP +15,6–15,8 m, de nok van de lange noordoostelijke aanbouw op NAP +9,17 m en het punt van de leien lantaarnkap rond NAP +22,98 m. De enige hogere AHN-cel ligt op NAP +24,05 m, ter hoogte van de slanke torenbekroning. De kleine zuidoostelijke aanbouw volgt het lage, enkelhellende dakprofiel in 3D BAG.
- **Geschat.** De uitlopende voet van de vierkante lantaarnkap, omlijsting van het uurwerk, galmgaten, fronton met rond venster, blinde gevelbogen, pilasters en daklijsten zijn op basis van foto's vereenvoudigd. De raam- en deurindeling aan de achterzijde en aanbouwen is schematisch op de gemeten gevels geplaatst. De ijzeren windwijzer, kleine dakroosters, het fijne maaswerk en het vrijstaande toegangshek zijn weggelaten.

## Bestanden en controle

Genereer met `node scripts/generate-hervormde-kerk-s-graveland.mjs` vanuit de landmarkrepo. De GLB is in meters met Y omhoog en node `building:kerk`. De STL op 1:1000 meet 26,13 × 18,68 × 22,00 mm. Het geheel is één gesloten manifold (genus 0, 1766 driehoeken). De generator stopt zodra `downFaces` een neerwaarts vlak boven de vlakke voet vindt.

De vergelijking uit noordoost, zuidoost, zuidwest en noordwest met de PDOK-weergave en bronfoto’s controleerde de kruisvorm en vier aflopende kappen, de lantaarn op de viering, het driehoekige westfronton en de twee ongelijke aanbouwen. [Controlekaart](http://localhost:3000/kaart/52.24173/5.12227/200/1x1/0)

- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000004256) · [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/17359) · [Hervormde Gemeente ’s-Graveland](https://www.hervormdegemeentesgraveland.nl/gebouw/) · [Dudok Architectuur Centrum](https://dudokarchitectuurcentrum.nl/onderdeel/de-hervormde-kerk-1658-daniel-stalpaert/)
- [Schuine bronfoto’s op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_%27s-Graveland)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.24173/5.12227/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1766 driehoeken zonder steungroepen.
