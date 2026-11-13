# Hervormde kerk (Nijewier)

De Kleastertsjerke aan het Tsjerkepaad 4 in Nijewier (Niawier, gemeente Noardeast-Fryslân), rijksmonument 31587. Volgens het register is het kerkje in 1678 uit oud materiaal herbouwd. Een gevelsteen boven de ingang aan de noordkant vermeldt de bouw.

Het is een bakstenen zaalkerk met rondboogvensters onder een steil pannendak. Aan de oostkant zit een driezijdige sluiting met een schilddak. De westkant heeft een topgevel met een leien dakruiter op de nok: een vierkante onderbouw met galmgaten en een achtkante naald met een uitwaaierende voet.

## Bestanden

- `hervormde-kerk-nijewier.glb`: één node `building:kerk`, meters, Y omhoog.
- `hervormde-kerk-nijewier.json`: catalogusitem.
- `hervormde-kerk-nijewier-1-1000.stl` en `hervormde-kerk-nijewier-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 199127,37, 597689,76: op de nokas, halverwege de kerk, op NAP +2,35. Dat is het maaiveld van het kerkhof rond de kerk. Het AHN geeft daar NAP +2,3 tot 2,5, en aan de oostkant 2,2.

De X-as loopt langs de as naar het oosten: -7,12 graden in RD. Die richting komt uit de langsgevels van het BAG-pand (zuid -7,15, noord -7,09) en klopt met de nok in het AHN en de dakvlakken in de 3D BAG. +Y wijst naar het noorden.

## Onderdelen

- **Schip** van 16,25 × 7,1 m met een **driezijdige sluiting** tot 18,18 m, uit de BAG-contour. De sluiting is symmetrisch om de as gelegd: de oostwand loopt van 2,0 tot 5,1 m, in de BAG van 1,87 tot 4,92 m.
- **Dak** als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd in het AHN-DSM:
  - de langsdaken hebben een helling van 1,40 (54,5 graden). De nok ligt op NAP +12,0 (DSM 11,9 tot 12,0) en de dakvoet in het gevelvlak op NAP +7,03;
  - de drie schilden van de sluiting komen samen in het eind van de nok op 15,6 m. Daardoor heeft het schild boven de oostwand een helling van 1,93 en hebben de schuine schilden 1,65. Het DSM geeft 11,4 op 16 m en 9,8 op 17 m;
  - de westgevel is een topgevel.
- **Witte bakgoot** van NAP +6,6 tot 6,85, 0,35 m buiten de langsgevels en de sluiting, op een kraag van 45 graden.
- **Omlijste noordingang**: 2,2 m breed, 0,3 m voor de gevel, tot NAP +5,4. Daarin zit de rondboogdeur; erboven een klein venster onder de goot.
- **Dakruiter** op de nok, 0,65 m achter de topgevel:
  - een leien onderbouw van 2,2 m in het vierkant met een rondboog-galmgat per zijde;
  - een gootlijst van 0,3 m overstek op een kraag van 45 graden tot NAP +14,4. Het DSM geeft 14,0 tot 14,5 op de randen;
  - een achtkante naald die onderaan uitwaaiert, tot NAP +21,0.
- **Vensters als blinde nissen** van 0,4 m met een top van 45 graden; de rondbogen zijn benaderd:
  - vijf vensters van 1,0 m in de zuidgevel en vier in de noordgevel, van NAP +4,1 tot 6,4;
  - één venster in elke schuine wand van de sluiting. De oostwand is blind;
  - een klein rondboogvenster in de westgevel.

## Geschat en weggelaten

**Geschat:**

- de spitstop op NAP +21,0, uit een frontale foto van de westgevel, geschaald op de gevelbreedte. Het DSM geeft 20,0 op een pixel van 0,5 m.
- de maten van de onderbouw van de dakruiter, uit het DSM en foto's.
- de plaatsen en maten van de vensters, de ingang en de goot, uit foto's.
- de goothoogte uit een frontale foto van de zuidgevel (gevel 4,3 tot 4,5 m hoog).

**Weggelaten:**

- de kruisen en windvanen op de spits en het oosteinde van de nok;
- de wijzerplaat in de westgevel, de gevelsteen, de muurankers en de witte stenen in de westgevel: minder dan 0,3 m reliëf;
- het kleine schoorsteentje op het noordelijke dakvlak: kleiner dan 0,9 m;
- de regenpijpen en het hekwerk rond het kerkhof.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 35 tegen 36 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,31 tot 0,72 m boven de voet, mediaan 0,48.

De kerk staat vrij op het kerkhof; er liggen geen andere panden onder het model.

## Bronnen

- [Reliwiki: Nijewier, Tsjerkepaad 4 - Kleastertsjerke](https://www.reliwiki.nl/index.php/Nijewier,_Tsjerkepaad_4_-_Kleastertsjerke)
- [Rijksmonumentenregister 31587](https://monumentenregister.cultureelerfgoed.nl/monumenten/31587)
- Foto's op Wikimedia Commons:
  - 2023 Nijewier, Kleastertsjerke, Tsjerkepaad 4.jpg
  - Nijewier Herfoarme Tsjerke.JPG
  - Kleastertsjerke, Nijewier.jpg
  - de RCE-opnamen 20163890, 20163892, 20163901, 20163903 en 20163904 (Niawier)
- [OpenStreetMap way 44880367](https://www.openstreetmap.org/way/44880367)
- BAG-pand 0058100000206490 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000206490)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
