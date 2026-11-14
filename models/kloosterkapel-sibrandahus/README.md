# Kloosterkapel (Sibrandahûs)

De kloosterkapel aan de Burdaarderstrjitwei 4 in Sibrandahûs (Sijbrandahuis, gemeente Dantumadiel). Het is een vroeggotisch bakstenen kerkje uit omstreeks 1300 dat bij de abdij Klaarkamp hoorde en later hervormde kerk werd. Het kerkje is rijksmonument 11698. Het register noemt de rijke omlijstingen en tracering van de vensters, en vermeldt dat de kerk aan de westkant is ingekort.

Het is één zaal onder een steil zadeldak met een driezijdige oostsluiting onder een schilddak. Op de rechte westgevel staat een houten dakruiter met een naaldspits, en tegen de zuidgevel bij de westhoek een houten schuurtje.

## Bestanden

- `kloosterkapel-sibrandahus.glb`: één node `building:kerk`, meters, Y omhoog.
- `kloosterkapel-sibrandahus.json`: catalogusitem.
- `kloosterkapel-sibrandahus-1-1000.stl` en `kloosterkapel-sibrandahus-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 192015,46, 591779,90: op de as van de zaal, 9 m achter de westgevel, op NAP +1,1. Het AHN geeft langs de muren NAP +1,05 tot 1,2. Daarbuiten zakt de kerkhofterp naar NAP +0,4 tot 0,7.

De X-as loopt langs de as naar het oosten: 1,9 graden in RD. De nok in de 3D BAG loopt op 1,88 graden, de noordgevel in de BAG op 1,62 en de vlakfit van het noordelijke dakvlak in het AHN op 2,1. +Y wijst naar het noorden.

## Onderdelen

- **Zaal** van 8,9 m breed en 16,1 m lang tot het begin van de oostsluiting (BAG, symmetrisch gemaakt rond de nok). Het zadeldak bestaat uit planvergelijkingen:
  - de nok ligt op NAP +11,25 (3D BAG 11,24–11,26, DSM 11,2–11,3);
  - de helling is 1,12, dus 48 graden (AHN-fit 1,10, 3D BAG 48,4–48,6);
  - de goot ligt op NAP +6,27 in de gevel, met 0,3 m overstek op een kraag van 45 graden;
  - aan de westgevel is geen overstek.
- **Oostsluiting**: drie zijden. Twee schuine vlakken lopen naar een oostgevel van 4,2 m breed, 18,55 m achter de westgevel. De nok eindigt op 15,45 m (3D BAG 15,38–15,52). De drie schilden lopen naar dezelfde goot: het oostvlak onder 58 graden (3D BAG 59) en de schuine vlakken onder 54 graden (3D BAG 55–56).
- **Dakruiter**:
  - een houten romp van 2,3 m in het vierkant, met de westzijde in het vlak van de westgevel, tot NAP +11,8;
  - een gootlijst met 0,3 m overstek op een kraag tot NAP +12,3;
  - een vierzijdige naaldspits met een voet van 2,1 m tot NAP +15,1 (3D BAG-nok 15,08).
- **Schuurtje**: houten aanbouw tegen de zuidgevel bij de westhoek, 3,8 bij 1,35 m (BAG). Het lessenaarsdak loopt van NAP +3,6 tegen de gevel naar 3,33 aan de buitenkant (3D BAG).
- **Blinde nissen** van 0,4 m diep met een spitse top:
  - noordgevel, van west naar oost: de ingang in een spitsboognis tot 4,1 m boven het maaiveld, de nis met het ronde venster (2,4–4,4 m), een rondboognis tot 2,9 m en de grote nis met tracering (2,0 m breed, 0,5–4,6 m);
  - zuidgevel: twee spitsboogvensters in nissen van 1,3 m, 1,8–4,0 m boven het maaiveld;
  - de schuine oostvlakken: elk een spitsboogvenster, het noordoostelijke in een diepe nis tot 4,6 m.

## Geschat en weggelaten

**Geschat:**

- de maten van de dakruiter: de romp en de spits uit foto's uit het zuiden en noordwesten, geschaald op de hoge punten in het DSM en de nokhoogte uit de 3D BAG;
- de plaatsen en maten van de nissen, vensters en de ingang. Ze komen uit schuine foto's, dus de posities langs de gevel liggen op ongeveer een halve meter nauwkeurig;
- de oostsluiting is symmetrisch rond de nok gemaakt. De BAG-contour wijkt aan de noordkant enkele decimeters af.

**Weggelaten:**

- de windwijzer op de dakruiter en het kruis op het schilddak: dunner dan 0,9 m;
- de smalle spleetvensters in de oostgevel en de vensterverdeling in de nissen: kleiner dan 0,3 m;
- de muurankers, de dakgoten met hemelwaterafvoeren, de lichte verspringing in de zuidgevel en het siermetselwerk van de nissen;
- de grafstenen, de bomen en het pad op het kerkhof.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft geen volumetoename (verhouding 0,996), en per doorsnede blijft die onder 3 %.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 4 tegen 5 gebouwen.

Het PDOK-maaiveld binnen de muren ligt 0,53 tot 0,60 m boven de voet, mediaan 0,56. `groundOffsetMetres` staat op -0,45. Met -0,3 lag de mediaan op 0,41, omdat de maaiveldpunten op de flank van de kerkhofterp iets lager vallen dan het terrein binnen de muren.

## Bronnen

- [Rijksmonumentenregister 11698](https://monumentenregister.cultureelerfgoed.nl/monumenten/11698)
- [Wikimedia Commons: Kloosterkapel, Sibrandahûs](https://commons.wikimedia.org/wiki/Category:Kloosterkapel,_Sibrandah%C3%BBs), met de foto's:
  - Kloosterkapel. Hervormde kerk, Sijbrandahuis 1–3
  - Kapel Sijbrandahuis
  - de exterieuropnamen van het Rijksdienst-archief, signaturen 20199631, 20199632, 20199634 en 20199637
- [OpenStreetMap way 45046898](https://www.openstreetmap.org/way/45046898)
- BAG-pand 1891100001640410 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001640410)
- AHN dsm_05m en dtm_05m via PDOK
