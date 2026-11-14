# Sint-Martinuskerk (Pannerden)

De rooms-katholieke Sint-Martinuskerk staat aan de Kerkstraat in Pannerden (gemeente Zevenaar). Het is een neogotische driebeukige basiliek van A. Tepe uit 1877-1878. In de toren zit de oude romaanse toren van tufsteen (van voor 1300), die later met baksteen is beklampt. De naaldspits ging in 1944 verloren en is vervangen door een tentdak. De kerk is in 2021 aan de eredienst onttrokken.

In de BAG is de hele kerk één pand, met bouwjaar 1878.

## Bestanden

- `sint-martinus-kerk-pannerden.glb`: één node `building:kerk`, in meters, Y omhoog.
- `sint-martinus-kerk-pannerden.json`: het catalogusitem.
- `sint-martinus-kerk-pannerden-1-1000.stl` en `sint-martinus-kerk-pannerden-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 199786, 433561, midden in het schip. Ze ligt op NAP +13,5.

De X-as loopt langs de nok naar de apsis, op -5,0 graden in RD. De BAG-langsgevels en de AHN-nok lopen daar evenwijdig aan. +Y wijst naar het noorden; de toren staat aan de -X-kant.

Het maaiveld ligt volgens het AHN (dtm_05m) rondom de kerk op NAP +13,3 tot +13,7. De catalogus heeft twaalf `groundSamplePoints` op 0,6 tot 0,9 m buiten de gevels, rondom. `groundOffsetMetres` is -0,3.

## Onderdelen

- **Schip met lichtbeuk**:
  - 8,5 m breed, van de toren tot de apsis. Steil leien zadeldak met helling 1,59 (58 graden); de nok ligt op NAP +30,55. Een vlakfit op het AHN over 22 m geeft rms 0,24 en 0,29 m.
  - Het dakvlak komt 0,6 m binnen de muur uit op NAP +24,7. Daar ligt een vlakke goot op de muurkroon (NAP +24,6; AHN 24,3 tot 24,7).
  - Twee kleine dakkapellen per dakvlak, laag op het dak, 1,2 m breed met een zadeldakje tot NAP +26,9.
  - Zeven spitsboogvensters per zijde in de lichtbeuk, als nis.
- **Apsis**: vijfzijdig, met een schild van helling 1,30 vanaf een goot op NAP +24,75 (AHN-vlakfit op het oostvlak). De nok van het schip eindigt daardoor op u = 12,6. Steunberen op de hoeken en een hoog spitsboogvenster in elke zijde.
- **Zijbeuken**: lessenaarsdaken van NAP +22,0 tegen de lichtbeuk naar een goot op NAP +20,0 (helling 0,58; AHN-vlakfit, rms 0,31 en 0,10 m). Zes traveeën met spitsboogvensters als nis en steunberen ertussen.
- **Hoekkapellen** tussen de zijbeuken en de apsis: muren tot de zijbeukgoot, een afgeschuinde buitenhoek (BAG) en een steil tentdak tot NAP +23,4 (AHN-top 23,1 tot 23,5).
- **Sacristie** aan de noordkant: zadeldak met topgevels, nok op NAP +22,0 en goten op NAP +18,2 (helling 1,55; AHN-vlakfit). Op het noordvlak een dakkapel tot NAP +20,3; het AHN ziet die als een verhoging van 1,3 m. Aan de oostkant een veelhoekige uitbouw met muren tot NAP +17,0 en een tentdakje tot NAP +19,9.
- **Zuidportaal**: leien lessenaarsdak met schilden opzij, van NAP +17,9 tegen de zijbeuk naar een goot op NAP +15,5. De deur is een nis.
- **Westkapel** aan de zuidkant van de toren: een dwars zadeldak met de nok in de lengte van de toren op NAP +21,3, helling 1,4, goten op NAP +17,6. Op de zuidgevel staat een schoorsteen tot NAP +22,8. In de westgevel een deur en een venster.
- **Toren**:
  - 5,64 m in het vierkant (BAG). Muren tot NAP +32,8, met een kraag tot de goot op NAP +33,1 (AHN 33,1 tot 33,5 op de rand).
  - Tentdak van 44 graden tot NAP +36,0. De AHN-vlakfit geeft helling 0,87 tot 0,91; de AHN-top van 36,6 is het kruis.
  - In de westgevel een spitsboogportaal. Op de west- en noordgevel twee blinde lancetten met een venster ertussen. Op de west-, noord- en zuidgevel twee blinde bogen. Op alle zijden een galmgat en een wijzerplaat als nis.
- **Traptorentje**: achtkant, 2,1 m over de vlakken, in de hoek tussen de toren en de noordbeuk (BAG-veelhoek). De romp gaat tot NAP +27,0, de achtzijdige spits tot NAP +30,5 (AHN-top 30,4).

## Vervangen panden

- `0196100000335585`: kerk, toren, kapellen, sacristie en portaal.

De buurpanden ten noordwesten (`0196100000353402`) en ten zuiden (`0299100000467920`) zijn laag: in het AHN tot NAP +22,4 en +21,7. Ze raken het model niet en blijven staan.

## Geschat en weggelaten

**Geschat:**

- de geledingen en openingen van de toren: hoogtes en breedtes uit de foto van 2015 (westgevel), geschaald op de AHN-hoogte van de goot.
- de dakkapellen op het schip: plaats uit de luchtfoto, maat en hoogte uit de foto's van 2011 en 2015.
- de travee-indeling, de vensters en de steunberen: aantal en maat uit schuine foto's.
- het dak van het portaal en het tentdakje van de sacristie-uitbouw: vorm uit de foto's, hoogte uit het AHN.
- de schoorsteen op de westkapel: alleen op de foto; het AHN ziet hem niet. Hij is 0,9 m in het vierkant, grover dan in het echt.

**Weggelaten:**

- het maaswerk, de boogfriezen, de kruisen en de pinakels op de hoekkapellen en de dakkapellen: kleiner dan 0,9 m of minder dan 0,3 m reliëf.
- de dakgoten, regenpijpen en de lantaarns op het plein.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (41 naar 40 gebouwen).
- De voet van de kerk ligt mediaan 0,69 m onder het PDOK-maaiveld (min 0,46, max 0,87).

## Bronnen

- OpenStreetMap: <https://www.openstreetmap.org/way/281400192>
- Archimon: <https://archimon.nl/gelderland/pannerdenmartinus.html>
- Monumenten in Nederland, Gelderland: <https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0172.php>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Pannerden)>
- Foto's:
  - <https://commons.wikimedia.org/wiki/File:Martinuskerk_Pannerden.JPG>
  - <https://commons.wikimedia.org/wiki/File:Pannerden,_de_Rooms_Katholieke_Sint_Martinuskerk_GM0196wikinr9_foto4_2015-08-20_10.37.jpg>
  - <https://commons.wikimedia.org/wiki/File:Pannerden,_kerk_foto4_2011-02-09_10.32.jpg>
  - <https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_01.JPG>
  - <https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_02.JPG>
  - <https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_03.JPG>
  - <https://commons.wikimedia.org/wiki/File:Pannerden,_de_Martinuskerk_GM0196-wiki9_in_dorpszicht_IMG_3567_2020-03-24_09.43.jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0196100000335585>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
