# Mauritiuskerk (Marsum, Appingedam)

De Mauritiuskerk aan de Marsumerweg 12 in Marsum (gemeente Eemsdelta, postadres Appingedam; rijksmonument 8252) is een eenbeukige romaanse zaalkerk van baksteen. Ze wordt traditioneel in de 12e eeuw gedateerd; dendrochronologisch onderzoek van de kap wijst eerder op het begin van de 14e eeuw. Het halfronde koor springt iets terug ten opzichte van het schip. Aan de westkant staat een zadeldaktoren. De kerk staat op de afgegraven wierde van het dorp Marsum, dat in 1813-1814 bij het beleg van Delfzijl vrijwel helemaal verdween. De BAG noemt 1150 als bouwjaar.

## Bestanden

- `mauritiuskerk-appingedam.glb`: één node `building:kerk`, meters, Y omhoog.
- `mauritiuskerk-appingedam.json`: catalogusitem. Het vervangt BAG-pand 0003100000118534 en heeft 13 `groundSamplePoints` op 0,6 tot 0,8 m buiten de muren, op de wierdetop (NAP 2,72 tot 2,9). Ze liggen langs beide langsmuren, rond het koor, bij de westhoeken van het schip en naast de toren.
- `mauritiuskerk-appingedam-1-1000.stl` en `mauritiuskerk-appingedam-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-mauritiuskerk-appingedam.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in RD 254094,0; 595824,0, midden in het schip. De X-as loopt langs de nok, van de toren naar het koor (`xAxis` [0,99556; 0,09411], 5,4 graden). Die richting komt uit de langsmuren van de BAG-contour, en de nok in het AHN loopt evenwijdig daaraan. De modelhoogtes gaan uit van een maaiveld op NAP 2,75. `groundOffsetMetres` is -0,3.

Het pad voor de torendeur ligt 0,5 m lager dan de wierdetop (NAP 2,2). De vlakke voet van het model loopt daarom tot 0,6 m onder het modelmaaiveld door, zodat de westgevel van de toren niet zweeft.

## Onderdelen en maten

- **Schip** volgens de BAG-contour: 13,7 m lang en 7,9 m breed. Het zadeldak heeft een helling van 1,24 (51 graden; de 3D BAG geeft 50 tot 52 graden). De nok ligt op 9,9 m (NAP 12,65), 0,35 m ten zuiden van de as. De goten liggen op 4,9 tot 5,0 m.
- **Koor**: een halve cirkel met een straal van 3,55 m rond (6,9; -0,3), 0,4 tot 0,5 m smaller dan het schip aan beide kanten. De goot ligt op 5,0 m. Het kegelvormige schild is een omhulsel van het nokeinde (u 6,9 tot 8,0) en de gootring, met een helling van 58 tot 63 graden naar het oosten (AHN, 3D BAG). Zo loopt de nok van het schip door tot in het koordak, zoals op foto's te zien is.
- **Toren**: 4,5 × 4,4 m, op u -10,9 tot -6,4 en v -2,85 tot 1,55. Dat is de maat uit het AHN; de BAG-contour ligt 0,4 m noordelijker. Het zadeldak heeft de nok evenwijdig aan het schip, met topgevels aan de west- en oostkant. De nok ligt op 16,65 m (NAP 19,4), de goot op 12,35 m, de helling is 1,95 (63 graden).
- **Rondboogfries** onder de goot van het schip en het koor, uitgevoerd als kraag: 0,2 m uit de muur op 45 graden, van 4,15 m tot onder het doorgetrokken dakvlak.
- **Blinde nissen** van 0,35 m diep met een spitse top van 59 graden:
  - vier vensters in elke langsmuur (0,9 m breed, 2,5 tot 4,05 m);
  - de dichtgezette romaanse ingang in de zuidmuur (1,1 m breed);
  - drie vensters in het koor;
  - gekoppelde galmgaten onder één boog in de west-, zuid- en noordgevel van de toren (1,2 m breed, 9,7 tot 11,6 m);
  - de torendeur en een venster in de westgevel.

## Geschat en weggelaten

- Geschat uit foto's (Commons, RCE): het aantal en de plaats van de vensters, de deur, de galmgaten en de dichtgezette zuidingang, en de hoogte van de rondboogfries. Of de noordmuur dezelfde vensterindeling heeft als de zuidmuur, is aangenomen.
- Weggelaten, omdat ze kleiner zijn dan 0,9 m: de hagioscopen laag in de noord- en zuidmuur, de kleine openingen in de westelijke topgevel van de toren, het kruis met de windwijzer, de goten en de afzonderlijke boogjes van de fries.
- De wierde zelf staat niet in de GLB; die zit al in het PDOK-terrein.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De overhangsteun bij 45 graden voegt minder dan 3 % toe, ook per doorsnede. Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's, en het PDOK-pand verdwijnt. Het modelmaaiveld ligt in het PDOK-maaiveld met een mediaan van 0,49 m, een minimum van 0,10 m en een maximum van 0,58 m. Het minimum ligt bij de lagere torenvoet; de voet loopt daar nog 0,6 m dieper door.

Kaart: http://localhost:3000/kaart/53.33961/6.87495/200/1x1/0

## Bronnen

- [Wikipedia: Mauritiuskerk (Marsum)](https://nl.wikipedia.org/wiki/Mauritiuskerk_(Marsum)): de datering, het halfronde koor, de zadeldaktoren en de wierde.
- [Rijksmonumentenregister 8252](https://monumentenregister.cultureelerfgoed.nl/monumenten/8252).
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Marsum,_Groningen)): foto's van alle kanten, waaronder een luchtfoto uit het zuidwesten en RCE-foto's.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000118534) (LoD2.2): de dakvlakken van het schip, het koor en de toren.
- BAG-WFS via PDOK: de contour van pand 0003100000118534.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): de nokken, goten, hellingen, de torenomtrek en het maaiveld op de wierde.
