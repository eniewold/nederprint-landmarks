# Gereformeerde Kerk (Spijk)

Voormalige gereformeerde kerk aan Hoofdweg Zuid 5 in Spijk (gemeente Eemsdelta, Groningen), Reliwiki 01203, geen monumentstatus. Niet te verwarren met Spijk in Gelderland (`gerardus-majellakerk-spijk`). De kerk is in 1905 gebouwd naar een ontwerp van Ytzen van der Veen, onder invloed van de Zuiderkerk in Groningen van zijn leermeester Tjeerd Kuipers. Het is een zaalkerk op een T-vormige plattegrond met een asymmetrisch front. Op 24 januari 2016 was de laatste dienst; sinds 2021 is het gebouw dorpshuis.

Een smalle voorbouw met de ingang staat met zijn topgevel naar de straat (west). Links in die gevel staat de toren. Haaks daarachter ligt de eigenlijke zaal, met twee topgevels naar het noorden en het zuiden. Aan de oostkant sluit het latere verenigingsgebouw aan; dat is een eigen BAG-pand (0010100000018588) en staat niet in het model.

Hoogtes (NAP):
- maaiveld +1,2 m (AHN-DTM 1,13 tot 1,31 rond de kerk, 1,0 aan de oostkant);
- goot van voorbouw en zaal +8,0 m;
- nok van de voorbouw +14,8 m (AHN-DSM 14,6 tot 14,8), nok van de zaal +14,85 m (AHN 14,7 tot 14,9);
- topstuk van de voorgevel +15,4 m, van de zuidgevel van de zaal +15,6 m, van de noordgevel +15,1 m;
- platte uitbouw op het oostdakvlak +10,85 m;
- toren tot +20,2 m (AHN 20,0 tot 20,5), spits tot +22,6 m (AHN max 22,3).

- Oorsprong RD 251443 / 601276, op de lijn van de westgevel van de zaal in de as van de voorbouw. De X-as wijst langs de nok van de voorbouw naar het oosten (`xAxis` [0,989016, -0,147809], -8,5° vanaf oost, uit de BAG-gevels en de dakvlakken van de 3D BAG). De voorgevel staat naar -X. Het modelmaaiveld ligt op NAP +1,2 m en de voet 0,5 m daaronder. De twaalf `groundSamplePoints` liggen 0,6 tot 1 m buiten de voorgevel, de zijgevels van de voorbouw en de topgevels van de zaal.
- Onderdelen (één gesloten solid, `building:kerk`):
  - voorbouw van 10,85 bij 10,97 m onder een zadeldak van 51°; de nok loopt door tot de nok van de zaal, met kilgoten;
  - zaal van 12 bij 19,37 m onder een zadeldak van 48,7° met topgevels naar noord en zuid;
  - toren van 2,7 m in het vierkant in de noordwesthoek van de voorbouw, met een kroonlijst van 0,2 m op een kraag van 45° en een vierzijdige spits met een uitzwenkende voet;
  - getrapte voorgevel: topstuk van 1,85 m breed op de top en twee trapblokken van 0,9 m op de zuidelijke helling;
  - topstukken van 1,6 m op beide topgevels van de zaal en hoekpijlers van 0,9 m tot NAP +9,5 m op de vier hoeken;
  - platte uitbouw op het oostdakvlak van de zaal (6,1 m breed) en een lage strook tot de BAG-grens;
  - steunberen van 0,47 m breed en 0,7 m diep langs de zijgevels van de voorbouw en op de hoeken van de zaal, tot NAP +5,0 m met een afzat van 45°.
- Gevelreliëf als blinde nissen van 0,3 m; rondboogvensters hebben een punt onder 45° en alle nissen een plafond dat onder 45° de muur in loopt:
  - voorgevel: rondboogdeur van 1,8 m, vier rechte vensters onder, drie lancetten in het midden, gekoppelde vensters links in de toren en rechts, een venstertje in het topstuk;
  - toren: een rondboognis boven het gekoppelde venster en galmgaten (twee gekoppeld, als één nis) aan alle vier de kanten;
  - zijgevels van de voorbouw: per travee tussen de steunberen twee rondboogvensters;
  - zuidgevel van de zaal: vijf lancetten, het middelste het hoogst, en onder twee paren rondboogvensters, een deur en een los venster;
  - noordgevel van de zaal: drie lancetten;
  - westgevels van de zaal naast de voorbouw: één hoog rondboogvenster.

Geschat uit foto's en aannames:
- de maten en hoogtes van de deur, de vensters, de galmgaten en het topstuk in de voorgevel. Ze komen uit foto's recht van voren, geschaald op de BAG-breedte, met de goot en de toren uit het AHN als ijkpunten;
- de vensters in de zuidgevel van de zaal (foto van het zuiden, geschaald op de BAG-breedte);
- de vensters in de noordgevel van de voorbouw, gelijk aan de zuidgevel aangenomen, en de drie lancetten en het topstuk in de noordgevel van de zaal. Van de noord- en oostkant zijn geen foto's gevonden;
- de vorm van de spits (foto's) en de hoogte van de punt; het AHN ziet de punt niet;
- de hoogte van de hoekpijlers van de zaal.

Weggelaten:
- de wijzerplaten, de hoekpinakels op de toren en de pinakeltjes op de topstukken (kleiner dan 0,9 m), de windvaan en de makelaar op de spits;
- de witte strekken en banden en de lisenen langs de bovengevels (minder dan 0,3 m reliëf);
- het verenigingsgebouw aan de oostkant (eigen BAG-pand).

- Printbestanden: `gereformeerde-kerk-spijk-1-100.stl` en `gereformeerde-kerk-spijk-1-1000.stl`.
- BAG-pand: 0010100000018587 (voorbouw, toren en zaal).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (29 tegen 30 PDOK-gebouwen in de uitsnede); het aansluitende verenigingsgebouw blijft staan;
  - het PDOK-maaiveld ligt binnen de muren 0,38 tot 0,88 m boven de voet van het model (mediaan 0,74).
- [Controle op de kaart](http://localhost:3000/kaart/53.38907/6.83681/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Spijk,_Hoofdweg_Zuid_5_-_Gereformeerde_Kerk_(1905_-_2016)) (gegevens, geschiedenis en foto's van de voorgevel en de zuidkant);
  - [OpenStreetMap](https://www.openstreetmap.org/way/48351251);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000018587);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
