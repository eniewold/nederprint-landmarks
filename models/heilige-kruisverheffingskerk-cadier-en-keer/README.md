# Heilige-Kruisverheffingskerk (Cadier en Keer)

Rooms-katholieke kerk aan de Kerkstraat 86 in Cadier en Keer (Eijsden-Margraten, Limburg), aan het centrale plein van het oude dorp. De bakstenen zaalkerk met één transeptarm is in 1957-1958 gebouwd naar een ontwerp van Jean Huysmans, ter vervanging van een bouwvallig geworden voorganger; de transeptarm was de kinderkapel en is nu dagkapel. Naast de kerk staat los de romaanse toren van de vorige kerk: onderbouw van breuksteen uit de 12e eeuw, bovenbouw van mergel uit de 16e eeuw en een ingesnoerde naaldspits met leien. De toren is rijksmonument 34656; de kerk zelf niet. (De BAG noemt bouwjaar 1900 voor de kerk; dat is een plaatsvervangende waarde.)

De kerk heeft één zadeldak met de nok uit het midden. Het westvlak loopt aan de koorkant over de transeptarm door tot ongeveer 3 m boven het maaiveld; het oostvlak daalt aan de pastoriezijde tot een lage oostmuur, zodat binnen een zijbeuk wordt gesuggereerd. Boven het koor en de transeptarm is het dak 'opengebroken': het westvlak loopt daar hoger door tot een koornok, met daarachter een korte lessenaar naar het oosten en een lichtbeuk met vensters boven het doorlopende oostvlak. De koorgevel is daardoor een gebroken topgevel met op het hoogste deel een klokkenschacht met een open boog (clocherarcade). De noordgevel aan het plein heeft drie hoge keperboogvensters boven een plat tochtportaal.

Hoogtes (NAP):
- maaiveld +132,9 m (AHN-DTM 132,5 aan de zuid- en oostkant tot 133,1 aan de noordkant);
- schip: nok +146,31 m op 2,33 m west van de oorsprong; westvlak 29,5° met goot +142,84 m, oostvlak 33,2° met goot +137,8 m (DSM-fit, rms 3 cm; 3D BAG 29,7° en 33,3°);
- koor en transeptarm: koornok +148,9 m, lessenaar naar de lichtbeuk 30,7°, lichtbeuk van +142,0 tot +147,7 m; westgoot van de transeptarm +135,9 m;
- klokkenschacht +153,0 m (AHN 152,5 tot 153,1), open boog van +149,8 tot +152,05 m;
- tochtportaal +136,35 m (3D BAG);
- toren: muren tot +147,25 m, lijst tot +147,5 m, spits tot +157,1 m.

- Oorsprong RD 181933,0 / 315365,0, midden in het schip op het modelmaaiveld (NAP +132,9 m), 2,33 m oost van de nok. De X-as wijst langs de nok naar het noorden, naar de voorgevel (`xAxis` [0,12626, 0,992], 7,25° oost van noord; uit de BAG-oostmuur, de DSM-nokken lopen er binnen 0,02° evenwijdig aan), Y naar het westen.
- De vlakke onderkant ligt 0,3 m onder het modelmaaiveld.
- De twaalf `groundSamplePoints` liggen 0,75 tot 0,85 m buiten de noordgevel en het portaal, de westgevel, de transeptarm, de koorgevel en de oostgevel, op het maaiveld van NAP +132,5 tot +133,1 m.
- Onderdelen:
  - `building:kerk` (één gesloten solid, genus 1 door de open boog):
    - schip van 34,2 bij 19,1 m onder het zadeldak met de nok uit het midden;
    - transeptarm van 10,2 bij 12,3 m aan de westkant van het koor onder het doorlopende westvlak;
    - opengebroken koordak met koornok, lessenaar en lichtbeuk naar het oosten; aan de noordkant een driehoekig geveldeel boven het dak van het schip;
    - klokkenschacht van 1,15 bij 3,65 m op de koorgevel met een open spitsboog van 1,25 m breed;
    - plat tochtportaal van 2,4 bij 4,3 m midden voor de noordgevel.
  - `building:toren` (één gesloten solid): toren van 4,47 bij 4,31 m, lijst met een onderkant van 45°, uitgezwenkte vierkante voet van de spits en achtkante naald.
- Gevelreliëf als blinde nissen van 0,4 m diep met een keperboog (spitse bovenkant van 45°):
  - westgevel van het schip: zeven hoge vensters van 1,6 m breed, één per travee van 3,45 m;
  - oostgevel: negen lage vensters onder de goot;
  - noordgevel: drie hoge vensters boven het portaal (de middelste hoger) en de portaaldeur;
  - koorgevel: zes smalle vensters in de transeptarm die met het dak meelopen, drie in de sacristie aan de oostkant;
  - lichtbeuk: vier vensters naar het oosten;
  - noordgevel van de transeptarm: deur en twee vensters;
  - toren: een galmgat per zijde onder de lijst, de ingang in de westzijde en de raampartij in de oostzijde.

Geschat uit foto's en aannames:
- de hoogte van de spits: het DSM heeft in de naald gaten (steile leien); de top van NAP +157,1 m volgt uit de randwaarden van het DSM (152,4 m op 1 m en 154,2 m op 0,5 m van de as) en de verhouding spits/romp op de foto's (0,5 tot 0,6 van 15 m); het achtkant van de naald en de vierkante uitzwenking komen van de foto's;
- plaats, aantal en maat van alle vensters en deuren: van de Commons-foto's van de west-, noord- en zuidkant; de vensters van de oostgevel, de lichtbeuk en de noordgevel van de transeptarm volgen de beschrijving op kerkgebouwen-in-limburg.nl (er is geen foto van die kanten) en zijn per travee aangenomen;
- de klokkenschacht: breedte en diepte uit het AHN, de boog van de zuidfoto; de boog is spits in plaats van rond, zodat hij zonder steun print.

Weggelaten:
- het kruis op de klokkenschacht en het kruis met windvaan op de spits (dunner dan 0,9 m);
- de wijzerplaat en de kleine lichtspleten van de toren, de bakgoten, de lichte daklijsten op de gevels en de stalen spanten;
- de grafkruisen en grafzerken bij de toren en het Heilig Hartbeeld (losse objecten);
- de pastorie (pand 0936100000005731) ten zuidoosten van de kerk: een eigen BAG-pand dat als PDOK-gebouw blijft staan; het raakt het model niet.

- Printbestanden: `heilige-kruisverheffingskerk-cadier-en-keer-1-1000.stl` en `heilige-kruisverheffingskerk-cadier-en-keer-1-100.stl` (kerk en toren als twee losse delen).
- BAG-panden: 0936100000005732 (kerk met transeptarm en portaal) en 0936100000005734 (toren).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult per onderdeel minder dan 3 % bij;
  - beide PDOK-panden verdwijnen met de landmarkmodellen aan (29 tegen 31 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,55 m boven de voet (min 0,29, max 0,81).
- [Controle op de kaart](http://localhost:3000/kaart/50.82752/5.76937/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Heilige-Kruisverheffingskerk_(Cadier_en_Keer)): bouwgeschiedenis, architect en de toren;
  - [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/view.jsp?content=511): beschrijving van het exterieur (opengebroken koordak, gebroken koorgevel met clocherarcade, vensters per gevel, ingesnoerde naaldspits);
  - [Reliwiki](https://www.reliwiki.nl/index.php/Cadier_en_Keer,_Kerkstraat_86_-_Kruisverheffing) en het [rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/34656);
  - [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Heilige-Kruisverheffingskerk_(Cadier_en_Keer)): foto's van de noordgevel, de westkant met de toren en de koorgevel vanaf het kerkhof;
  - [OpenStreetMap](https://www.openstreetmap.org/way/277125306);
  - de 3D BAG ([kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005732), [toren](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005734)), de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
