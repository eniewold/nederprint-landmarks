# H. Fredericuskerk (Sloten)

De rooms-katholieke H. Fredericuskerk (Sint-Fredericuskerk) staat aan de Kapelstreek 223 in Sloten (gemeente De Fryske Marren). A. Witteveen ontwierp de kerk in traditionalistische vormen. Ze is in 1933 gebouwd op de plek van een voorganger uit 1818 en in 1994 gerestaureerd. De BAG noemt 1918 als bouwjaar. De kerk is geen rijksmonument.

Het is een zaalkerk onder een steil zadeldak met een recht gesloten, smaller koor aan de westkant. Voor de oostgevel staat een laag portaal met een spitsboogdeur. Aan de zuidkant staat een vierkante toren met een zadeldak tussen twee topgevels, hoekpijlers, galmgaten en wijzerplaten. Tegen de zuidkant liggen een sacristie en lage aanbouwen, met daarachter de pastorie.

## Bestanden

- `h-fredericus-kerk-sloten.glb`: één node `building:kerk`, meters, Y omhoog.
- `h-fredericus-kerk-sloten.json`: catalogusitem.
- `h-fredericus-kerk-sloten-1-1000.stl` en `h-fredericus-kerk-sloten-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 172324,0, 545411,5: in het schip, op het maaiveld op NAP +1,6. Volgens het AHN ligt het maaiveld rond de kerk op NAP +1,5 tot 1,8.

De X-as loopt langs de as naar het oosten, naar het portaal: 12,3 graden in RD. De langsgevels van het BAG-pand lopen op 12,22 tot 12,44 graden. +Y wijst naar het noorden.

## Onderdelen

- **Schip en koor** (BAG):
  - het schip loopt tot de oostgevel en ligt tussen lage langsmuren 10,7 m uit elkaar;
  - het koor aan de westkant is 7,4 m breed en staat onder hetzelfde dak.
- **Zadeldak** als twee planvergelijkingen uit de 3D BAG (LoD2.2). De vlakfit geeft hellingen van 1,482 en 1,468; het model gebruikt 1,475 (55,9 graden):
  - de nok ligt op NAP +15,09 (AHN 14,9 tot 15,1);
  - de goot van het schip ligt op NAP +7,18 (3D BAG 7,12 tot 7,3);
  - de goot van het koor ligt op 9,29 aan de noordkant en op 10,04 aan de zuidkant.
- **Schoorstenen** op de nok van beide topgevels, tot NAP +16,6 (oost) en 16,3 (west).
- **Steunberen** tegen de noordmuur: 0,9 m breed en 0,7 m diep, met een afzaat van 50 graden. Ze staan tussen vier traveeën van 4,44 m en op de hoek bij het koor.
- **Portaal** voor de oostgevel (BAG en 3D BAG):
  - 2,8 bij 7,5 m, met een zadeldak met de nok in de as op NAP +11,3 en de goten op 5,7;
  - op de top een pijler tot NAP +12,4.
- **Toren** van 4,3 bij 4,4 m:
  - goten op NAP +20,0 en de nok langs de as op NAP +23,13 (3D BAG 23,12, AHN 22,8 tot 23,5);
  - topgevels op de oost- en westzijde;
  - hoekpijlers van 0,9 m tot NAP +21,3.
- **Sacristie** tegen de zuidkant van het koor, met een zadeldak dwars op de as. De nok ligt op NAP +8,15 en de goten op 4,95 (44 graden).
- **Lage aanbouwen** tussen de sacristie en de toren:
  - platte daken op NAP +4,45 en 5,0;
  - een lessenaarsdak van NAP +7,2 naar 5,0 (3D BAG, AHN).
- **Vensters en deuren als blinde nissen** van 0,3 tot 0,5 m diep met een spitse top van 45 graden:
  - in de noordmuur drie spitsboogvensters in de oostelijke travee en twee in elk van de andere drie;
  - in de noordmuur van het koor twee hogere vensters;
  - in het portaal de spitsboogdeur in een omlijsting van 2,6 m, daarboven het ronde venster, en vier kleine spitsboogvensters;
  - in de toren twee galmgaten per zijde en een hoog spitsboogvenster onderaan de oostzijde.

## Geschat en weggelaten

**Geschat:**

- de plaats, maat en het aantal van de vensters, de galmgaten en de deur, uit foto's van de noord- en oostkant;
- de twee vensters in de noordmuur van het koor. Die muur staat niet goed op de foto's;
- de hoogte van de hoekpijlers van de toren en van de schoorstenen;
- de steunberen: 0,9 m breed, zodat ze printbaar blijven;
- de zuid- en westgevel staan niet op de foto's. Daar staan alleen de hoofdvormen, zonder vensters.

**Weggelaten:**

- de wijzerplaten, de kruisen op de toren en het portaal, het dakluik in het zuidelijke torendak, de smalle lichtspleten in de toren en de waterlijsten: kleiner dan 0,9 m of minder dan 0,3 m reliëf;
- het ronde venster boven de deur staat als een spitse nis in het model. Een ronde nis zou een overhang geven;
- de trappen voor de deur.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft geen volumetoename, ook niet per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 45 tegen 46 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,39 tot 0,72 m boven de voet, mediaan 0,48. `groundOffsetMetres` staat op -0,3. De maaiveldpunten liggen 0,9 m buiten de noordmuur, voor het portaal en rond de toren.

## Bronnen

- [DBNL: Monumenten in Nederland, Fryslân: Sloten, R.K. St.-Fredericuskerk](https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0165.php)
- [GCatholic: Sint-Fredericuskerk Sloten](https://gcatholic.org/churches/europe-west/66000)
- Foto's op Wikimedia Commons:
  - 20190627 Sint-Fredericuskerk Sloten
  - Sloten Friesland Kapelstreek 223
  - Overzicht zuidwest gevel met kerktoren (RCE 20345799)
  - Rooms katholieke kerk Sloten
  - SLOTEN H.FREDERICUSKERK 01 en 02
  - Exterieur van de Sint-Fredericuskerk in Sloten (signatuur 71145 tot 71151)
- [OpenStreetMap way 286968324](https://www.openstreetmap.org/way/286968324)
- BAG-pand 0653100000148073 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0653100000148073)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
