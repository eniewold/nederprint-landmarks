# Onze Lieve Vrouw ten Hemelopnemingkerk (Renkum)

De rooms-katholieke Onze Lieve Vrouw ten Hemelopnemingkerk staat aan de Utrechtseweg 153 in Renkum. Joseph Cuypers ontwierp de kerk in 1922-1923 als driebeukige kruisbasiliek zonder toren; op de kruising staat alleen een dakruiter. De kerk is een bedevaartsoord met een processiepark en is sinds 2021 gemeentelijk monument.

In de BAG is de hele kerk één pand, met bouwjaar 1923.

## Bestanden

- `onze-lieve-vrouwe-ten-hemelopnemingkerk-renkum.glb`: één node `building:kerk`, in meters, Y omhoog.
- `onze-lieve-vrouwe-ten-hemelopnemingkerk-renkum.json`: het catalogusitem.
- `onze-lieve-vrouwe-ten-hemelopnemingkerk-renkum-1-1000.stl` en `onze-lieve-vrouwe-ten-hemelopnemingkerk-renkum-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 178844,15, 442860,02, op de as van het schip. Ze ligt op NAP +15,0.

De X-as loopt langs de nok naar het koor, op 98,5 graden in RD (ongeveer noord). De BAG-langsgevels en de AHN-nok lopen daar evenwijdig aan. +Y wijst naar het westen; de voorgevel staat aan de -X-kant, aan de Utrechtseweg.

Het maaiveld ligt volgens het AHN (dtm_05m) rondom de kerk op NAP +14,9 tot +15,4. De catalogus heeft twaalf `groundSamplePoints` op 0,5 tot 0,9 m buiten de gevels, rondom. Ze liggen niet bij de verdiepte kelderingang aan de oostkant van de sacristie (NAP +13,0 tot +13,8). `groundOffsetMetres` is -0,45, zodat de voet even diep in het PDOK-maaiveld staat als bij de andere kerken.

## Onderdelen

- **Schip**:
  - 12 m breed, van de voorgevel tot het koor. Steil leien zadeldak met helling 1,163 (49 graden); de nok ligt op NAP +30,29. Een vlakfit op het AHN over 9,5 m geeft rms 0,04 m aan beide kanten.
  - De goot ligt op NAP +23,3.
  - Lichtbeuk met drie traveeën van 4,0 m. Elke travee heeft een drielichtvenster als nis, met lisenen ertussen.
- **Zijbeuken**: lessenaarsdaken van NAP +20,4 tegen de lichtbeuk naar een goot op NAP +19,1 aan de buitenmuur. Per travee twee lancetten als nis en een steunbeer ertussen. In de voorgevel van elke zijbeuk staat een lancet.
- **Dwarsschip**:
  - Twee traveeën, 25,2 m van gevel tot gevel. Aan elke kant staan twee dwarse zadeldaken met topgevels. De nokken liggen op u = -1,13 en 4,90 en op NAP +26,66, met helling 1,10 (AHN-vlakfit, rms 0,03 tot 0,13 m). De kilgoot ertussen ligt op NAP +23,3 en de goten op NAP +23,0.
  - In elke topgevel een drielichtvenster met een hoge middenlancet en een lancet in de top. Lisenen op de hoeken en tussen de gevels.
  - In de zuidmuur van het dwarsschip, naast de zijbeuk, aan beide kanten een zeskantig venster.
- **Dakruiter** op de kruising:
  - Een vierkante voet van 2,0 m tot NAP +31,9 met een lijst.
  - Een achtkante lantaarn van 1,5 m tot NAP +33,4, met de galmgaten als nissen.
  - Een achtkante spits tot NAP +36,6.
- **Koor en apsis**: het koor is 10 m breed, met een zadeldak tot NAP +29,25 (AHN-maximum) in dezelfde helling als het schip. De driezijdige apsis heeft een schild van helling 1,13 vanaf een goot op NAP +22,95 (AHN-vlakfit, rms 0,06 m), met een spitsboogvenster in elke zijde.
- **Voorportaal**: 7,6 m breed, met een zadeldak tot NAP +27,55 in dezelfde helling als het schip (AHN-vlakfit). In de topgevel staan een rondboogingang van 2,4 m, twee lancetten, een beeldnis en twee kleine vensters naast de deur. Op de hoeken staan lisenen.
- **Doopkapel** aan de zuidoosthoek: tienzijdig, met muren tot NAP +17,7 en een tentdak tot NAP +19,7 (AHN-top). Op de BAG-hoekpunten staan de zijden 36 graden uit elkaar. Drie kleine vensters als nis.
- **Zuidwestportaal**: lessenaarsdak van NAP +19,3 naar +18,4 (AHN 18,8), met twee kleine vensters.
- **Portaaltjes bij het dwarsschip**: in de hoek van de oostbeuk en het dwarsschip (BAG) en tegen de westgevel van de noordelijke dwarsgevel (foto 2008, niet in de BAG). Beide hebben een lessenaarsdak tot circa NAP +18,4.
- **Kapel naast het koor**: tussen het koor en het westelijke dwarsschip, op de BAG-veelhoek. Een schilddak met helling 1,0 vanaf goten op NAP +19,2, oplopend tot NAP +22,8 tegen het dwarsschip (AHN 19,5 tot 22,8).
- **Sacristievleugel** aan de oostkant:
  - Zadeldak met de nok op NAP +22,2, helling 1,0, en goten op NAP +18,55 (AHN-vlakfit). Aan de noordkant een schild met helling 1,3.
  - Op het oostvlak twee dakkapellen met schilddakjes.
  - In de oostgevel twee groepen van drie rondboogvensters, in de noordgevel twee vensters.
  - Een schoorsteen tot NAP +24,5 tussen de sacristie en het koor (AHN 24,4).

## Vervangen panden

- `0274100000000197`: kerk, voorportaal, doopkapel, kapel en sacristie.

De buurpanden ten zuidwesten (`0274100000000988` en `0274100000020938`, beide uit 1923) raken het model niet en blijven staan.

## Geschat en weggelaten

**Geschat:**

- de dakruiter: verdeling over voet, lantaarn en spits, en de hoogte van de spitspunt. Die komen uit de foto's van 2008 en 2010, geschaald op de voet van 2,0 m. Het AHN raakt de spits tot 35,5 m, de punt zelf niet.
- de vensters, nissen en lisenen: aantal en verdeling uit de foto's van 2006 tot 2010, de hoogtes geschaald op de AHN-goten.
- het zuidwestportaal, de doopkapel en de portaaltjes bij het dwarsschip: vorm uit de foto's, hoogte uit het AHN waar dat ze ziet.
- de dakkapellen op de sacristie: plaats en maat uit de foto's van 2008 en 2010.

**Weggelaten:**

- de opstaande gevelranden en kraagstenen langs de topgevels, het beeld in de nis, de kruisen, de dakgoten en de regenpijpen: minder dan 0,9 m of minder dan 0,3 m reliëf.
- de open lantaarn van de dakruiter: de lantaarn is dicht, met de galmgaten als nissen.
- het processiepark met de kapel, de begraafplaats en het parochiehuis: aparte objecten.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (27 naar 26 gebouwen).
- De voet van de kerk ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,45, max 0,81).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum)>
- Wikidata: <https://www.wikidata.org/wiki/Q2466559>
- OpenStreetMap: <https://www.openstreetmap.org/way/297612445>
- Reliwiki, met foto's van 2007, 2008 en 2010: <https://reliwiki.nl/index.php/Renkum,_Utrechtseweg_153_-_O.L._Vrouw_ten_Hemelopneming>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum)>
- Foto's:
  - <https://commons.wikimedia.org/wiki/File:Renkumkerk.JPG>
  - <https://commons.wikimedia.org/wiki/File:Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum).jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0274100000000197>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
