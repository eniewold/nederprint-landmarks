# Sint-Martinuskerk in Schijf

Bakstenen dorpskerk aan de Sint Antoniusstraat 44. Het huidige gebouw kwam in 1939–1940 tot stand naar ontwerp van A.W. en B.P.J. Oomen. De catalogus gebruikt het juiste BAG-pand en volgt voor de datering het parochiegebouwendossier en de bouwhistorische beschrijving. In het BAG staat 1901 als oorspronkelijk bouwjaar. In 2026 onderzocht Burgerinitiatief Schijf het gebruik als dorpshuis. De geometrie volgt de bestaande toestand zoals zichtbaar op de actuele PDOK-luchtfoto. [Parochiegebouwendossier](https://www.parochieschijf.nl/uploads/dokumenten/IPV%20info/Gebouwenplan%20IPV%20Regio%20Rucphen.pdf#page=3) · [BHIC](https://www.bhic.nl/ontdekken/verhalen/de-martinuskerk-in-schijf) · [Erfgoed Roosendaal](https://www.erfgoedroosendaal.nl/htmlpag/glaskunst/diversenfranciscusparochie5kerken.pdf#page=34) · [Burgerinitiatief Schijf](https://burgerinitiatiefschijf.nl/)

## Modelbestanden

- `sint-martinuskerk-schijf.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as volgt de lengterichting van schip naar koor op 90,62° vanaf RD-Oost. De oorsprong is RD (97502, 390169) op NAP +13,42 m.
- `sint-martinuskerk-schijf.json` bevat de plaatsing, zeven grondmonsters en het ene te vervangen BAG-pand `0840100000276795`. De constructies aan de oostzijde vallen binnen dezelfde pandgrens.
- `sint-martinuskerk-schijf-1-1000.stl` is hetzelfde gesloten volume op 1:1000, met een vlakke grondzijde op Z = 0 mm.

Genereer de bestanden vanuit deze repository met `node scripts/generate-sint-martinuskerk-schijf.mjs`. De optie `--scale 2000` maakt een STL op 1:2000.

## Bronnen en keuzes

De voetafdruk van kerk, vleugels, toren en ronde absis komt uit BAG en de actuele PDOK-luchtfoto. Het AHN en de dakvlakken van 3D BAG bepalen de nok en de goten en ondersteunen de afzonderlijke kappen van de lage dwarsarmen en aanbouwen. Uit AHN volgen de nok van het schip op NAP +27,36 m de gemeten torentop op NAP +48,01 m en de schoorsteentop op NAP +27,52 m. De LoD2.2-variant kapt de hoofdspits af rond NAP +35,42 m. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0840100000276795) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

Uit foto's zijn het verloop van de achtkante spits tussen de AHN-punten, de dakkraag, het portaal, de paren rondboogvensters, de galmnissen en de ronde klokvelden geschat. Ook de overgang van de kleine doopkapel naar haar kap en enkele gevelopeningen in de lage aanbouwen zijn vereenvoudigd. Fijne delen zoals het torenkruis, het metselwerk, wijzers en kozijnen zijn weggelaten. [Schuine foto's](https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Schijf))

## Controle

Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwtegel en met referentiebeelden. De gesloten STL meet 39,38 × 42,97 × 35,09 mm op 1:1000, bevat één volume met 4.960 driehoeken en heeft volgens de 45°-geometriecontrole geen ondervlakken die om steun vragen.

[Controlekaart](http://localhost:3000/kaart/51.49763/4.55924/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.49763/4.55924/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 4960 driehoeken zonder steungroepen.
