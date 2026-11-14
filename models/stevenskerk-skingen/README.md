# Stevenskerk (Skingen)

Protestantse kerk in Skingen (Schingen, gemeente Waadhoeke). Architect F. Foppes Brouwer ontwierp haar en ze is in 1877 gebouwd op de fundamenten van een oudere kerk. Ze staat op de terp. Het is een bakstenen zaalkerk met een vijfzijdige oostsluiting en een westtoren die half uit de westgevel naar voren steekt. De kerk is geen monument. Kerk en toren vormen één BAG-pand. Ligging en hoofdvorm komen uit de BAG, de 3D BAG (LoD2.2), het AHN en de luchtfoto:

- maaiveld circa NAP +1,5 m (AHN-DTM 1,4 tot 1,7 langs de gevels, top van de terp);
- schip: goot NAP +8,5 m, nok NAP +12,09 m (3D BAG 12,08), dakhelling 40° (AHN 0,84 per m aan beide kanten, 3D BAG 38,5 tot 40°);
- toren: kroonlijst NAP +17,15 m (plateau in het DSM), top van de spits NAP +26,2 m (DSM 26,3 in één pixel).

- Oorsprong RD 170419,09 / 579544,56 op de as van het schip. De X-as wijst naar het oosten langs de nok (`xAxis` [0,979223, 0,202787], 11,7° vanaf oost). Die richting komt uit de BAG-langsgevels en de nok in het AHN. De voet ligt 0,5 m onder het modelmaaiveld en `groundOffsetMetres` is -0,4. De `groundSamplePoints` liggen 0,7 tot 0,8 m buiten beide langsgevels, de oostsluiting, de westgevel en de toren.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 18,2 × 8,56 m onder een zadeldak van 40°;
  - oostsluiting als halve tienhoek (vijf zijden) met de straal van het schip, onder een schild van vijf vlakken met dezelfde helling;
  - lisenen op de hoeken van het schip, op elke hoek van de sluiting en westelijk van de vensters in beide langsgevels;
  - bakgoten op een kraag van 45° langs het schip en de sluiting;
  - westgevel met een afgedekte topgevel, hoekschouders boven de goot en een lijst op gootniveau;
  - westtoren van 3,6 × 3,6 m met hoeklisenen in de onderste geleding, lijsten op NAP +8,0 en +13,4 m en een kroonlijst die 0,45 m uitsteekt met een onderkant van 45°;
  - ingesnoerde spits: een vierkante voet op de kroonlijst die insnoert tot een achtkant, met daarboven een achtkante naald.
- Gevelreliëf als blinde nissen van 0,2 tot 0,45 m diep, met een spitse top van 50° of een plafond van 45°:
  - langsgevels: westelijk een blinde spitsboognis en daarnaast drie spitsboogvensters;
  - oostsluiting: grote vensters in de eerste en de laatste zijde en hoge blinde nissen in de drie zijden daartussen;
  - westgevel: een venster aan weerszijden van de toren;
  - toren: de westdeur met bovenlicht, een venster in de middelste geleding, wijzerplaten op de west-, zuid- en noordzijde en een galmgat in elke zijde van de bovenste geleding.

Geschat met foto's en aannames:

- de hoogtes van de lijsten, de vensters, de wijzerplaten en de galmgaten in de toren (geschaald op de goot en de kroonlijst uit het AHN);
- de vorm van de ingesnoerde voet en de dikte van de naald (AHN-DSM rond de spits en foto's);
- de maten en de plaats van de vensters, nissen en lisenen (foto's van het westen, zuiden, zuidwesten en zuidoosten);
- de noordgevel, die gelijk is genomen aan de zuidgevel;
- de verdeling van vensters en blinde nissen over de zijden van de sluiting.

Weggelaten:

- de bol, de haan en het kruis op de spits;
- het luikje in de naald;
- de windvaan op het koordak;
- de gedenksteen en het fronton boven de westdeur;
- de klossen onder de goten, de consoles op de lisenen, de regenpijpen en de plint;
- de grafstenen en het hek rond het kerkhof.

Die zijn alle kleiner dan 0,9 m of vlak. De losse consistoriekamer ten zuidwesten van de kerk is een ander BAG-pand en hoort niet bij dit model.

- Printbestanden: `stevenskerk-skingen-1-100.stl` en `stevenskerk-skingen-1-1000.stl`.
- BAG-pand: 0083100000005786 (kerk en toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan;
  - het PDOK-maaiveld ligt binnen de muren 0,51 tot 0,68 m boven de voet (mediaan 0,59).
- [Controle op de kaart](http://localhost:3000/kaart/53.20232/5.61795/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Skingen,_Buorren_29_-_Stevenskerk);
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Stevenstsjerke,_Skingen), waaronder die van het westen en het zuiden uit 1989;
  - [OpenStreetMap](https://www.openstreetmap.org/way/302099578);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0083100000005786);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
