# Zijlsterkerk (Munnekezijl)

De voormalige hervormde kerk aan de Methardusstraat 42 in Munnekezijl (gemeente Noardeast-Fryslân). Hij is in 1899 gebouwd naar een ontwerp van H.A. Zondag en verving een kerk uit 1665. Sinds een verbouwing in 2022 is het een bed & breakfast onder de naam Zijlsterkerk. De kerk is geen monument.

Het is een bakstenen zaalkerk met lisenen en rondboogvensters. Het zadeldak heeft aan de westkant een schild met een witte makelaar. Aan de straatkant (oost) staat een topgevel met een middenrisaliet, een ingangsportaal onder een frontonvormige bekroning en een witte houten dakruiter met een achtkante spits.

## Bestanden

- `zijlsterkerk-munnekezijl.glb`: één node `building:kerk`, meters, Y omhoog.
- `zijlsterkerk-munnekezijl.json`: catalogusitem.
- `zijlsterkerk-munnekezijl-1-1000.stl` en `zijlsterkerk-munnekezijl-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 214102,97, 591068,89: op de nokas, halverwege het schip, op NAP +0,5. Rond de kerk ligt het AHN-maaiveld op NAP +0,4 tot 0,7 aan de zuid-, west- en noordkant en op 0,7 tot 0,9 aan de straatkant.

De X-as loopt langs de as naar de voorgevel: -9,52 graden in RD. Die richting komt uit de langsgevels van het BAG-pand en klopt met de nok in het AHN en de dakvlakken in de 3D BAG. +Y wijst naar het noorden.

## Onderdelen

- **Schip**, 16,53 × 8,17 m, uit de BAG-contour.
- **Dak** als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd in het AHN-DSM:
  - de langsdaken hebben een helling van 0,738 (36,4 graden), met de goot op NAP +6,85 en de nok op NAP +9,86;
  - het westschild heeft een helling van 1,0 (45 graden);
  - de oostgevel is een topgevel.
- **Witte bakgoot** van 0,4 m langs de langsgevels en het schild, op een kraag van 45 graden.
- **Makelaar** op het westschild: een voet van 0,9 m met een pyramide tot NAP +11,0. Het DSM geeft daar 10,8.
- **Lisenen**, 0,6 m breed en 0,3 m diep tot NAP +5,9:
  - zes op elke langsgevel, op een travee van 3,0 m;
  - hoeklisenen op de voorgevel tot NAP +6,6.
- **Middenrisaliet** van de voorgevel, 2,3 m breed, tot NAP +9,2.
- **Ingangsportaal** daarvoor, 2,7 m breed, tot NAP +4,0, met een bekroning tot NAP +5,1.
- **Dakruiter** in het vlak van de voorgevel:
  - een onderbouw van 2,2 m met het uurwerk tot NAP +10,0;
  - een kroonlijst;
  - een lantaarn van 2,0 m met een rondboognis per zijde, tot NAP +12,0;
  - een tweede kroonlijst tot NAP +12,3. Het DSM geeft daar 12,3.
  - een achtkante spits die onderaan uitwaaiert, tot NAP +17,4, met een dakje op elke hoek van de kroonlijst.
- **Vensters en deuren als blinde nissen** van 0,4 m met een top van 45 graden; de rondbogen zijn benaderd:
  - vijf rondboogvensters van 1,2 m per langsgevel, tussen de lisenen;
  - twee hoge vensters naast de risaliet;
  - de gekoppelde vensters en de oculus in de risaliet;
  - de rondboogdeur met bovenlicht in het portaal.

## Geschat en weggelaten

**Geschat:**

- de hoogtes van de dakruitergeledingen en de spitstop. Ze komen uit een frontale foto uit 1950, geschaald op de goothoogte. Het DSM geeft 16,9 op een pixel van 0,5 m.
- de maten en plaatsen van de vensters, lisenen, risaliet en het portaal, uit foto's.
- de noordgevel: die is gelijk aangenomen aan de zuidgevel, want er is geen foto van.
- de makelaar, die is grover gemaakt dan in het echt.

**Weggelaten:**

- de windvaan;
- de uurwerkplaat, de sierbanden, de sluitstenen en de regenpijpen: minder dan 0,3 m reliëf;
- het hekwerk in de lantaarn: een leuning;
- de ontluchtingspijpen op het dak: dunner dan 0,9 m;
- de lage aanbouwen aan de westkant. Dat zijn eigen BAG-panden (0079100000383610 en 1970100011137577); ze blijven als PDOK-gebouw staan.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 45 tegen 46 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,32 tot 0,65 m boven de voet, mediaan 0,45.

Het enige pand onder het model is het kerkpand. De lage aanbouwen aan de westkant zijn in PDOK lage blokken, net als in het AHN.

## Bronnen

- [Reliwiki: Munnekezijl, Methardusstraat 42 - Ned. Herv. Kerk](https://www.reliwiki.nl/index.php/Munnekezijl,_Methardusstraat_42_-_Ned._Herv._Kerk)
- Foto's op Wikimedia Commons:
  - Munnekezijl - hervormde kerk.jpg
  - N H Kerk Munnekezijl.JPG
  - Nederlands Hervormde Kerk in Munnekezijl, 11-04-1990, signatuur 67217 en 67218
  - Exterieur - Munnekezijl - 20161292 - RCE.jpg
- [OpenStreetMap way 275245254](https://www.openstreetmap.org/way/275245254)
- BAG-pand 0079100000357716 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357716)
- AHN dsm_05m en dtm_05m via PDOK, PDOK-luchtfoto
