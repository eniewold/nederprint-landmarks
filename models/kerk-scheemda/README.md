# Kerk Scheemda (Scheemda)

De hervormde kerk van Scheemda, ook de Scheemder Kerk genoemd (rijksmonument 33077), is een laatgotische zaalkerk van baksteen met een driezijdige koorsluiting. Volgens een tekstband op de orgeltribune is ze in 1515 gebouwd, nadat het dorp voor het water van de Dollard was verplaatst; de fundamenten van de dertiende-eeuwse voorganger liggen bij de A7 (het Ol Kerkhof). De kerk was gewijd aan Sint-Bartholomeus en is sinds 2001 van de Stichting Oude Groninger Kerken. Boven de westingang kwam in 1888 een venster "in oude stijl" met het beeld van een bijbellezende vrouw.

Ten noordwesten van de kerk, aan de overkant van de Oosterstraat, staat de vrijstaande toren: een zadeldak tussen trapgevels en een opengewerkte zeskantige lantaarn op de nok. Lantaarn en toegangsomlijsting komen uit 1887-1888.

## Bestanden

- `kerk-scheemda.glb`: kaartmodel in meters met twee gesloten nodes, `building:kerk` en `building:toren`.
- `kerk-scheemda.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-scheemda-1-1000.stl` en `kerk-scheemda-1-100.stl`: printmodellen in millimeters, met kerk en toren als twee losse delen.
- Generator: `scripts/generate-kerk-scheemda.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (260926,9; 577952,3), op de nok van de kerk, ongeveer halverwege de westgevel en de oostzijde van het koor. Hij ligt op NAP +3,75 m, het kerkhof langs de langsgevels (AHN-DTM 3,6 tot 4,0). Voor de westgevel loopt het maaiveld af tot 3,25 naar de weg.

- Lokale +X loopt langs de nok naar het oosten, 10,14 graden ten noorden van oost (xAxis 0,984381; 0,176054). Die richting komt uit de zuid- en westgevel van de BAG-contour; de nok ligt in het AHN-DSM op v = 0 en loopt daar evenwijdig mee.
- Lokale +Y wijst naar het noorden.
- `groundOffsetMetres` is -0,3.

De toren staat 12,24 graden gedraaid ten opzichte van de kerk, met het midden van de romp op (-31,73; 28,18), RD (260890,71; 577974,46). Het maaiveld rond de toren ligt op NAP +2,68 m, 1,07 m lager dan het kerkhof. Daarom ligt de vlakke modelvoet op -1,5 m.

Het model vervangt BAG-pand 1895100000015214 (de kerk) en 1895100000013452 (de toren met de lage aanbouw).

De elf maaiveldpunten liggen op het kerkhof, 0,8 tot 0,9 m buiten de langsgevels en voor de koorsluiting. Voor de westgevel en bij de toren staan bewust geen punten: met die lagere punten zakt de kerk tot 1 m weg.

## Onderdelen

- **Kerk**: 29,2 m lang van de westgevel tot de oostzijde van het koor en 10,3 m breed (BAG). De noordgevel ligt in de BAG west van de traptoren 0,2 m verder naar binnen dan oost ervan; het model neemt het gemiddelde.
- **Dak**:
  - langsvlakken van 51,8 graden (1,272 m per m) met de nok op NAP +21,06 m (AHN-vlakfit, 3D BAG 51,9 graden);
  - een schild van 55,9 graden boven de westgevel, met het nokeinde 4,6 m achter de gevel;
  - drie schilden van 46,4 graden boven de koorsluiting, vanaf NAP +14,75 m op de muur;
  - 0,35 m overstek; de onderkant van het overstek volgt het dakvlak, zodat het zonder steun printbaar is.
- **Makelaars**: op beide nokeinden een blok van 0,9 m, 0,9 m boven de nok (de witte blokjes op de luchtfoto).
- **Luikkapel**: op het oostelijke koordakvlak, 1,3 m breed, met de voorzijde 1,0 m boven het dakvlak en een zadeldakje van 45 graden.
- **Westgevel**: de stenen deuromlijsting met fronton (2,4 m breed, tot 4,55 m) met de deur, en daarboven het spitsboogvenster met de beeldnis.
- **Zuidgevel**: vier hoge spitsboogvensters.
- **Noordgevel**:
  - drie hoge spitsboogvensters;
  - de dichtgezette spitsboogingang;
  - de traptoren (BAG-uitbouw 2,76 m breed en 1,1 m diep) met een lessenaarsdak van 45 graden tegen de gevel en een klein venster.
- **Koorsluiting**: een spitsboogvenster in elke zijde; de oostzijde heeft een hoger venster boven de deur.
- **Toren**: romp van 8,69 bij 8,76 m (BAG).
  - Zadeldak van 56 graden (1,5 m per m) met de nok op NAP +21,95 m en de goot op NAP +15,38 m (DSM-vlakfit), 0,3 m overstek langs de goten.
  - Trapgevels van 0,6 m dik op de kopse zijden (WZW en ONO): vier treden van 0,95 m per kant en een middenstuk tot NAP +22,7 m (DSM). In elke trapgevel een ronde nis.
  - Topgevel met uurwerk in de gevel naar de kerk (ZZO): 4,4 m breed, top op NAP +19,35 m (DSM), een eigen dakje van 61 graden dat in het hoofddak doorloopt, en een pinakel op de top.
  - Twee rondboogalmgaten in elke zijde, van NAP +10,9 tot +14,2 m.
  - De ingang in de ZZO-gevel: stenen omlijsting met fronton, 2,8 m breed.
  - Een lage aanbouw met plat dak (NAP +5,75 m) tegen de NNW-gevel.
- **Lantaarn**: zeskantig op de nok, met een voet van 2,1 m, een lantaarn van 1,8 m met een boognis in elke zijde, een kroonlijst op een kraag van 45 graden, een zeskantige spits tot NAP +27,4 m en een naald tot NAP +28,8 m. De DSM-top ligt op NAP +28,0 m.

## Geschat en weggelaten

De contouren komen uit de BAG. Met vlakfits op het AHN-DSM (0,5 m) zijn bepaald:

- de dakvlakken en de nok van de kerk;
- het torendak;
- de hoogtes van de trapgevels, de topgevel en de lantaarn.

De 3D BAG is gebruikt als controle. De luchtfoto gaf de plaats van de makelaars en de luikkapel.

Uit foto's geschat zijn:

- de plaats en maten van de vensters, deuren en almgaten;
- de deuromlijstingen van kerk en toren;
- de hoogte en het dak van de traptoren; die zit op de foto's achter bomen;
- het aantal treden van de trapgevels (in het echt circa acht kleine per kant, hier vier van 0,95 m);
- de vorm van de lantaarn, de spits en de naald;
- de maat van de luikkapel en de makelaars.

Alle ronde bogen zijn als nis met een spitse top van 50 graden gemodelleerd. De open lantaarn is dicht, met nissen van 0,22 m: open zou ze uit staafjes onder 0,9 m bestaan.

Weggelaten op 1:1000:

- de gevelsteen boven de torendeur en het smalle lichtgat;
- de vazen op de deuromlijstingen;
- de goten en regenpijpen;
- de muurankers;
- het hek rond het kerkhof en de grafzerken.

## Controle

De generator controleert dat kerk en toren elk één gesloten manifold met genus 0 zijn. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten, en op 1:1000 per onderdeel het volume en de doorsneden na overhangopvulling (minder dan 3 % toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 44 PDOK-gebouwen in de uitsnede, zonder 46.

Binnen de muren ligt de voet mediaan 0,59 m onder het PDOK-maaiveld (max 0,90). Het minimum van -0,37 m valt in de toren: daar ligt het maaiveld 1,07 m lager dan het kerkhof. De toren loopt door tot de modelvoet op -1,5 m en staat dus ruim 1 m in het terrein.

## Bronnen

- [3D BAG pand 1895100000015214](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000015214) en [1895100000013452](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000013452), en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contouren en dakvlakken ter controle.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de schilden, de makelaars en de luikkapel.
- [Rijksmonument 33077](https://monumentenregister.cultureelerfgoed.nl/monumenten/33077).
- [Wikipedia: Kerk van Scheemda](https://nl.wikipedia.org/wiki/Kerk_van_Scheemda): de bouwgeschiedenis, de traptoren en de toren.
- [Wikimedia Commons: Nederlands Hervormde Kerk, Scheemda](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Scheemda): foto's van alle kanten, waaronder RCE-opnamen (zie `sources` in de JSON).
