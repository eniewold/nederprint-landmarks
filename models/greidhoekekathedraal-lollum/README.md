# Greidhoekekathedraal (Lollum)

Voormalige gereformeerde kerk aan de Waaksenserwei in Lollum (Súdwest-Fryslân), gebouwd in 1915. In de streek heet hij de Greidhoekekathedraal. Het is een recht gesloten kruiskerk met een voorportaal en een ongelede toren die terzijde staat. De kerk is buiten gebruik en wordt verbouwd. Hij is geen rijksmonument.

De kerk is van donkere baksteen met banden van rode steen. Vier gelijke armen hebben zadeldaken van 45 graden, die elkaar in de viering kruisen. Elke arm eindigt in een topgevel met een groot rondboogvenster. De toren staat tegen de zuidoosthoek. Hij heeft op elke zijde een wimberg en op de hoeken blokken, en daarboven een vierzijdige leien naaldspits. Om de kerk staan platte aanbouwen.

## Bestanden

- `greidhoekekathedraal-lollum.glb`: één node `building:kerk`, meters, Y omhoog.
- `greidhoekekathedraal-lollum.json`: catalogusitem.
- `greidhoekekathedraal-lollum-1-1000.stl` en `greidhoekekathedraal-lollum-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 164652,45, 570903,5. Dat is de viering, waar de vier nokken elkaar kruisen, op maaiveld NAP +0,35.

De X-as loopt langs de oost-westarm naar de voorgevel met het portaal: 19,5 graden in RD, gemeten aan de vier nokken in de 3D BAG. +Y wijst naar het noordnoordwesten.

Het maaiveld loopt af van de straat aan de oostkant (AHN NAP +0,7 tot 1,0) naar de tuin aan de westkant (−0,15). Daarom staan de `groundSamplePoints` voor de oost-, noord- en zuidgevel, en niet in de lagere westtuin. Met `groundOffsetMetres` −0,4 blijft ook de westkant in het maaiveld.

## Onderdelen

- **Kruis** uit de BAG-contour:
  - een oost-westarm van x = −7,3 tot 11,1, 10,4 m breed;
  - een noord-zuidarm (het transept) van y = −9,85 tot 10,05, 10,3 m breed.
- **Zadeldaken** als planvergelijkingen. De vlakfits in het AHN-DSM geven een helling van 0,94 tot 1,02 (rms 0,03 tot 0,06 m). In het model is dat 45 graden, met de nok op NAP +13,28 en de goot op NAP +8,08. Waar de daken elkaar snijden, ontstaan de kilgoten van de viering.
- **Hoekpijlers** van 0,9 × 0,9 m aan de voet van elke topgevel, tot NAP +9,2.
- **Ingangsportaal** voor de voorgevel, 2,3 × 4,6 m: een zadeldak met de nok op NAP +5,8 en de goten op NAP +3,6.
- **Toren**, 3,2 × 3,2 m:
  - de romp loopt tot de kroonlijst op NAP +17,7;
  - op elke zijde staat een wimberg van 2,0 m breed tot NAP +19,0;
  - op de hoeken staan blokken van 0,9 m tot NAP +18,9;
  - de vierzijdige naaldspits heeft een voet van 2,7 m en loopt tot NAP +26,8 (AHN-top 26,5 op een pixel van 0,5 m).
- **Platte aanbouwen** (3D BAG en AHN):
  - west (zalen) tot NAP +4,85;
  - noordwest tot NAP +3,95;
  - noordoost tot NAP +4,87;
  - zuidoost, tussen het transept en de toren, tot NAP +4,2.
- **Vensters en deuren als blinde nissen** van 0,35 m met een top van 45 graden (rondbogen en rechte lateien benaderd):
  - in de voorgevel het grote venster met de roos (5,0 m breed) en twee vensterparen;
  - in het portaal de rondboogdeur;
  - in de zuid- en noordgevel een groot venster van vijf lichten met twee lage vensterparen;
  - in de westgevel drie lancetten als één nis;
  - in de toren op elke zijde de galmgaten en een rond uurwerkveld, op de oost- en zuidzijde een hoog venster, onderin de oostzijde een deur;
  - in de aanbouwen de vensters en de deur die op foto's te zien zijn.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de torenromp, de wimbergen en de spitsvoet. Die komen uit foto-verhoudingen tegen de nok van de voorgevel; het AHN ziet alleen de spits.
- de portaalgoot, en de maten en plaatsen van de vensters, uit foto's. Gekoppelde smalle vensters zijn samengenomen tot één nis van minstens 0,9 m.
- de noordgevel van het transept: daarvan is geen foto gevonden. Hij is gelijk aangenomen aan de zuidgevel.

**Weggelaten:**

- de verhoogde gevelafdekkingen, de schuine leien lijst langs de voorgevel, de galmborden, de regenpijpen en het windvaankruis: kleiner dan 0,9 m;
- het schuurtje vóór de zuidgevel: dat hoort bij het buurpand.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand (19 tegen 20 gebouwen). Het PDOK-maaiveld binnen de muren ligt 0,30 tot 1,05 m boven de voet, mediaan 0,58.

De PDOK-reconstructie heeft geen toren. Het enige pand onder het model is het kerkpand. De buurpanden aan de noord- en zuidkant steken niet in het model.

## Bronnen

- [Gereformeerde kerken: ‘Greidhoekekathedraal’ Lollum wordt verbouwd](https://gereformeerdekerken.info/2026/02/12/greidhoekekathedraal-lollum-wordt-verbouwd/)
- [Monumenten in Nederland: Fryslân (DBNL)](https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0103.php)
- Foto's op Wikimedia Commons:
  - [Lollum, grifformearde tsjerke.jpg](https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke.jpg)
  - [Lollum, grifformearde tsjerke 1.jpg](https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke_1.jpg)
  - [Lollum, grifformearde tsjerke, tagong.jpg](https://commons.wikimedia.org/wiki/File:Lollum,_grifformearde_tsjerke,_tagong.jpg)
  - de reeks Religieus Erfgoed uit 1991 en 1997
- [OpenStreetMap way 293013487](https://www.openstreetmap.org/way/293013487)
- BAG-pand 0710100000152393 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000152393)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
