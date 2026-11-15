# Protestantse kerk (Eijsden)

Voormalige hervormde kerk aan de Wilhelminastraat 1 in Eijsden, op de hoek met de Diepstraat (gemeente Eijsden-Margraten, Limburg), rijksmonument 499028. Kleine zaalkerk van baksteen en hardsteen, in 1906 gebouwd naar een ontwerp van J.M. Odinot, met neogotische spitsboogvensters: een eenbeukig schip van drie traveeën met lisenen onder een zadeldak in Maasdekking, en aan de straatkant (west) een vierkante toren die in de voorgevel staat, met de ingang onder de toren, een kroonlijst op een rondboogfries, galmgaten, wijzerplaten en een leien tentdak met vier dakkapelletjes. Naast de toren ligt een smal voorportaal met aan weerszijden een lessenaarsdakje en een rond venster. OSM en de BAG noemen 1910 als bouwjaar; Wikipedia en het monumentenregister 1906 (eerste steen).

Hoogtes (NAP):
- maaiveld +56,5 m voor de toren tot +57,0 m achter de oostgevel; modelmaaiveld +56,5 m;
- schip: goot +60,91 m (3D BAG 60,82–60,93), nok +64,65 m (3D BAG 64,67; AHN 64,5–64,8), dakhelling 48,5°;
- voorportaal: lessenaarsdakjes in de helling van het schip, 0,25 m lager (AHN 61,2–61,9);
- toren: kroonlijst +67,7 m (AHN vlak over 3,5 m), tentdak tot +71,4 m (AHN-DSM 70,9 op 0,3 m van de top, zonder windvaan).

- Oorsprong RD 177348,020 / 309506,559, in de nok van het schip. De X-as wijst langs de nok van de toren (west) naar de oostgevel (`xAxis` [0,992224, -0,124467], -7,15° vanaf oost; de BAG-langsgevels lopen op -7,1 en -7,2° en de 3D BAG-dakvlakken staan haaks daarop), Y naar het noorden. Het modelmaaiveld ligt op NAP +56,5 m, de vlakke onderkant 0,45 m daaronder.
- `groundOffsetMetres` -0,45 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de toren, het voorportaal, beide langsgevels en de oostgevel (AHN-DTM +56,5 tot +57,0 m). Met -0,3 lag de voet in de export maar 0,38 m (mediaan) onder het PDOK-maaiveld binnen de muren.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip van 6,62 m breed en 9,61 m lang onder één zadeldak, met goten op een kraag van 45° en topgevels met een afdekking 0,35 m boven het dak;
  - lisenen van 0,7 m breed tussen de drie traveeën en blokken op de vier hoeken van het schip tot 0,5 m boven de goot;
  - voorportaal van 5,8 m breed en 1,6 m diep naast de toren, met lessenaarsdakjes en een afdekking op de voorgevel;
  - toren van 3,0 bij 3,0 m met een kroonlijst op een kraag van 45°, een tentdak met een knik aan de voet en een dakkapelletje van 0,9 m op elk dakvlak.
- Gevelreliëf als blinde nissen van 0,3 m diep (spitsboog met een top van 60°, plafond onder 45°):
  - schip: één spitsboogvenster per travee aan beide kanten;
  - toren: deur met spitsboogbovenlicht in de voorgevel, galmgaten aan de voor-, noord- en zuidkant;
  - voorportaal: twee ronde vensters in de voorgevel.

Geschat uit foto's en aannames:
- de vorm van het tentdak (knik aan de voet) en de maten van de dakkapelletjes: van foto's van de west-, noordwest- en zuidwestkant (Commons 2010, 2017–2021); de top zelf is in het AHN te smal voor een exacte hoogte;
- de hoogte en breedte van deur, galmgaten en vensters, de plaats van de lisenen en de ronde vensters: geschaald op dezelfde foto's;
- de oostgevel: er is geen foto van; aangenomen als gesloten topgevel met afdekking, zonder vensters;
- de toren staat 0,08 m uit de as van het schip volgens de BAG; in het model staat hij op de as.

Weggelaten:
- de windvaan, de wijzerplaten, het rondboogfries onder de kroonlijst, de banden van gele baksteen en de hardstenen plint (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de dakgoten en regenpijpen van het voorportaal.

- Printbestanden: `protestantse-kerk-eijsden-1-1000.stl` en `protestantse-kerk-eijsden-1-100.stl`.
- BAG-pand: 0905100000011699 (kerk, voorportaal en toren in één pand). Het pand ten zuiden (0905100000008076, 1996) staat 1,3 m verder en raakt het model niet.
- Controle:
  - de printcontrole op 1:1000 met ondersteuning van 45° (`supportedSolid`) voegt minder dan 3 % volume toe, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (55 tegen 56 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had een blok als toren zonder tentdak;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,53 m boven de voet (min 0,44, max 0,99).
- [Controle op de kaart](http://localhost:3000/kaart/50.77505/5.70401/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Protestantse_Kerk_(Eijsden)): bouwjaar, architect, opbouw;
  - [Rijksmonumentenregister 499028](https://monumentenregister.cultureelerfgoed.nl/monumenten/499028): tentdak met dakkapelletjes, rondboogfries, ronde vensters naast de toren, lisenen;
  - foto's op Wikimedia Commons ([Eijsden Hervormde kerk 1](https://commons.wikimedia.org/wiki/File:Eijsden_Hervormde_kerk_1.jpg) tot 4, [Eijsden-Wilhelminastraat 1](https://commons.wikimedia.org/wiki/File:Eijsden-Wilhelminastraat_1_(1).JPG) (1) tot (4), [Kerkgebouw na renovatie in 2015](https://commons.wikimedia.org/wiki/File:Kerkgebouw_na_renovatie_in_2015.jpg));
  - [OpenStreetMap](https://www.openstreetmap.org/way/274774762);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011699): dakvlakken en hellingen van het schip, kroonlijsthoogte van de toren;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
