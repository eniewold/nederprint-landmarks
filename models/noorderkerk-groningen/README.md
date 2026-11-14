# Noorderkerk (Groningen)

De Noorderkerk staat aan de Akkerstraat 28 in Groningen. Architectenbureau Kuiler en Drewes ontwierp hem als gereformeerde kerk, en hij werd in 1920 in gebruik genomen. Na de vrijmaking van 1944 werd hij vrijgemaakt gereformeerd. De laatste dienst was in maart 2008. Daarna is de kerk verbouwd tot appartementen, met nieuwbouw rond het koor.

Het is een kruiskerk op een centraliserende plattegrond:

- een schip met een voorgevel tussen twee lage vierkante torens;
- een korte koorarm met een driezijdige sluiting;
- een smaller dwarsschip met veelhoekige koppen;
- op de kruising een dakruiter.

Reliwiki noemt hem een belangrijk werk in het oeuvre van het bureau.

## Bestanden

- `noorderkerk-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (kerk en nieuwbouw samen).
- `noorderkerk-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `noorderkerk-groningen-1-1000.stl` en `noorderkerk-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-noorderkerk-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (233201,25; 582981,75), op de kruising van de nokken onder de dakruiter. Hij ligt op maaiveldniveau, NAP +2,45 m. Het AHN-maaiveld ligt in de Akkerstraat voor de kerk op NAP +2,37 tot +2,46 m en langs de zijkanten en achter de kerk op +2,55 tot +2,75 m.

- Lokale +X loopt langs de kerkas, van de voorgevel naar het koor, 36,9 graden ten noorden van oost (xAxis 0,799685; 0,60042). In het AHN-DSM ligt de nok van schip en koorarm op die lijn, en de twee torentoppen liggen er symmetrisch omheen (v = -9,74 en +9,68).
- Lokale -X wijst naar de Akkerstraat: de voorgevel staat op x = -21,4.
- De vlakke modelvoet ligt 0,3 m onder z = 0, en `groundOffsetMetres` is -0,7 (zie Controle).

Het model vervangt BAG-pand 0014100010956271. Dat pand omvat de kerk en ook de nieuwbouw van de appartementen, die daarom ook in het model staat.

Dertien maaiveldpunten liggen 0,6 tot 1 m buiten de gevels:

- in de Akkerstraat voor de voorgevel, de torens en de portalen;
- in de stegen langs het schip en voor de koppen van het dwarsschip;
- voor de zuidoostgevel van de nieuwbouw en op de binnenplaats achter de kerk.

## Onderdelen

Hieronder zijn de maten in het bouwstelsel (u, v) gegeven, met de oorsprong op de kruising. Hoogtes zijn in NAP.

- **Schip en koorarm**: muren op v = ±9,4 (AHN). Het zadeldak heeft een helling van 45 graden (AHN 1,0 tot 1,03 m per m) en de nok ligt op +21,97 m. Het dakvlak eindigt op v = ±6,5. Daarbuiten ligt tot de muur een vlakke rand op +15,3 m (3D BAG-vlakken 15,24 tot 15,61).
  - De koorsluiting is een halve regelmatige achthoek om (7,2; 0) met apothema 9,4 m. De kopgevel staat op u = 16,6.
  - De dakvlakken van de sluiting lopen door het nokeind op u = 8,5: het kopvlak met helling 0,95, de schuine vlakken met 0,92 (3D BAG).
- **Dwarsschip**: de as ligt op u = -0,25 (AHN-nok) en het dwarsschip is 13 m breed. Beide koppen zijn vijfzijdig, als vijf zijden van een twaalfhoek om v = ±8,1 met apothema 6,5 m. De middenzijde staat op v = ±14,6. De hoekpunten vallen op de steunberen van de BAG.
  - De dakvlakken lopen door het nokeind op v = ±6,85 en +21,97 m. De zijvlakken hebben een helling van 1,07, de schuine vlakken 1,0 en 0,97, het kopvlak 0,97 (AHN: 20,9 op v = 8 tot 15,1 op v = 14). De goot ligt op +14,4 tot +15,0 m.
  - Elke kop heeft vier steunberen van 1,15 m breed en 1,0 m uit de gevel. Ze lopen tot +9,8 m, met een schuine kop van 50 graden (AHN 7,5 tot 10,1).
  - In elke zijde zit een rozet in een rondboognis onder de goot, met een venster daaronder.
  - Voor de zuidoostkop staat een plat portaal tot +7,2 m (BAG-uitbouw, AHN 7,1 tot 7,3).
- **Voorgevel**: een topgevel tussen de torens, met een stenen afdekking 0,35 m boven het dakvlak. Hij heeft een groot rondboogvenster in het midden, twee smalle vensters ernaast en de middendeur.
- **Torens**: 5,9 m in het vierkant (BAG).
  - De romp loopt tot +19,0 m.
  - Het steile vierzijdige leien tentdak loopt tot +31,3 m (AHN-toppen 31,33 en 31,35, helling 76 graden).
  - Op elke zijde staat een rondboogtopgevel van 4,0 m breed en 0,7 m diep tot +21,6 m (AHN-rand 20,7 tot 21,5), met een rondboogopening.
  - De voor- en buitenzijde hebben elk twee smalle hoge vensters.
  - Naast de torens liggen vlakke dakjes op +18,0 m (3D BAG).
  - Voor elke toren staat een ingangsportaal van 1,1 m diep met een topgevel van 49 graden tot +8,3 m (BAG en AHN 6,6 tot 8,3).
- **Dakruiter**: staat op de kruising. Hij heeft een vierkante leien voet van 2,6 m en een achtzijdige lantaarn met galmborden tot +25,0 m. Daarboven zit een kroonlijst op een kraag van 45 graden, en daarop een klokvormige kap tot +27,35 m (AHN 24,9 rond de lantaarn, 27,0 in het midden).
- **Nieuwbouw van de appartementen** (3D BAG en AHN):
  - een plat blok rond de zuidoostkant van de koorsluiting op +7,05 m;
  - een blok van drie lagen op +9,75 m;
  - een lage strook aan de noordwestkant op +6,9 m;
  - de lange vleugel langs de noordoostgrens (u 17 tot 39,8). Die heeft een zadeldak met de nok op v = 12 en +13,0 m en hellingen van 0,9, met een schild aan de westkop. Aan de zuidkant staan vijf platte dakkapellen op +12,1 m, aan de noordkant een doorlopende dakopbouw op +11,65 m.

## Geschat en weggelaten

De contouren komen uit de BAG en de 3D BAG (LoD2.2). De nokken, goten, dakhellingen en torenhoogtes komen uit het AHN-DSM (0,5 m), het maaiveld uit het AHN-DTM.

Aan de zuidzijde liggen de BAG-gevels van het schip en de zuidoostkop van het dwarsschip ruim een meter binnen het AHN-dak. Daar zijn het AHN en de symmetrie gevolgd.

Uit foto's geschat zijn:

- de vorm en de hoogte van de rondboogtopgevels op de torens;
- de vorm van de dakruiter, de lantaarn en de kap;
- het aantal zijden van de koppen van het dwarsschip (vijf, uit de BAG-steunberen) en van de koorsluiting (drie, uit de AHN-randen);
- de indeling en de maten van alle vensters, rozetten en deuren.

De vensters in de zijgevels van het schip en in de koorsluiting zijn niet op foto's te zien en dus geschat. Alle rondbogen en rozetten zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de pinakel op de dakruiter;
- de consoles en lijsten op de torens (kleiner dan 0,9 m);
- de dakramen van de appartementen;
- de zonnepanelen;
- het lage aanbouwtje tegen de noordgevel van het schip;
- de lessenaarsdakjes van de nieuwbouw (kleiner dan 1,3 m).

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is, zonder ondervlakken boven de voet. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (toename onder 3 %).

Een uitsnede van ±64 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 58 PDOK-gebouwen in de uitsnede, zonder 59.

Onder de nieuwbouw aan de noordkant zakt het PDOK-terrein in de hellingbanen naar de kelder weg (AHN-DTM 1,42 tot 1,78). Met een groundOffset van -0,3 zweefde de voet daar 0,18 m boven het terrein. Met -0,7 ligt de voet mediaan 0,95 m onder het PDOK-maaiveld (min 0,22, max 1,04).

## Bronnen

- [Reliwiki: Groningen, Akkerstraat 28 - Noorderkerk](https://reliwiki.nl/index.php/Groningen,_Akkerstraat_28_-_Noorderkerk): bouwgeschiedenis, oude ansicht en foto's van torens, voorgevel, dwarsschip en dakruiter.
- [OpenStreetMap relatie 3610658](https://www.openstreetmap.org/relation/3610658).
- 3D BAG [pand 0014100010956271](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010956271): contouren en dakvlakken.
- [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en buurpanden.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nokken, goten, torens en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvormen en de nieuwbouw.
