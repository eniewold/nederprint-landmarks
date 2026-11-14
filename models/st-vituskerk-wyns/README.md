# St. Vituskerk (Wyns)

De St. Vituskerk staat aan Wyns 31 in Wyns (Wijns, gemeente Tytsjerksteradiel), midden op het kerkhof op een grotendeels afgegraven terp bij de Dokkumer Ee. Het is een eenbeukige laatromaanse kerk van grote moppen van omstreeks 1200. Het koor is iets smaller en hoger dan het schip en is uitwendig vijfzijdig gesloten (binnen halfrond). De iets jongere vierkante westtoren heeft een zadeldak en is in 1862 ommetseld. Het lijkenhuisje aan de noordzijde van de toren is van circa 1890. De kerk is rijksmonument 35690 (register, Reliwiki/SKKN).

Schip en koor liggen onder één zadeldak met een schild boven elke zijde van de koorsluiting. De toren heeft een zadeldak tussen twee topgevels met een pinakel op de top, galmgaten en een laag spitsboogvenster in de westgevel. Het lijkenhuisje heeft een flauw zadeldak met een topgevel naar het westen.

## Bestanden

- `st-vituskerk-wyns.glb`: één node `building:kerk`, meters, Y omhoog.
- `st-vituskerk-wyns.json`: catalogusitem.
- `st-vituskerk-wyns-1-1000.stl` en `st-vituskerk-wyns-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 184706,0, 585105,5 in het schip, op het maaiveld op NAP +2,4. Volgens het AHN ligt het maaiveld rond de kerk op NAP +2,2 tot 2,6; verder weg loopt de terprest af naar 1,4 tot 0,4. De catalogus heeft twaalf `groundSamplePoints` op 0,7 m buiten de gevels, zodat het model op de kaart niet naar de voet van de terp zakt.

De X-as loopt langs de as naar het koor (oost): 4,61 graden in RD. Langsmuren, koormuren en de westmuur van de toren van het BAG-pand lopen allemaal op die hoek. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG): 7,35 m breed, van de toren tot de koorstap.
- **Koor** (BAG): 6,17 m breed. Het rechte deel is 5,3 m lang, daarna volgt de vijfzijdige sluiting tot 13,15 m van de oorsprong, symmetrisch gemaakt om de as.
- **Dak** als planvergelijkingen uit het AHN en de 3D BAG (LoD2.2):
  - nok op NAP +12,7 over schip en koor (AHN 12,5 tot 12,7, 3D BAG 12,69 tot 12,74);
  - helling 57,9 graden (AHN-noordschild 1,59 per meter, 3D BAG 56,5 tot 57,4);
  - het smallere koor ligt onder hetzelfde dakvlak, dus de goot ligt er hoger: schip NAP +6,85, koor +7,8;
  - vijf schilden boven de koorsluiting naar het nokeind (oostschild 52 graden, 3D BAG 53,6).
- **Toren** (BAG en 3D BAG): 3,95 bij 3,92 m.
  - Zadeldak met de nok langs de as: goot NAP +15,1, nok +18,5 (3D BAG 15,10 en 18,53).
  - Topgevels oost en west 0,3 m boven het dak, met een pinakel van 0,9 m op de top tot NAP +19,4 (west) en +19,2 (oost).
- **Lijkenhuisje**: tegen de noordmuur van de toren, 4,7 bij 2,9 m. Flauw zadeldak met de nok op NAP +5,7 (AHN 5,6 tot 5,65), 27 graden.
- **Vensters, deuren, galmgaten en spaarvelden als blinde nissen** met een spitse top van 45 graden:
  - schip zuid: rondboogdeur naast de toren en twee vensters;
  - koor zuid: één groot venster;
  - schip noord: één venster en een dichtgemetselde deur;
  - koorsluiting: een spaarveld in elk van de drie oostelijke zijden;
  - toren: galmgaten in de west-, zuid- en noordgevel en een laag spitsboogvenster in de westgevel;
  - lijkenhuisje: deur in de westgevel.

## Geschat en weggelaten

**Geschat:**

- plaats en maten van vensters, deuren en galmgaten, en de hoogte van de pinakels: uit foto's, geschaald op de torengoot;
- de spaarvelden in de koorsluiting: uit de lisenen op de foto's van het zuidoosten;
- de hoekpunten van de koorsluiting zijn symmetrisch gemaakt (BAG wijkt tot 0,5 m af);
- de noordmuur van de toren komt uit de 3D BAG, want de BAG-contour telt het lijkenhuisje mee.

In het AHN ligt de nok circa 0,5 m noordelijker dan het midden van de BAG-contour. Het model volgt de BAG.

**Weggelaten:**

- de lisenen, rondboogfriezen, dakoverstekken, muurankers en de uurwerkplaten: minder dan 0,3 m reliëf;
- de windwijzers en het kruis op het koordak: dunner dan 0,9 m.

## Controle

- Eén gesloten solid (genus 0); de printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt. De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,39, max 1,02).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Wyns,_Wyns_31_-_Vituskerk> (met de omschrijvingen van de Rijksdienst en de SKKN)
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/35690>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Wyns)>
- OpenStreetMap: <https://www.openstreetmap.org/way/277545412>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000002950>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
