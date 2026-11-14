# PKN Loenen (Loenen)

De Nederlandse Hervormde Kerk (PKN) aan de Beekbergerweg 7 in Loenen (gemeente Apeldoorn) is rijksmonument 8180. De oude dorpskerk met haar westtoren werd in 1831 naar het oosten verlengd. In 1861 kreeg ze twee zijbeuken, waardoor een kruiskerk ontstond (register). De BAG geeft 1861 als bouwjaar.

De vier armen hebben elk een pannen zadeldak met dezelfde nokhoogte, met kilgoten in de kruising. De drie kopgevels (oost, zuid en noord) hebben elk:

- hoeklisenen die boven de gootlijst uitsteken;
- een verhoogde gevelrand;
- een hoog rondboogvenster;
- een oculus in de top.

Aan de westkant staat een vierkante bakstenen toren van drie geledingen met galmgaten en een geknikte, achtzijdige leien naaldspits. Tegen de noordkant van de toren staat een veelhoekig traptorentje onder een leien schild. Ten oosten daarvan ligt een lage aanbouw met een plat dak tegen de noordgevel van het schip.

## Bestanden

- `pkn-loenen.glb`: één node `building:kerk`, meters, Y omhoog.
- `pkn-loenen.json`: catalogusitem.
- `pkn-loenen-1-1000.stl` en `pkn-loenen-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 198173,77, 458993,45, op de kruising van de twee nokken, op NAP +29,0. Volgens het AHN (dtm_05m) loopt het maaiveld van NAP +29,5 aan de westkant naar +28,95 aan de oostkant. De twaalf `groundSamplePoints` liggen 0,8 m buiten de muren:

- voor de toren en het traptorentje;
- langs de zuidgevels;
- voor de drie kopgevels;
- langs de aanbouw.

De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3.

De X-as loopt langs de lange nok naar het oosten: 13,5 graden in RD. De lange BAG-gevels liggen op 13,5 en 103,5 graden, en de nokken in het AHN lopen evenwijdig. +Y wijst naar het noorden.

## Onderdelen

- **Schip en oostarm**: de muren staan 7,73 m uit elkaar (BAG). De westgevel achter de toren staat op 3,06 m van de torenvoet, de oostgevel op 22,18 m. De nok ligt op NAP +39,70: de AHN-maxima langs beide nokken zijn 39,57 tot 39,67 en de snijlijn van de gefitte vlakken ligt op 39,74. Helling 0,96 (AHN-vlakfit 0,963 en 0,955, rms 0,05 m).
- **Dwarsarmen**: 7,86 m breed, van de zuidgevel tot de noordgevel 14,29 m (BAG). De nok ligt op dezelfde hoogte, helling 0,89 (AHN 0,861 tot 0,896).
- **Dakranden**: de goten hebben 0,35 m overstek, een gootlijst van 0,3 m en een onderkant van 45 graden. De kopgevels hebben een gevelrand van 0,4 m die 0,25 m boven de pannen uitsteekt.
- **Hoeklisenen**: 0,9 m breed aan alle zes hoeken van de kopgevels, 0,2 m voor beide muren, tot 0,5 m boven de goot.
- **Toren**: de onderste geleding is 3,4 bij 3,75 m (BAG) en loopt tot NAP +32,6. Daarboven ligt een versnijding van 0,2 m. De schacht loopt tot NAP +41,05, met een getande lijst van 0,15 m.
- **Spits**: ze begint met een geknikte voet die 0,35 m overstekt (dakrand in het AHN 41,5 tot 42,1). Op NAP +43,0 gaat ze over in een achtzijdige naald tot NAP +49,6. De AHN-piek is 47,26, op 0,3 m naast de as.
- **Traptorentje**: een veelhoek uit de BAG-contour, met muren tot NAP +36,0. Het leien schild loopt tegen de toren op tot NAP +39,0 (AHN 38,9).
- **Aanbouw**: 5,7 bij 3,5 m (BAG), met een plat dak dat van NAP +32,95 naar +32,4 afloopt naar het noorden (AHN-vlakfit, rms 0,01 m).
- **Vensters, deuren en oculi** (blinde nissen van 0,3 tot 0,45 m):
  - Kopgevels: een rondboogvenster van 1,3 m (NAP +31,2 tot +34,8) en een oculus van 0,9 m in elke kopgevel.
  - Oostarm: de rondboogdeur met bovenlicht in de noordmuur, een venster in de zuidmuur.
  - Dwarsarmen: vensters in de oostmuren en in de westmuur van de zuidarm.
  - Schip: in de zuidmuur de zuidelijke ingang en een venster; in de noordmuur, boven de aanbouw, een rondboogvenster en een klein venster.
  - Aanbouw: een rondboogvenster in de westmuur; in de noordmuur twee vensters met een deur ertussen.
  - Toren: het rondboogportaal en het spitsboogvenster aan de westkant, en twee rondboognissen als galmgaten op de west-, noord- en zuidkant.

## Vervangen panden

- `0200100000700586`: kerk, toren, traptorentje en aanbouw.

Het naaste buurpand, een bijgebouw uit 2002 (`0200100000919567`), ligt ongeveer 12 m ten westen van de toren. Het raakt het model niet.

## Geschat en weggelaten

**Geschat** (uit de RCE-foto's van 2014 en 2017 en de Commons-foto's van 2011 tot 2017):

- de hoogtes van de torenversnijding, de lijst en de knik in de spits;
- de spitstop: het AHN treft de naald maar met een paar punten;
- de goothoogte van het traptorentje;
- de plaats en maat van vensters, deuren en oculi.

De oostmuur van de toren zit in het schip. Daarom is de torenbreedte langs de as (3,4 m) geschat uit de dakrand in het AHN.

**Weggelaten:**

- de haan, de bol en het kruis op de spits;
- de wijzerplaten;
- de getande lijst onder de spits als losse tanden: hij is gemodelleerd als doorlopende lijst;
- de schoorsteen op de noordelijke kopgevel;
- de luifel boven de bank aan de toren;
- de witte boeiboord van de aanbouw;
- de natuurstenen afdekkingen van de lisenen.

Deze onderdelen zijn kleiner dan 0,9 m of hebben minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (16 naar 15 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,60 m boven de voet (min 0,34, max 0,86).

## Bronnen

- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/8180>
- Wikidata: <https://www.wikidata.org/wiki/Q17613413>
- Foto's: <https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Loenen)>, onder meer RCE 20141272, 20141279 tot 20141281, 20424254, 20424257, 20424258, 20424260 en 20424261
- OpenStreetMap: <https://www.openstreetmap.org/way/51024645>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000700586>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
