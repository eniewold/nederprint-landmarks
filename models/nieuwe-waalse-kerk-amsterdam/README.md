# Nieuwe Waalse Kerk in Amsterdam

Voormalige zaalkerk aan Keizersgracht 676. A.N. Godefroy ontwierp het oorspronkelijke gebouw uit 1854–1856 en de herbouw na de brand van 1861. De huidige hoofdvorm dateert uit 1862. Het gebouw is rijksmonument 518336 en huisvest het Museum of Illusions. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/518336) · [Museum of Illusions Amsterdam](https://museumofillusions.nl/contact/)

## Model

- `nieuwe-waalse-kerk-amsterdam.glb` gebruikt meters, Y omhoog en de node `building:kerk`. De lokale +X-as wijst van de Keizersgracht naar de achtertuin onder −102,75° vanaf RD-Oost. De RD-oorsprong ligt op (121390, 486272) en het referentiemaaiveld ligt op NAP +0,76 m.
- `nieuwe-waalse-kerk-amsterdam.json` bevat de plaatsing, twaalf terreinmonsters rond de kerk en het te vervangen BAG-pand `0363100012179330`, inclusief de achtertoegang. De grachtenpanden aan weerszijden hebben eigen BAG-nummers.
- `nieuwe-waalse-kerk-amsterdam-1-1000.stl` is uit hetzelfde gesloten volume geëxporteerd. De STL meet 30,02 × 15,01 × 23,55 mm op 1:1000 en begint op Z = 0 mm.

Maak de bestanden opnieuw met `node scripts/generate-nieuwe-waalse-kerk-amsterdam.mjs` vanuit de hoofdmap van deze repository. Optioneel kan `--scale 2000` een STL op 1:2000 genereren.

## Bronnen en keuzes

De voet volgt de BAG-contour. De stompe kap, de verhoogde lichtkap, het aangrenzende lage dakvolume en de lagere achtertoegang volgen het AHN, BAG-3D en de luchtfoto. De hoofdzaalkap heeft een nok rond NAP +20,15 m en de lichtkap bereikt NAP +22,26 m. De hoogste AHN-cel bij de middelste gevelbekroning ligt op NAP +23,96 m. De terreinmonsters liggen aan de kade en rond de achtergevel. [BAG-3D](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012179330) · [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

De gevelopstand van Godefroy en foto's bepalen de verhoudingen van het middenrisaliet, de rondboogvensters, de pilasters, de cordonlijsten, de klauwstukken en de vijf stenen bekroningen. De ongebruikelijk brede lichtkap is als gesloten dakvolume uitgevoerd met enkele vereenvoudigde dwarsnaden. De neggen van de deuren en vensters, de rustica en het profiel van de lijsten zijn geschat en afgerond voor schaal 1:1000. Glasroeden, kleine consoles, sluitstenen en armaturen zijn vanwege de schaal weggelaten. [Gevelopstand van Godefroy](https://commons.wikimedia.org/wiki/File:A.N._Godefroy_Nieuwe_Waalse_Kerk_front_elevation.jpg) · [Bronfoto’s](https://commons.wikimedia.org/wiki/Category:Nieuwe_Waalse_Kerk,_Amsterdam)

## Controle

Vier schuine weergaven zijn vergeleken met de PDOK-gebouwtegel, de voor- en achtergevelbeelden en de luchtfoto. De mesh vormt één volume met 5.012 driehoeken, een vlakke grondzijde en geen ondervlakken waarvoor de geometriecontrole bij 45° steun rapporteert.

[Controlekaart](http://localhost:3000/kaart/52.36331/4.89377/200/1x1/0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.36331/4.89377/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 5012 driehoeken zonder steungroepen.
