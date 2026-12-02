# Onze Lieve Vrouw Visitatiekerk in ’t Zand

Driebeukige kerk aan de Keinsmerweg 3 in ’t Zand, ontworpen door Th. Molkenboer. De parochie nam de kerk met Kerstmis 1863 in gebruik en dateert haar officieel op 1864. Sinds 2000 staat het gebouw op de gemeentelijke monumentenlijst. Na beëindiging van de reguliere missen in januari 2025 is de kerk ook gebruikt voor dorpsevenementen, waaronder Passion in de Polder in maart 2026. [Parochie](https://www.rkkerktzand.nl/algemeen/) · [Gemeente Schagen](https://www.schagen.nl/erfgoedlijst) · [Bisdom Haarlem-Amsterdam](https://www.bisdomhaarlem-amsterdam.nl/pdf/sk201309.pdf#page=6) · [Laatste reguliere mis](https://www.rodi.nl/schagen/nieuws/427326/de-allerlaatste-mis-in-t-zand) · [Dorpsnieuws](https://www.tzand.info/wonen-en-leven/kerken/)

## Model

- `onze-lieve-vrouw-visitatiekerk-t-zand.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt het schip vanuit de Keinsmerweg naar het koor op 43° vanaf RD-Oost. De RD-oorsprong ligt op (112430, 539039) en het referentiemaaiveld ligt op NAP +0,74 m.
- `onze-lieve-vrouw-visitatiekerk-t-zand.json` bevat de plaatsing, elf terreinmonsters rond de kerk en het te vervangen BAG-pand `0476100000003265`. De geveltoren, het zijportaal en de achterbouw vallen onder dit pand. De naastgelegen parochiebouw is het afzonderlijke BAG-pand `0476100000005899`.
- `onze-lieve-vrouw-visitatiekerk-t-zand-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 34,77 × 19,18 × 25,51 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-onze-lieve-vrouw-visitatiekerk-t-zand.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour met steunberen en gevelreliëf uit de foto's. De AHN-profielen en BAG-3D-dakvlakken bepalen het doorgaande langsdak, het afgeschuinde dakvlak boven de rechte koorsluiting en de lagere achterbouw. De nok van het schip ligt op NAP +15,68 m. De vierkante geveltoren heeft een steile naaldspits met een brede, uitlopende voet. Het AHN heeft enkele gaten boven NAP +22,26 m in de spits en BAG-3D laat daar een afgesneden dakvlak zien. De parochie noemt 26 m voor de volledige toren. Met de fotoverhouding is de punt van de kap geschat op NAP +25,80 m, zonder de dunne bol en kruisbekroning. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0476100000003265) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) · [Parochie](https://www.rkkerktzand.nl/algemeen/)

Uit foto's zijn het verloop van de ingesnoerde spits, de gemetselde schouders op de voorgevel, de galmnissen, de uurwerknissen, de boogramen, de portalen en de steunberen geschat. De lage achterbouw is vanuit luchtfoto's en BAG-3D bepaald. De vensterverdeling is vereenvoudigd waar bomen het zicht beperken. Leien, klokwijzers, glasroeden en de kruisbekroning zijn op deze schaal weggelaten. [Schuine foto's](https://commons.wikimedia.org/wiki/Category:R.K._Kerk_OLV_Visitatie_(%27t_Zand)) · [Kerkfotografie Nederland](https://kerkfotografie.nl/onze-lieve-vrouw-visitatie-het-zand/)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel en referentiefoto's. De ononderbroken dakvlakken, lage achterbouw en naaldspits zijn vanuit de vier richtingen zichtbaar. De mesh vormt één volume met 2.756 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.83688/4.75545/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.83688/4.75545/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 2756 driehoeken zonder steungroepen. De aangrenzende pastorie is afzonderlijk zichtbaar.
