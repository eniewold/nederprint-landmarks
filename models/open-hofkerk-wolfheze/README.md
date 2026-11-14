# Open Hofkerk (Wolfheze)

De Open Hofkerk staat aan de Lawijckerhof 6 in Wolfheze, gemeente Renkum. De gereformeerde kerk werd in 1925 in gebruik genomen; de architect was H. Gazenbeek uit Oosterbeek. Later was het de kerk van de Samen-Op-Weg-gemeente en daarna van de PKN. Het is geen monument. Eind 2017 ging de kerk dicht. Schipper Bosch verbouwde haar daarna tot vier woningen en behield daarbij de kapvorm en het metselwerk. De lage aanbouw tegen de zuidgevel en dorpshuis De Burcht zijn bij die verbouwing gesloopt.

De kerk heeft een kruisvormige plattegrond met vier gelijke, steile zadeldaken en vier topgevels met lage goten. Op de kruising staat een dakruiter, en in de noordwesthoek staat een losse klokkentoren met een leien piramidedak.

## Bestanden

- `open-hofkerk-wolfheze.glb`: één node `building:kerk`, meters, Y omhoog.
- `open-hofkerk-wolfheze.json`: catalogusitem.
- `open-hofkerk-wolfheze-1-1000.stl` en `open-hofkerk-wolfheze-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de kruising van de twee nokken, op RD 182875,90, 446042,02 en NAP +31,65. Volgens het AHN (dtm_05m) ligt het maaiveld rondom op NAP +31,5 tot +31,9.

De X-as loopt langs de dwarsarm, 14,3 graden in RD (oost-noordoost). Dat is de richting van de BAG-gevels en van de nok van de dwarsarm in het AHN en de 3D BAG. +Y wijst langs de hoofdarm naar de ingangsgevel (noord-noordwest).

De voet loopt 0,35 m onder de oorsprong door en `groundOffsetMetres` is -0,5. Met -0,25 lag de voet in de export maar 0,31 m onder het PDOK-maaiveld; nu ligt hij mediaan 0,56 m eronder. De dertien `groundSamplePoints` liggen 0,8 tot 0,9 m buiten de gevels:

- drie voor de ingangsgevel;
- vier langs de oostgevel en drie langs de westgevel;
- drie voor de zuidgevel, naast de bergingen van 2024.

## Onderdelen

- **Kruisarmen**: beide 10,76 m breed. De hoofdarm loopt van de zuidgevel tot de ingangsgevel en is 18,0 m lang. De dwarsarm is 15,46 m lang. Beide armen hebben een zadeldak met helling 1,41 (54,7 graden; 3D BAG 1,40 tot 1,41, AHN 1,36 tot 1,42). De nokken liggen op NAP +42,3 (AHN 42,1 tot 42,3, 3D BAG 42,35) en de goten aan de gevel op +34,7 (3D BAG 34,8), met 0,3 m overstek en een onderkant van 45 graden.
- **Hoekaanbouwen**: de vier hoeken tussen de kruisarmen zijn bij de verbouwing tot woningen volgebouwd, tot de rechthoek van het BAG-pand van 2024. Ze zijn gemodelleerd als platte blokken van 2,8 m hoog, net onder de goten. In het AHN4 van 2022 liggen die hoeken nog open.
- **Dakruiter** op de kruising: een vierkante schacht van 1,2 m met een klokvormige voet van 2 m breed en een vierzijdige naaldspits tot 15,0 m boven het maaiveld (NAP +46,65). Het AHN meet tot 14,2 m.
- **Klokkentoren** in de noordwesthoek: een vierkante voet van 1,8 m tot 3,3 m en een geknikte dakvoet van 2,4 m, met daarboven een leien piramidedak tot 9,5 m. Hij staat los van de kerkgevels, maar raakt de hoekaanbouw.
- **Ingang** in de noordgevel: een omlijsting van 4,16 m breed die 0,24 m voor de gevel staat (BAG) en tot 3,0 m reikt, met een witte luifel van 5 m breed en 0,6 m diep met een onderkant van 45 graden.
- **Vensters en deuren**, als blinde nissen van 0,35 m:
  - In elke topgevel de groep hoge vensters: een middenvenster tot 8,7 m tussen twee lagere zijvensters, samen 2 m breed.
  - Links en rechts daarvan de drie smalle lage vensters, als één nis van 1,4 m.
  - In de ingangsgevel de deur onder de luifel.

## Vervangen panden

- `0274100000000578`: de hele kerk met de hoekaanbouwen.

De vier bergingen van 2024 tegen de zuidgevel en de nieuwe woningen op de plek van De Burcht blijven eigen PDOK-panden. In de controle-export staan ze als gewone lage panden naast het model.

## Geschat en weggelaten

**Geschat:**

- De hoogte van de hoekaanbouwen. Alleen hun plattegrond staat in de BAG van 2024 en op de luchtfoto; het AHN is van voor de verbouwing.
- De naaldspits van de dakruiter en het dak van de klokkentoren: het AHN ziet de spits en het steile leien vlak niet goed. Ze komen uit foto's van 1961 tot circa 2018 (Reliwiki en het beeldkwaliteitsplan).
- De plaats en maten van de vensters, de deur en de luifel, uit dezelfde foto's. De zuidgevel zat tot de verbouwing achter de aanbouw. De vensters daar en de gevels van de hoekaanbouwen zijn niet op foto's gevonden; de zuidgevel heeft dezelfde vensters als de zij-topgevels gekregen en de hoekaanbouwen hebben geen vensters.
- Of de klokkentoren onder het dak een dichte voet of een open klokkenstoel heeft: op de foto's gaat dat deel schuil achter struiken. Hij is gemodelleerd als dichte voet.

**Weggelaten:**

- de galmgaten van de dakruiter: als nis zou de schacht te dun worden om te dragen;
- de witte boeiboorden langs de topgevels en de plint;
- het kruis op de klokkentoren en de bol en windwijzer op de dakruiter;
- de dakramen van de verbouwing, die vlak in het dak liggen;
- de dakkapel op de gesloopte zuidaanbouw.

Al deze onderdelen zijn kleiner dan 0,9 m of hebben minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft binnen 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (61 naar 60 gebouwen).
- De voet ligt binnen de muren mediaan 0,56 m onder het PDOK-maaiveld (min 0,54, max 0,64).

## Bronnen

- Reliwiki, Wolfheze, Lawijckerhof 6 - Open Hof (Burchtkerk) (1925 - 2017): geschiedenis, architect, verbouwing en foto's: <https://reliwiki.nl/index.php/Wolfheze,_Lawijckerhof_6_-_Open_Hof_(Burchtkerk)_(1925_-_2017)>
- Stedenbouwkundig plan en beeldkwaliteit Lawijckerhof 6 (oktober 2020), met foto's van alle gevels en de dakruiter: <https://www.ruimtelijkeplannen.nl/documents/NL.IMRO.0274.bp0203wh-va02/b_NL.IMRO.0274.bp0203wh-va02_tb7.pdf>
- OpenStreetMap: <https://www.openstreetmap.org/way/297590645>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0274100000000578>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
