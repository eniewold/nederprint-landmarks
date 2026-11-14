# Petruskerk (Wânswert)

De Petruskerk (Petrustsjerke) staat midden op de terp van Wânswert (gemeente Noardeast-Fryslân), op een ovaal kerkhof met een ringmuur. Het BAG-bouwjaar is 1335; de zadeldaktoren is volgens Wikipedia uit de 16e eeuw en de kerk kreeg in de 18e eeuw een nieuwe kap met een tongewelf. Ze is rijksmonument 15643.

Het is een eenbeukige kerk. Het koor is smaller dan het schip maar ligt onder dezelfde dakvlakken, zodat de koormuren hoger zijn; het sluit met vijf zijden onder schilden. Onder de goot loopt een witte bakgoot. De vensters hebben een spitse boog. Aan de westkant staat een zware toren met een zadeldak tussen topgevels west en oost, met galmgaten, een uurwerk in de oostgevel en de ingang in de westgevel.

## Bestanden

- `petruskerk-wanswert.glb`: één node `building:kerk`, meters, Y omhoog.
- `petruskerk-wanswert.json`: catalogusitem.
- `petruskerk-wanswert-1-1000.stl` en `petruskerk-wanswert-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 185836,0, 590595,9 midden in het schip, op het maaiveld op NAP +4,2. Volgens het AHN ligt het maaiveld rond de kerk op NAP +3,9 (west) tot 4,6 (zuid).

De X-as loopt langs de as naar het koor (oost): -3,8 graden in RD. De zuidmuur van het schip loopt op -3,82 graden, de nok in de 3D BAG op -3,83. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG-pand 1722100000004746): 9,48 m breed (v = -4,90 tot 4,58), van de toren (u = -11,35) tot de sprong naar het koor op u = 5,67 (zuid) en 6,24 (noord).
- **Koor**: 7,7 tot 8,0 m breed (zuidmuur v = -3,91 tot -4,17, noordmuur 3,77 tot 3,81), met een vijfzijdige sluiting uit de BAG tot u = 16,2.
- **Zadeldak** als planvergelijkingen uit de 3D BAG (LoD2.2, rmse 0,05 m) en het AHN:
  - nok op NAP +17,64 langs v = -0,25 (AHN 17,5 tot 17,6), doorlopend over het koor tot u = 12,63;
  - helling 56,1 graden (3D BAG 56,0 en 56,3, AHN 1,47 tot 1,50 per meter), dus goten op NAP +10,7 (zuid) en 10,45 (noord) bij het schip en 11,95 en 11,6 bij het koor;
  - vijf koorschilden van de goot (NAP +11,7, AHN 11,9 op de rand) naar het nokeind.
- **Kroonlijst**: een overstek van 0,3 m langs schip en koor, met een onderkant van 45 graden.
- **Toren** (BAG, AHN): 7,17 bij 8,45 m. Zadeldak met de nok langs de as op v = -0,85 op NAP +29,6 (3D BAG 29,67), zuidvlak 60 graden, noordvlak 58 graden, goten op NAP +23,2 (zuid) en 22,0 (noord). De topgevels west en oost hebben een afdekking van 0,45 m die 0,3 m boven het dak uitsteekt.
- **Vensters, deuren en galmgaten als blinde nissen** met een spitse top van 45 graden:
  - zuidgevel schip: vier vensters van 1,05 m op u = -8,75, -4,95, -1,25 en 2,55, van 2,5 tot 4,9 m boven het maaiveld, en een klein venster van 0,9 m onder het eerste;
  - zuidgevel koor: twee hoge vensters van 1,4 m op u = 6,45 en 9,45, van 2,75 tot 6,1 m;
  - noordgevel: één hoog koorvenster op u = 7,6, twee vensters in het schip en een deur bij de toren;
  - toren: de ingang in de westgevel als nis van 1,6 m tot 4,2 m hoog, drie smalle galmgaten van 0,7 m in de westgevel, twee galmgaten van 0,95 m in de zuid-, oost- en noordgevel (NAP +19,3 tot 21,0) en een klein venster in beide topgevels rond NAP +26.

## Geschat en weggelaten

**Geschat:**

- de plaats en maten van de vensters in de zuidgevel, uit een bijna frontale foto van het zuiden (circa 19 px/m);
- de vensters in de noordgevel van het schip en de galmgaten in de noordgevel van de toren: alleen schuin of niet gefotografeerd;
- de afdekking van de topgevels van de toren, uit foto's;
- de helling van de koorschilden, uit het AHN en de foto's vanuit het noordoosten.

**Weggelaten:**

- het uurwerk, de muurankers, de windwijzers en de kruisen op toren en koor: minder dan 0,3 m reliëf of dunner dan 0,9 m;
- het lage afdak tegen de noordkant van de toren: geen BAG-pand, op de luchtfoto niet te zien onder de scheefstand van de toren;
- de ringmuur en het kerkhof: die horen bij het PDOK-terrein.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 15 tegen 16 gebouwen. Het dichtstbijzijnde buurpand staat ruim 10 m van het koor. De maaiveldpunten liggen langs beide langsmuren, voor het koor en voor de westgevel van de toren. Op de terp loopt het terrein naar alle kanten af; met `groundOffsetMetres` -0,3 lag het PDOK-maaiveld binnen de muren mediaan 0,92 m boven de voet, met -0,1 is dat 0,29 tot 1,01 m, mediaan 0,70.

## Bronnen

- [Wikipedia: Petruskerk (Wanswerd)](https://nl.wikipedia.org/wiki/Petruskerk_(Wanswerd))
- [Wikidata Q2778146](https://www.wikidata.org/wiki/Q2778146)
- [Rijksmonumentenregister 15643](https://monumentenregister.cultureelerfgoed.nl/monumenten/15643)
- [Wikimedia Commons: Petruskerk (Wânswert)](https://commons.wikimedia.org/wiki/Category:Petruskerk_(W%C3%A2nswert))
- [OpenStreetMap way 302086814](https://www.openstreetmap.org/way/302086814)
- BAG-pand 1722100000004746 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1722100000004746)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
