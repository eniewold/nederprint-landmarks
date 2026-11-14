# Sint-Vituskerk (Tytsjerk)

De Sint-Vituskerk staat aan de Buorren 42 in Tytsjerk (Tietjerk, gemeente Tietjerksteradeel), op een met een heg omheind kerkhof iets buiten het dorp. De zaalkerk is gebouwd tussen 1716 en 1726. In 1892 verbouwde W.C. de Groot haar tot kruiskerk met een transept en een vijfzijdige apsis. De westtoren is van 1905, ook van De Groot, en verving een oudere toren. Ze is rijksmonument 512578 (register, Wikipedia, Reliwiki).

Het schip heeft een zadeldak met vier kleine kajuiten onder tentdakjes. De korte transeptarmen hebben zadeldaken tussen schoudergevels, met pilasters, schouders met sierbollen en een tuit met fronton. Over de apsis ligt een vijfzijdig schilddak. De toren heeft spaarvelden met galmgaten en een gootlijst op klossen. Daarop staat een achtzijdig tentdak met vier uurwerkkajuiten onder een fronton, met een uivormige insnoering en een slanke achtkantige spits.

## Bestanden

- `sint-vituskerk-tytsjerk.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-vituskerk-tytsjerk.json`: catalogusitem.
- `sint-vituskerk-tytsjerk-1-1000.stl` en `sint-vituskerk-tytsjerk-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 190216,0, 580079,6 in het schip, op het maaiveld op NAP +1,25. Volgens het AHN ligt het maaiveld rond de kerk op NAP +1,2 tot 1,4, bij de apsis op 0,9 tot 1,0.

De X-as loopt langs de as naar de apsis (oost): 1,45 graden in RD. De langsmuren van het BAG-pand lopen op 1,44 en 1,46 graden, de transeptgevels op 1,43. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG): 6,91 m breed. **Zadeldak** als planvergelijkingen uit het AHN en de 3D BAG (LoD2.2):
  - nok op NAP +11,2 (AHN 11,0 tot 11,2, 3D BAG 11,21 tot 11,37);
  - helling 52,8 graden (AHN 1,28 tot 1,36 per meter, 3D BAG 51,8 tot 53,4), goot op de muren op NAP +6,6.
- **Kajuiten**: vier stuks op u = -4,8 en -0,65 aan beide kanten. Ze zijn 0,9 m in het vierkant, 0,8 m hoog boven het dak en hebben een tentdakje (register, luchtfoto, pieken in het AHN).
- **Westgevel**: deklijst 0,4 m boven het dak, met aanzetstenen op de goothoeken.
- **Transept** (BAG): armen van 6,0 m breed, 1,7 m uit het schip. Het zadeldak heeft de nok op dezelfde hoogte als het schip, een helling van 58 graden (3D BAG 58,1 tot 59,8, AHN 1,7 tot 1,85) en de goot op NAP +6,35. De kilgoten ontstaan uit de kruising.
- **Schoudergevels**:
  - de gevel staat 0,35 m boven het dak;
  - pilasters op de hoeken tot 0,9 m boven de goot, met een topje;
  - schouderblokken op 1,6 m uit de hoeken tot NAP +10,6;
  - een tuit van 1,6 m breed tot NAP +12,5 met een fronton tot 13,0.
- **Apsis** (BAG): vijf zijden. Het schilddak heeft de noord- en zuidzijde in het vlak van het schipdak en drie schilden naar het nokeind (op de luchtfoto komen de graten daar samen).
- **Toren** (BAG): 3,56 bij 3,6 m.
  - Gootlijst met de bovenkant op NAP +15,0 (AHN 15,0 tot 15,1), 0,45 m uitkragend op een kraag van 45 graden.
  - Achtzijdig tentdak tot NAP +19,2.
  - Vier uurwerkkajuiten van 2,0 m breed tot NAP +17,25, met een fronton tot 18,2 (AHN-ring 17,5 tot 17,9).
  - Uivormige insnoering van NAP +19,2 tot 21,1, 2,3 m breed (AHN 21,0 bij de as).
  - Achtkantige spits tot NAP +27,25 (AHN 26,2).
- **Vensters, deuren, spaarvelden en galmgaten als blinde nissen** met een spitse top van 45 graden:
  - schip: drie vensters per langsmuur;
  - transept: één groot venster per kopgevel;
  - apsis: een (gedicht) venster in elke zijde;
  - toren: een spaarveld in de zuid-, west- en noordgevel, twee galmgaten in alle vier gevels en de rondboogdeur in de zuidgevel.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de toren boven de gootlijst, uit een frontale foto van de zuidkant geschaald op de schipnok, en gecontroleerd tegen het AHN (gootlijst, kajuitring, ui en de onderkant van de spits);
- de vorm van de schoudergevels en de plaats en maten van vensters, kajuiten en galmgaten, uit foto's;
- de transeptarmen zijn geregulariseerd op u = 2,8 tot 8,8 (BAG 2,64 tot 2,96 en 8,64 tot 8,85).

In het AHN liggen de daken tot circa 0,5 m noordelijker dan de BAG-contour. Het model volgt de BAG.

**Weggelaten:**

- de bakgoten en dakoverstekken, de friezen, de speklagen, de muurankers en de plint: minder dan 0,3 m reliëf;
- de sierbollen, de windwijzer met haan en de makelaars: dunner dan 0,9 m;
- de gevelsteen met klauwstukken boven de torendeur.

Rondbogen staan als spitse nissen in het model. Een ronde nis zou een overhang geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 7 tegen 8 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,40 tot 0,80 m boven de voet, mediaan 0,62. `groundOffsetMetres` staat op -0,3. De maaiveldpunten liggen langs beide langsmuren, voor de transeptgevels, rond de apsis en rond de toren.

## Bronnen

- [Wikipedia: Sint-Vituskerk (Tietjerk)](https://nl.wikipedia.org/wiki/Sint-Vituskerk_(Tietjerk))
- [Reliwiki: Tytsjerk, Buorren 42 - Sint-Vituskerk](https://reliwiki.nl/index.php/Tytsjerk,_Buorren_42_-_Sint-Vituskerk)
- [Rijksmonumentenregister 512578](https://monumentenregister.cultureelerfgoed.nl/monumenten/512578)
- [Wikimedia Commons: Sint-Vituskerk, Tytsjerk](https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk,_Tytsjerk)
- [OpenStreetMap way 277549506](https://www.openstreetmap.org/way/277549506)
- BAG-pand 0737100000025036 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000025036)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
