# Sint-Vituskerk (Tersoal)

De Sint-Vituskerk (Fitustsjerke) staat midden op het kerkhof van Tersoal (gemeente Súdwest-Fryslân). Het is een protestantse (PKN) kerk; de BAG noemt 1838 als bouwjaar.

Het is een zaalkerk met een driezijdig gesloten oosteinde. Het zadeldak loopt met drie steile schilden over de sluiting door. De vensters zijn spitsbogen: twee in elke langsgevel en een groot venster in beide schuine zijden van de sluiting; de oostzijde is blind. Aan de westkant staat een vierkante toren met een terugliggende band, een zadeldak met de nok langs de as tussen twee tuitgevels, pinakels op de hoeken en de toppen, en de ingang in de westgevel.

## Bestanden

- `sint-vitus-tersoal.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-vitus-tersoal.json`: catalogusitem.
- `sint-vitus-tersoal-1-1000.stl` en `sint-vitus-tersoal-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 178382,68, 565355,42: tegen de oostgevel van de toren (de westgevel van het schip), in de as, op het maaiveld op NAP +1,45. Volgens het AHN ligt het maaiveld langs het schip op NAP +1,4 tot 1,6; aan de westkant van de toren loopt het af tot NAP +0,9.

De X-as loopt langs de as naar het oosten, naar de sluiting: -0,4 graden in RD. De nok van het schip in de 3D BAG loopt op -0,39 graden, de langsmuren van het BAG-pand op -0,6 en +0,2, de torengevels op -0,63. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG): 7,5 m breed en 11,85 m lang tot de sluiting; de schuine zijden lopen onder 32,5 graden naar de oostgevel van 3,6 m.
- **Zadeldak** als planvergelijkingen uit de 3D BAG (LoD2.2) en het AHN:
  - nok op NAP +11,85 (3D BAG 11,74 tot 11,87);
  - helling 1,4 (54,5 graden, AHN aan beide zijden), dus de goot op NAP +6,61 (3D BAG 6,5 tot 6,9);
  - schilden over de sluiting: de schuine zijden 1,75, de oostzijde 1,9 (AHN 1,9 tot 2,0; 3D BAG 1,63 en 1,74). Ze komen met de langsvlakken in één punt op de nok samen.
- **Gootlijst**: een overstek van 0,3 m langs de langsgevels en de sluiting, met een kraag onder 45 graden.
- **Toren** (BAG): 5,4 bij 5,5 m.
  - onderste geleding tot een terugliggende band op NAP +9,8, daarboven 0,15 m in aan de noord-, zuid- en westzijde;
  - zadeldak met de nok langs de as op NAP +21,65 (3D BAG 21,69) en helling 1,68 (59 graden). De nok ligt 0,3 m noordelijk van het midden (AHN en 3D BAG), dus de noordgoot ligt op NAP +17,8 en de zuidgoot op NAP +16,7 (3D BAG 17,7 tot 17,9 en 16,3 tot 16,6);
  - tuitgevels aan de oost- en westzijde;
  - zes pinakels: op de vier hoeken op de goot en op de top van beide tuitgevels, tot NAP +22,65.
- **Vensters, galmgaten en deur als blinde nissen** van 0,3 tot 0,4 m diep, met een spitse top van 45 graden:
  - twee vensters van 1,5 m in elke langsgevel van het schip en een venster van 1,9 m in beide schuine zijden van de sluiting;
  - galmgaten van 1,0 m: twee in de oostgevel van de toren, één in de noord-, zuid- en westgevel;
  - een venstertje van 0,6 m in beide tuitgevels;
  - de deur van 1,3 m in de westgevel van de toren.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de band op de toren en de inspringing van 0,15 m, uit foto's van de zuidgevel;
- de plaats, maat en hoogte van de vensters, galmgaten, deur en gevelvenstertjes;
- de pinakels zijn in het echt circa 0,6 m; in het model 0,9 m in het vierkant, zodat ze printbaar blijven;
- de overstek en de kraag van de gootlijst.

**Weggelaten:**

- de windwijzers, de makelaar, de wijzerplaat op de noordgevel, de schietgaten in de toren en de regenpijpen: kleiner dan 0,9 m;
- de opstaande rand van de tuitgevels boven het dakvlak: minder dan 0,3 m;
- de rondbogen van de galmgaten en de deur staan als spitse nissen in het model. Een ronde nis zou een overhang geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 41 tegen 42 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,24 tot 0,66 m boven de voet, mediaan 0,56. `groundOffsetMetres` staat op -0,3. De maaiveldpunten liggen langs beide langsgevels van het schip, voor de sluiting en langs de oostelijke helft van de toren; niet aan de westkant, waar het pad afloopt.

## Bronnen

- Foto's op Wikimedia Commons ([categorie Hervormde kerk, Tersoal](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Tersoal)):
  - Exterieur naar het noord-westen (RCE 20207896)
  - Overzicht noordoostgevel met kerktoren en kerkhof (RCE 20345811)
  - Fitustsjerke (Tersoal), Tersoal, Fitustsjerke en 2023 Tersoal, Sint-Fitustsjerke
- [OpenStreetMap way 292996415](https://www.openstreetmap.org/way/292996415)
- BAG-pand 0055100000254879 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000254879)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
