# Doopsgezinde Kerk (Winterswijk)

De Doopsgezinde Kerk (Vermaning) aan de Torenstraat 4 in Winterswijk is een schuilkerk uit 1711 (stichtingssteen in de gevel). Omdat er nog geen godsdienstvrijheid was, kreeg de kerk het uiterlijk van een pakhuis, met een vluchtdeur. Het is een bakstenen zaal op een bijna vierkante plattegrond onder een steil tentdak met één top en een haan. De muren hebben geprofileerde bakstenen waterlijsten en rondbogige vensters. De kerk is rijksmonument 39059 en vormt samen met een laag aanbouwtje één BAG-pand (bouwjaar 1700).

## Bestanden

- `doopsgezinde-kerk-winterswijk.glb`: één node `building:kerk`, meters, Y omhoog.
- `doopsgezinde-kerk-winterswijk.json`: catalogusitem.
- `doopsgezinde-kerk-winterswijk-1-1000.stl` en `doopsgezinde-kerk-winterswijk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in de zaal, op RD 246545,10, 443454,89 en NAP +35,65. Volgens het AHN (dtm_05m) ligt het maaiveld op NAP +35,55 tot +35,65 langs de straatgevel, op +35,88 op het voorplein en op +35,8 tot +36,3 in de tuin en de steeg. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De tien `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- drie langs de straatgevel;
- twee langs de steeg;
- twee achter de achtergevel;
- drie op het voorplein, voor de ingang en voor de zuidpijler.

De X-as loopt langs de langsgevels: -38,09 graden in RD (naar het zuidoosten), de richting van de BAG-gevels. +X wijst naar de gepleisterde voorgevel, -Y naar de Torenstraat.

## Onderdelen

- **Zaal**: 10,87 bij 8,36 m (BAG).
- **Tentdak**: één top midden boven de zaal op NAP +51,60. De 3D BAG geeft +51,5 tot +51,8, het AHN 51,3 op de top.
  - De goot ligt rondom op NAP +42,60: het gemiddelde van de vier dakvlakken uit een vlakfit op het AHN-DSM, op de muurlijn 42,2 tot 43,1.
  - Daarmee is de helling 65,1 graden boven de langsgevels (AHN 65,4 tot 65,6, 3D BAG 65,2 tot 65,5) en 58,9 graden boven de kopgevels (AHN 57,9 tot 59,4, 3D BAG 58,1 tot 59,1).
- **Dakoverstek**: 0,3 m, met een kraag onder 45 graden terug naar de muur. Het AHN legt de dakrand 0,3 tot 0,4 m buiten de BAG-gevels.
- **Waterlijst**: rondom op circa 4 m, 0,25 m uitspringend met boven- en onderkant onder 45 graden.
- **Hoekpijlers van de achtergevel**: 0,75 m diep en 0,67 tot 0,89 m breed (BAG), tot 6,2 m, elk met een lessenaarskapje onder 45 graden dat tegen de dakrand aanloopt (foto RCE 20215370).
- **Zuidpijler**: de straatgevel loopt onder de waterlijst 0,88 m door voor de voorgevel (BAG 1,04 m breed), tot 3,9 m met een afdekking die naar de gevel oploopt.
- **Aanbouwtje voor de oosthoek**: BAG-deel van 3,9 bij 3,3 m onder een zadeldak met de nok langs de zaal op NAP +39,27 (3D BAG; AHN 39,1 tot 39,2), hellingen 34 graden en goten op 2,5 m.
- **Vensters en deuren**: blinde nissen met een spitse bovenkant van 45 graden; zo zijn de rondbogen benaderd.
  - Voorgevel: de ingang met bovenlicht in het midden (1,4 m breed, tot 3,7 m) en twee vensters boven de waterlijst (1,0 m, 4,4 tot 6,1 m).
  - Achtergevel: twee vensters van dezelfde maat tussen de pijlers.
  - Straatgevel: blind, met drie dichtgezette rondboogvensters die als boogomtrek in het metselwerk te zien zijn; als nis van 0,3 m.
  - Zijgevel aan de steeg: de vluchtdeur (1,1 m, tot 2,4 m).

## Vervangen panden

- `0294100000397761`: kerk en aanbouwtje.

Het buurpand aan de steeg (`0294100000393766`) ligt circa 1 m van de noordoostgevel en 0,4 m van het aanbouwtje en raakt het model niet.

## Geschat en weggelaten

**Geschat:**

- De maten en plaatsen van de vensters, de deuren en de dichtgezette vensters, de hoogte van de waterlijst en de hoogte van de pijlers: uit foto's van 1958, 2009 en 2023.
- De plaats van de vluchtdeur aan de steeg: alleen een foto van dichtbij.
- De goothoogte: in het AHN liggen de goten van de noordoost- en zuidoostzijde tot 0,9 m lager dan die van de straat- en achterzijde. Het model houdt één goothoogte aan, met de top op het midden van de muren; de gemeten top ligt 0,25 m naar zuidwest en noordwest verschoven.

**Weggelaten:**

- de haan en de makelaar op de top: dunner dan 0,9 m;
- de pleisterplint langs de straat, de hoekblokken van de voorgevel, de klossenlijst onder de goot en de muurankers: minder dan 0,3 m reliëf;
- het kleine kelderraampje in de plint: kleiner dan 0,9 m;
- de tuinmuur langs de straat: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt.
- De voet ligt binnen de muren mediaan 0,66 m onder het PDOK-maaiveld (min 0,38, max 1,03).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Winterswijk,_Torenstraat_3_-_Doopsgezinde_Kerk>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/39059>
- Wikimedia Commons (foto's, alleen als referentie): <https://commons.wikimedia.org/wiki/Category:Schuilkerk_(Winterswijk)>
- OpenStreetMap: <https://www.openstreetmap.org/way/275450594>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0294100000397761>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
