# Gereformeerde Kerk (Onstwedde)

Gereformeerde kerk (PKN) aan de Dorpsstraat 5 in Onstwedde (gemeente Stadskanaal, Groningen), Reliwiki 01113, geen monumentstatus. De gemeente is in 1835 gesticht, een jaar na de Afscheiding. De kerk is in 1869 gebouwd en in 1927 uitgebreid en verbouwd. Het is een bakstenen kerk met een schip onder een zadeldak, lisenen en spitsboogvensters. Aan de straatkant (oostzuidoost) staat een voorgevel met hoekpostamenten en holle vleugelstukken naar een vierkante toren, die half vóór de gevel staat. De toren heeft een wit hoofdgestel, een balustrade, een achtkante open lantaarn en een klokvormige achtkante spits met een windhaan. Achter het schip ligt een dwarsschip onder een schilddak, met in de oksels aan de voorkant twee lage portalen. Daarachter liggen, via een platte gang met een lichtstraat, een achterzaal onder een zadeldak dwars op de as, een platte tussenbouw en een lange, schuin geplaatste zaal met een lessenaar aan de kop. Die horen bij hetzelfde BAG-pand en staan dus in het model.

Hoogtes (NAP):
- maaiveld +4,7 m (AHN-DTM 4,7 tot 4,8 rond de kerk, 4,5 tot 4,6 achter de zalen);
- goot van het schip +10,8 m, nok +14,45 m (AHN-DSM 14,42 tot 14,47);
- goot van het dwarsschip +10,85 m, nok +14,52 m;
- hoofdgestel van de toren +17,7 m, balustrade +18,9 m, kroonlijst van de lantaarn +20,84 m;
- top van de spits +24,3 m (AHN-DSM 22,4 m op 0,5 m; de windhaan staat daar nog boven);
- nok van de achterzaal +11,42 m, nok van de lange zaal +11,45 m, platte delen +7,3 tot +7,74 m.

- Oorsprong RD 265940,168 / 562003,205, in de kruising van schip en dwarsschip. De X-as wijst langs de nok van het schip naar de toren (`xAxis` [0,91496, -0,403545], -23,8° vanaf oost, uit de BAG-gevels en de nokken in het AHN-DSM). Het modelmaaiveld ligt op NAP +4,7 m, de voet 0,3 m daaronder, met `groundOffsetMetres` -0,45. De twaalf `groundSamplePoints` liggen 0,6 tot 1 m buiten de gevels van de kerk: voor de toren, langs beide zijgevels van het schip, voor de portalen en voor beide kopgevels van het dwarsschip.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 10 m breed onder een zadeldak van 36,5°, doorlopend tot de nok van het dwarsschip, met twee lisenen per zijgevel;
  - dwarsschip van 10,2 bij 19,8 m onder een schilddak met langsvlakken van 35,8° en kopschilden van 41,3°, met twee lisenen per kopgevel;
  - twee portalen van 1,9 bij 1,85 m in de oksels van schip en dwarsschip, met een hoekschild van 35° en een deur in de oostgevel;
  - voorgevel met hoekpostamenten van 1,15 m tot NAP +12,5 m, met een dekplaat als kraag van 45°, en holle vleugelstukken van NAP +12,1 m aan het postament tot +13,6 m tegen de toren;
  - toren:
    - schacht van 3,74 m tot NAP +17,2 m;
    - wit hoofdgestel als kraag van 45°;
    - balustrade als dichte borstwering tot NAP +18,9 m;
    - achtkante lantaarn van 2,1 m over de vlakken, met acht galmgaten als nis en een kroonlijst als kraag tot 2,5 m;
    - klokvormige achtkante spits van 2,3 m aan de voet tot de punt op NAP +24,3 m, uit zes afgeknotte piramides;
  - gang tussen dwarsschip en achterzaal, plat, met een lichtstraat van 1,4 m breed onder een zadeldakje van 45°;
  - achterzaal van 9 bij 15,85 m onder een zadeldak van 26°, dwars op de as;
  - platte tussenbouw op NAP +7,53 m;
  - lange zaal van 11,35 m breed onder een zadeldak van 26,6° tussen topgevels, met aan de zuidwestkop een lessenaar van NAP +6,95 tot +7,8 m.
- Gevelreliëf als blinde nissen. Spitsbogen hebben een top van 50°, deuren een schuine bovenkant van 50°:
  - schip: drie spitsboogvensters per zijgevel (de voorste is blind, met een klein raam erin);
  - dwarsschip: drie hoge spitsboogvensters per kopgevel en één in de oostgevel van elke arm;
  - toren: deur met wit kozijn, twee smalle spitsboogvensters en daarboven één;
  - portalen: een deur in de oostgevel.

Geschat uit foto's en aannames:
- de maten van de toren boven het dak, de lantaarn, de spits, de postamenten en de vleugelstukken. Die zijn gemeten op de frontale foto op Commons, geschaald op de breedte van de voorgevel en de toren in de BAG, en gecontroleerd tegen het AHN-DSM (22,4 m in de spits);
- de toren staat op de as van het schip; de BAG legt hem 0,33 m verder naar het noorden, maar op de foto's is de voorgevel symmetrisch;
- de vensters in de noordkopgevel van het dwarsschip (gelijk aan de zuidkant genomen) en de plaats en maten van alle vensters en deuren;
- de lange zaal, de achterzaal en de tussenbouw hebben geen gevelreliëf: daar zijn geen foto's van.

Weggelaten:
- de spijlen en hoekpaaltjes van de balustrade (dicht gemaakt) en de makelaar en windhaan op de spits;
- de witte banden op de toren, de ventilatieopeningen in de vleugelstukken, de regenpijpen en de stoep voor de deur (minder dan 0,3 m reliëf);
- de zonnepanelen op de lange zaal.

- Printbestanden: `gereformeerde-kerk-onstwedde-1-100.stl` en `gereformeerde-kerk-onstwedde-1-1000.stl`.
- BAG-pand: 0037100000017695 (kerk, toren, portalen, gang, achterzaal, tussenbouw en lange zaal).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (27 tegen 28 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,36 tot 0,72 m boven de voet (mediaan 0,55).
- [Controle op de kaart](http://localhost:3000/kaart/53.03340/7.04088/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Onstwedde,_Dorpsstraat_5_-_Gereformeerde_Kerk) (gegevens en foto's van alle kanten);
  - foto's op Wikimedia Commons: [voorgevel (1)](https://commons.wikimedia.org/wiki/File:Onstwedde_-_gereformeerde_kerk_(1).jpg), [voorgevel (2)](https://commons.wikimedia.org/wiki/File:Onstwedde_-_gereformeerde_kerk_(2).jpg) en [vanaf de straat](https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_Onstwedde_(30750734542).jpg);
  - [OpenStreetMap](https://www.openstreetmap.org/way/286378302);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017695);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
