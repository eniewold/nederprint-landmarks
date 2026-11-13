# De Fontein (Oudemirdum)

De Fontein is de hervormde (PKN-)kerk aan de Kerkstraat 1 in Oudemirdum (Aldemardum, gemeente De Fryske Marren), rijksmonument 15928. Volgens het register is de kerk in 1790 gebouwd op een oudere grondslag; volgens friesland.nl stond daar een tufstenen kerk uit de 13e eeuw. In 1926 is de kerk aan de noordkant verbreed.

Het is een bakstenen zaalkerk met rondboogvensters onder een pannendak. Het dak is asymmetrisch: het steile zuiddak van 1790 en een flauwer noorddak over de verbreding. De oostkant is afgeschuind en heeft een schilddak. Op de westgevel staat een houten, beschoten geveltoren met galmgaten en een achtkante leien naald.

## Bestanden

- `de-fontein-oudemirdum.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-fontein-oudemirdum.json`: catalogusitem.
- `de-fontein-oudemirdum-1-1000.stl` en `de-fontein-oudemirdum-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 164830,91, 540304,10: midden in de voetafdruk, op NAP +5,6. Dat is het maaiveld van het kerkhof ten zuiden en westen van de kerk. Het AHN geeft daar NAP +5,6, aan de oostkant 5,8 en aan de noordkant 5,1 tot 5,4.

De X-as loopt langs de as naar het oosten: 7,33 graden in RD. Die richting komt uit de langsgevels van het BAG-pand: de zuidgevel loopt op 7,31 graden, de noordgevel op 7,36. +Y wijst naar het noorden.

## Onderdelen

- **Plattegrond** uit de BAG-contour:
  - het schip van 1790 is 7,88 m breed;
  - de verbreding van 1926 loopt vanaf 3,09 m achter de westgevel tot de noordgevel op 12,48 m. Zo blijft aan de noordwesthoek een inham van 3,09 × 4,6 m;
  - de oostkant heeft twee schuine wanden en een oostwand op 23,9 m.
- **Dak** als planvergelijkingen, gemeten in het AHN-DSM en bevestigd door de 3D BAG (nok 16,58):
  - het zuiddak is z = 10,87 + 1,447 v (55,4 graden, rmse 0,08 m);
  - het noorddak van 1926 is z = 18,98 - 0,646 v (32,9 graden, rmse 0,12 m);
  - de nok ligt op NAP +16,48, midden boven het oude schip. Beide dakvoeten liggen in het gevelvlak op NAP +10,87;
  - ten westen van de inham staat nog het symmetrische dak van 1790, ook naar het noorden 55 graden. Daardoor heeft de verbreding een eigen topgeveltje boven de inham;
  - alle dakvlakken van de oostsluiting lopen van hun dakvoet naar het eind van de nok op 20,6 m. Dat punt komt uit een fit langs de nok in het DSM.
- **Witte bakgoot** van NAP +10,0 tot 10,3, 0,35 m buiten de langsgevels en de oostsluiting, op een kraag van 45 graden. De westgevel heeft geen overstek.
- **Westgevel**:
  - een gevelbeëindiging 0,3 m boven de dakvlakken, die over de gootkoppen doorloopt;
  - hoeklisenen van 0,65 m aan beide hoeken;
  - een achtkante oculus van 0,8 m onder de toren en een hoog verdiept veld in het midden.
- **Geveltoren** op de nok, 0,25 m achter de westgevel:
  - een beschoten romp van 2,6 m in het vierkant;
  - een waterlijst op NAP +17,7;
  - twee rondboog-galmgaten van 0,55 m per zijde;
  - een gootlijst van NAP +19,35 tot 19,65 met 0,2 m overstek op een kraag van 45 graden. Het DSM-plateau ligt op 19,5 tot 19,7;
  - een achtkante leien naald met een ingesnoerde voet, tot NAP +24,0. Het DSM geeft als top 23,9.
- **Vensters en deuren als blinde nissen** met een top van 45 graden; de rondbogen zijn benaderd:
  - zuidgevel: in de westelijke travee een rondboogdeur met een venster erboven, dan vijf rondboogvensters van 1,5 m, van 1,3 tot 4,4 m boven het maaiveld;
  - noordgevel: zes vensters van 1,4 m;
  - één venster in elke schuine oostwand;
  - de oostwand is blind, met een deur aan de noordkant en een verdiept veld aan de zuidkant.

## Geschat en weggelaten

**Geschat:**

- de spitstop op NAP +24,0 en de vorm van de ingesnoerde voet, uit foto's en de DSM-top van 23,9;
- de hoogte van de waterlijst, de galmgaten en het begin van de torenromp, uit foto's;
- de hoogte van de bakgoot, als de dakvoet uit het DSM min de goot;
- de plaatsen en maten van de vensters, de deuren, de oculus en de verdiepte velden, uit foto's. De vensterposities in de zuidgevel komen van een frontale foto, die in de noordgevel zijn gelijkmatig verdeeld;
- het venster in de noordoostelijke schuine wand: de foto uit het noordoosten toont het, maar de wand is in de BAG korter dan op de foto lijkt;
- de westgevel van de verbreding in de inham: die is op geen enkele foto te zien en is blind gelaten.

**Weggelaten:**

- de windvaan en het kruis boven de spits, en de dunne piron met windvaan op het oosteinde van de nok: smaller dan 0,9 m;
- de boogomlijstingen, de waterslagen en de plint: minder dan 0,3 m reliëf;
- de regenpijpen, de lantaarns, de grafstenen en het hek rond het kerkhof.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 18 tegen 19 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,39 tot 0,84 m boven de voet, mediaan 0,62.

De kerk staat vrij op het kerkhof; het dichtstbijzijnde pand ligt 30 m verderop en raakt het model niet.

## Bronnen

- [Rijksmonumentenregister 15928](https://monumentenregister.cultureelerfgoed.nl/monumenten/15928)
- [friesland.nl: Fonteinkerk](https://www.friesland.nl/en/locations/312061219/fonteinkerk)
- Foto's op Wikimedia Commons:
  - Overzicht zuidwest gevel met kerktoren en kerkhof - Oudemirdum - 20371970 - RCE.jpg
  - Overzicht noordoost gevel met kerkhof op de voorgrond - Oudemirdum - 20371972 - RCE.jpg
  - Overzicht zuidoost gevel met omgeving - Oudemirdum - 20371974 - RCE.jpg
  - Oudemirdum de Fontein - rm 15928.JPG
  - 20190603 de Fontein1 en Fontein2 kerk Oudemirdum.jpg
  - Aldemardum, PKN-tsjerke 'De Fontein'.jpg
  - de reeks Hervormde kerk uit 1790 De Fontein (Oudemirdum) 20-07-2020
- [OpenStreetMap way 287053411](https://www.openstreetmap.org/way/287053411)
- BAG-pand 0653100000148961 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0653100000148961)
- AHN dsm_05m en dtm_05m via PDOK
