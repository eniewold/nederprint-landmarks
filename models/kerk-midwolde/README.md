# Kerk van Midwolde (Midwolde)

De hervormde kerk aan de Hoofdstraat 134 in Midwolde (rijksmonument 23982) staat op het kerkhof en is eigendom van de Stichting Oude Groninger Kerken. Het schip is romaans en twaalfde-eeuws; aan de noordzijde zitten nog de kleine rondboogvensters en een dichtgezet rondboogportaal. Het dertiende-eeuwse koor is later recht gesloten en ligt onder hetzelfde zadeldak. Het register noemt de toren een "hoge slanke zadeldaktoren": de onderbouw is twaalfde-eeuws, de bovenbouw kwam er rond 1400 op.

- Binnen staat het praalgraf van Anna van Ewsum en haar echtgenoten door Rombout Verhulst en Bartholomeus Eggers.
- Het orgel komt uit 1630 en stond eerst in de borg Nienoord.

De BAG noemt 1290 als bouwjaar.

## Bestanden

- `kerk-midwolde.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `kerk-midwolde.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-midwolde-1-1000.stl` en `kerk-midwolde-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-kerk-midwolde.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (222216,2; 577540,35), op de nok van het schip. Hij ligt op NAP +2,7 m, het maaiveld langs de noordgevel en het oostelijke deel van de zuidgevel.

Het maaiveld is niet overal even hoog (AHN-DTM):

- bij de toren aan de zuidkant 2,9 tot 3,0;
- voor de oostgevel 2,5;
- west van de toren 1,9 tot 2,2, aflopend naar de weg.

Daarom ligt de vlakke onderkant op -0,8 m.

- Lokale +X loopt langs de nok naar het oosten, 1,77 graden ten noorden van oost (xAxis 0,999523; 0,030887). Die richting komt uit de vlakfit van beide dakvlakken in het AHN-DSM; de BAG-contour is scheef.
- Lokale +Y wijst naar het noorden. De toren staat op -X.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 0022100000010650: kerk en toren zijn één pand. Het dichtstbijzijnde andere pand ligt ruim 15 m verderop.

De twaalf maaiveldpunten liggen 0,55 tot 0,85 m buiten de langsgevels, zes langs elke kant. Voor de kopse kanten staan bewust geen punten. Het terrein loopt daar 0,3 m (oost) tot 0,8 m (west) af, en met punten daar zakt de kerk aan de zuidkant meer dan 1 m weg. De onderkant op -0,8 m houdt de oostgevel en de toren op dat lagere maaiveld verankerd.

## Onderdelen

- **Schip en koor**: 25,0 m lang van de westgevel van het schip (naast de toren) tot de oostgevel.
  - Het schip is 9,75 m breed.
  - Het koor is aan de noordzijde 0,25 m smaller, met de versprong op u = 1,5.
- **Dak**: één zadeldak met vlakken van 55,4 graden (1,45 m per m, AHN-vlakfit beide zijden) en de nok op NAP +16,5 m.
  - Goten op een kraag van 45 graden: zuid op NAP +8,96, noord op NAP +9,32 (DSM-gootranden).
- **Oostgevel**: 0,3 m boven het dakvlak, met een pinakel op de top. Daarin:
  - twee grote blinde spitsboognissen;
  - een spitsboogvenster;
  - twee kleine vensters in de top.
- **Westgevel van het schip**: naast de toren, 0,35 m boven het dakvlak.
- **Zuidgevel**:
  - vier spitsboogvensters;
  - het rondboogdeurtje;
  - een klein hoog venster.
- **Noordgevel**:
  - drie kleine romaanse vensters hoog in het schip;
  - het dichtgezette portaal;
  - een deurtje in het koor.
- **Toren**: bovenbouw 6,2 bij 6,1 m (DSM-omhullende van de kap).
  - Rondboogfries rondom als lijst op een kraag van 45 graden.
  - Zadeldak met de nok oost-west op NAP +33,9 m, kap 58 graden, gootrand NAP +28,6.
  - Topgevels west en oost 0,25 m boven het dakvlak.
  - Pinakels op beide toppen (tot NAP +34,9) en op de vier hoeken.
  - In elke zijde twee galmgaten naast elkaar en een daaronder.
  - De ingang in de westgevel.
- **Steunmassa's van de toren**: op de zuidwest- en noordwesthoek lopen zware, schuin oplopende massa's van de voet tot de hoek van de bovenbouw op NAP +16,5 m.
  - Aan de voet zijn ze 1,7 m breder dan de toren naar het westen en 1,8 m naar het zuiden en noorden.
  - De binnenzijden staan verticaal. Daardoor blijft het middendeel van de westgevel, met de deur, recht; zo is het ook op de foto's te zien.

## Geschat en weggelaten

De contouren komen uit de BAG en het AHN. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakvlakken, de nok en de goten van het schip;
- de kap van de toren;
- de as van het gebouw.

De omvang van de bovenbouw komt uit de DSM-omhullende. De voet van de steunmassa's komt uit het DSM en uit het DTM-gat rond de toren. Aan de noordkant heeft het AHN geen gegevens; daar is de toren gespiegeld aangenomen.

Uit foto's geschat zijn:

- de plaats en maten van de vensters, deuren, nissen en galmgaten;
- de hoogte waarop de steunmassa's in de torenwand overgaan (NAP +15 tot +17,5 op drie foto's);
- de breedte van het rechte middendeel van de westgevel;
- de fries;
- de pinakels;
- de versprong van het koor.

Het DSM legt de nok van de torenkap 0,3 m zuidelijker dan het midden van de bovenbouw. Het model houdt de kap symmetrisch, zoals de frontale foto's van de westgevel tonen. Alle bogen zijn als nis met een spitse top van 50 graden gemodelleerd.

Weggelaten op 1:1000:

- de wijzerplaten, de muurankers en de regenpijpen;
- de kleine kneelers aan de voet van de oostgevel;
- het oculus in de oostgevel;
- de bomen en de grafmonumenten op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 7 PDOK-gebouwen in de uitsnede, zonder 8.

De voet ligt mediaan 0,93 m onder het PDOK-maaiveld (min 0,47, max 1,04). Het PDOK-terrein onder de kerk ligt in de export hoger dan de paden rondom, waar de maaiveldpunten op vallen.

## Bronnen

- [3D BAG pand 0022100000010650](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0022100000010650) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en hoogtes.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren, de steunmassa's en het maaiveld.
- [Rijksmonument 23982](https://monumentenregister.cultureelerfgoed.nl/monumenten/23982).
- [Wikipedia: Kerk van Midwolde](https://nl.wikipedia.org/wiki/Kerk_van_Midwolde): de bouwgeschiedenis.
- [Wikimedia Commons: Hervormde kerk (Midwolde)](https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Midwolde)): foto's van alle kanten, waaronder RCE-opnamen.
