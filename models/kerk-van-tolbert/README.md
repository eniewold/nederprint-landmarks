# Kerk van Tolbert (Tolbert)

Middeleeuwse dorpskerk in Tolbert (gemeente Westerkwartier), rijksmonument 23985. Sinds 1977 is de kerk van de Stichting Oude Groninger Kerken. Het rechthoekige koor is het oudste deel, uit het begin van de 13e eeuw. De westtoren is enkele decennia jonger; rond 1600 is hij verhoogd en kreeg hij het zadeldak. Het schip is daarna tussen toren en koor gebouwd en is breder en hoger dan het koor. De kerk staat op het hoogste punt van het dorp, op een verhoogd kerkhof.

Het zadeldak van de toren loopt in de lengterichting van de kerk, met topgevels naar west en oost. Dat blijkt uit het AHN, de 3D BAG en de luchtfoto. Op schuine foto's vanuit het zuidoosten lijkt het andersom.

Hoogtes (NAP):
- maaiveld +5,92 m bij de oostgevel en naast de toren (AHN-DTM). Langs het schip ligt het maaiveld op 6,2 tot 6,4 m, voor de westgevel van de toren op 5,3 tot 5,5 m;
- schip: goot +13,57 m, nok +19,75 m (AHN-DSM 19,65 tot 19,8);
- koor: goot +12,38 m, nok +17,9 m (AHN 17,8 tot 17,9);
- toren: goot +30,7 m, nok +35,7 m (AHN 35,5 tot 35,6; 3D BAG 35,9). De pinakels reiken tot +36,65 m.

- Oorsprong RD 220140,26 / 576622,45, midden op de grens van toren en schip. De X-as wijst langs de nok naar het oosten (`xAxis` [0,980168, 0,198171], 11,43° vanaf oost, uit de BAG-gevels; de nokken in het AHN lopen evenwijdig). De toren staat naar -X. Het modelmaaiveld ligt op NAP +5,92 m en de voet 0,45 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,75 tot 0,9 m buiten de flanken van de toren, de langsgevels van schip en koor en de oostgevel. Voor de westgevel van de toren staan bewust geen punten: het pad daar ligt 0,5 tot 0,6 m lager, en dan zou de hele kerk wegzakken.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 16,1 bij 9,37 m onder een zadeldak van 53°;
  - koor van 10,7 bij 8,36 m onder een zadeldak van 53°, met een rechte oostgevel;
  - overstekken met goot van 0,25 m langs de langsgevels van schip en koor, met een onderkant van 45°;
  - steunbeer van 1,33 m breed en 0,9 m diep midden tegen de oostgevel, met een afzaat onder 45°;
  - toren van 5,9 bij 6,05 m onder een zadeldak van 59°;
  - topgevels die 0,3 m boven het torendak uitsteken, met op elke gevel drie pinakels van 0,9 m (top en beide voeten).
- Gevelreliëf als blinde nissen van 0,3 tot 0,4 m. Rondbogen hebben een punt onder 45°, spitsbogen schouders op 1,5 keer de halve breedte; de plafonds lopen onder 45° de muur in:
  - toren: galmgaten van 1,5 m (NAP +21,3 tot +24,9 m) aan alle vier de kanten, en de rondboogdeur van 1,1 m in de westgevel;
  - schip: twee rondboogvensters van 1,3 m per langsgevel;
  - koor zuid: twee spitsboogvensters van 1,6 m;
  - koor noord: drie smalle rondboogvensters van 0,9 m (het middelste is dichtgezet);
  - oostgevel: een deur van 1,0 m, twee dichtgezette rondboogvensters van 0,8 m naast de steunbeer en drie klimmende rondboognissen van 0,8 m in de geveltop.

Geschat uit foto's en aannames:
- de hoogtes van de galmgaten, geschaald op de goot en de nok van de toren op de RCE-foto van de zuidgevel;
- de plaats en maten van de vensters in de langsgevels (schuine foto's). Aan de zuidkant van het schip staat een treurbeuk voor het tweede venster; dat is gespiegeld van de noordgevel overgenomen;
- de maten van de deur, de vensters, de nissen en de steunbeer in de oostgevel (foto recht van voren, 113 px/m op de BAG-breedte). De diepte van de steunbeer (0,9 m) is geschat;
- de noordhelling van het koordak: in het AHN zit daar een boomkruin, dus het dak is symmetrisch met de zuidhelling aangenomen;
- de pinakels: in werkelijkheid circa 0,5 m breed, hier 0,9 m;
- de deur in de westgevel van de toren, van een oude RCE-foto.

Weggelaten:
- de muurankers en wijzerplaten op de toren, de knielers langs de topgevels, de windvaan, het daklicht in het koordak en de spleet in de oostgevel (minder dan 0,9 m of minder dan 0,3 m reliëf);
- de dichtgezette priesteringangen in de koormuren (vlak in de gevel);
- de grafzerken en de muur rond het kerkhof (geen gebouw).

- Printbestanden: `kerk-van-tolbert-1-100.stl` en `kerk-van-tolbert-1-1000.stl`.
- BAG-pand: 0022100000004604 (toren, schip en koor).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding 1,0000), ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (49 tegen 50 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,10 tot 0,86 m boven het modelmaaiveld (mediaan 0,70). De laagste waarde ligt in de toren, waar het terrein naar het westen afloopt. De voet ligt 0,45 m onder het modelmaaiveld, dus ook daar nog 0,55 m in de grond.
- [Controle op de kaart](http://localhost:3000/kaart/53.17235/6.36153/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Tolbert): bouwgeschiedenis, vensters, steunbeer en nissen in de oostgevel;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Tolbert)), waaronder de RCE-opnamen van de zuid-, noord- en oostgevel;
  - [OpenStreetMap](https://www.openstreetmap.org/way/278638971);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0022100000004604);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
