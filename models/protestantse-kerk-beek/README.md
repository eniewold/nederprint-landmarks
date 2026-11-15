# Protestantse Kerk Beek (Beek)

Protestantse kerk aan de Raadhuisstraat 28 in Beek (Limburg), rijksmonument 8757. Het kerkje is in 1837 voltooid naar een ontwerp van Hans Konings; naast de kerk ligt een kleine begraafplaats. Het is een bakstenen zaalkerkje van drie traveeën met een driezijdige sluiting aan de noordoostkant. Het register noemt de pilasterachtige gevelgeleding en de dakruiter boven de voorgevel.

Het leien zadeldak loopt boven de sluiting in drie schilden af. De voorgevel staat aan de straat (zuidwest) en heeft hoekpilasters, twee lisenen, een ingang in een natuurstenen omlijsting met een afdakje, een gevelband op goothoogte en een blinde boog in de top. De dakruiter direct achter de voorgevel heeft een vierkante leien voet, een achtkante open klokkenverdieping, een uitgebogen kroonlijst en een slanke achtkante spits met een klokvormige voet. In de langsgevels staat per travee een rondboogvenster tussen pilasters. De schuine zijden van de sluiting hebben elk een smaller rondboogvenster.

Hoogtes (NAP):
- maaiveld +79,9 m (AHN-DTM rond de kerk 79,7 aan de zuidoostkant tot 80,8 achter de sluiting);
- goot +85,68 m (3D BAG 85,62 tot 85,64);
- nok +90,05 m (3D BAG 90,06; AHN 89,9 tot 90,0);
- dakruiter: leien voet tot +90,65 m, klokkenverdieping +90,6 tot +91,85 m, kroonlijst tot +92,2 m, spits tot +96,8 m (AHN-maximum).

- Oorsprong RD 183688,745 / 327793,718, midden tussen de langsgevels. De X-as wijst langs de nok naar de sluiting (`xAxis` [0,793205, 0,608955], 37,51° vanaf oost; de BAG-langsgevels lopen op 37,71° en 37,32°). Het modelmaaiveld ligt op NAP +79,9 m en de voet 0,45 m daaronder.
- De elf `groundSamplePoints` liggen 0,8 m buiten beide langsgevels, voor de voorgevel naast de ingang en rond de sluiting.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal volgens de BAG-contour, symmetrisch gemaakt: 12,94 bij 9,2 m, met de driezijdige sluiting tot 15,5 m lang; de kopse zijde is 4,7 m breed;
  - zadeldak van 43,5° met de nok midden boven de zaal;
  - boven de sluiting drie schilden vanaf dezelfde goot: het kopse vlak onder 54,2° en de schuine vlakken onder 49° (3D BAG);
  - goot rondom langs de zijgevels en de sluiting, 0,3 m uit de muur, met een onderkant onder 45°;
  - pilasters van 0,9 m breed en 0,2 m uit de muur: om de voorste hoeken, tussen de drie traveeën van 4,31 m en bij de sluiting;
  - op de voorgevel twee lisenen op 1,6 m uit het midden, een gevelband van 0,25 m over de hele gevel op goothoogte, en een natuurstenen deuromlijsting van 2,1 m met een afdakje van 2,2 m;
  - dakruiter op 1,6 m achter de voorgevel: vierkante voet van 1,6 m, achtkante klokkenverdieping van 1,7 m, een kroonlijst die onder 45° uitbuigt tot 2,1 m, en een achtkante spits die van 2,1 m naar 1,4 m insnoert en daarna recht naar de top loopt.
- Gevelreliëf als blinde nissen van 0,2 tot 0,35 m diep, met een plafond dat onder 45° de muur in loopt:
  - langsgevels: per travee een rondboogvenster van 1,3 m breed, 0,9 tot 4,1 m boven het maaiveld;
  - sluiting: in elke schuine zijde een venster van 1,0 m; de kopse zijde is dicht (preekstoel);
  - voorgevel: de deur van 1,4 m en de blinde boog van 2,4 m in de top;
  - klokkenverdieping: een galmgat van 0,4 m in elke zijde van het achtkant.

Geschat uit foto's en aannames:
- de dakruiter: breedtes en de verdeling van de hoogtes van de Commons-foto's van voren en opzij, met een schaal op de gevelbreedte en de hoogte van de gevel tussen goot en nok. Het hart en de top komen uit het AHN;
- de vensters (breedte, borst- en kruinhoogte), de deur met omlijsting en afdakje, de blinde boog en de plaats van de lisenen: van schuine foto's. Van de achterkant zijn geen buitenfoto's bekend; de vensters in de sluiting komen van de interieurfoto naar het oosten;
- de pilasters en lisenen zijn 0,9 m breed en 0,2 m diep in plaats van circa 0,3 tot 0,6 m breed en 0,1 m diep, zodat ze op 1:1000 printen;
- alle rondboogvensters en de blinde boog hebben in het model een spitse top van 45°, zodat de nissen zonder steun printen.

Weggelaten:
- de bol, het kruis en de windhaan op de spits; ze zitten in het AHN-maximum van de top (los kleiner dan 0,9 m);
- de groene windveren langs de voorgevel, het makelaartje op de achterkant van de nok en de lantaarn bij de ingang (kleiner dan 0,9 m);
- de schoorsteen op het dak: die staat alleen op een oude RCE-foto en niet op de nieuwe foto's;
- de muur, het hek en de begraafplaats rond de kerk.

- Printbestanden: `protestantse-kerk-beek-1-100.stl` en `protestantse-kerk-beek-1-1000.stl`.
- BAG-pand: 0888100000008112.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (39 tegen 40 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,30 tot 1,08 m boven de voet (mediaan 0,53).
- [Controle op de kaart](http://localhost:3000/kaart/50.93913/5.79532/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Protestantse_Kerk_(Beek)): bouwjaar, ontwerper, opbouw en dakruiter;
  - [Rijksmonumentenregister 8757](https://monumentenregister.cultureelerfgoed.nl/monumenten/8757);
  - foto's op Wikimedia Commons: [voorgevel en zijgevel](https://commons.wikimedia.org/wiki/File:Beek_(Limburg)-Hervormde_Kerk_(1).JPG), [voorgevel vanaf de straat](https://commons.wikimedia.org/wiki/File:Beek_(Limburg)-Hervormde_Kerk_(2).JPG), [RCE-foto van de voorgevel](https://commons.wikimedia.org/wiki/File:Exterieur_-_Beek_-_20028962_-_RCE.jpg), [RCE-overzicht](https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT,_VOORGEVEL,_RECHTER_ZIJGEVEL_-_Beek_-_20284233_-_RCE.jpg) en [interieur naar het oosten](https://commons.wikimedia.org/wiki/File:Interieur_naar_het_oosten_-_Beek_-_20028965_-_RCE.jpg);
  - [OpenStreetMap](https://www.openstreetmap.org/way/275339358);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000008112);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto.
