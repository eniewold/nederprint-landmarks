# Petruskerk (Pieterburen)

De Petruskerk aan de Hoofdstraat in Pieterburen is een gotische bakstenen kerk uit de eerste helft van de vijftiende eeuw (BAG: 1425). Hij is eigendom van de Stichting Oude Groninger Kerken; kerk en toren zijn rijksmonument.

- Het schip heeft vier traveeën onder een zadeldak; het koor is even breed maar hoger en heeft een driezijdige sluiting onder een schilddak.
- Begin zeventiende eeuw kwam er een noordelijke dwarsbeuk bij.
- De losse middeleeuwse toren is begin negentiende eeuw gesloopt. De huidige vierkante toren met balustrade en achtkante dubbele lantaarn is in 1805-1808 tegen de westgevel gebouwd, in opdracht van jonker Goosen Geurt Alberda van de borg Dijksterhuis.

## Bestanden

- `petruskerk-pieterburen.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `petruskerk-pieterburen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `petruskerk-pieterburen-1-1000.stl` en `petruskerk-pieterburen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-petruskerk-pieterburen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (225758,0; 602014,4), midden tussen de langsgevels, ter hoogte van de derde zuidelijke steunbeer. Hij ligt op NAP +2,35 m, het maaiveld aan de noord- en oostkant (AHN-DTM 2,3 tot 2,45). Aan de zuidkant loopt het kerkhof op tot NAP +2,9.

- Lokale +X wijst naar het oosten (xAxis 1; 0). De nokken van schip en koor liggen in het AHN-DSM binnen 0,1 m op één RD-lijn, de langsgevels in de BAG binnen 0,4 graden.
- Lokale +Y wijst naar het noorden. Het koor staat op +X, de toren op -X en de dwarsbeuk op +Y.
- `groundOffsetMetres` is -0,3.

Het model vervangt BAG-pand 1663100000002000; kerk, toren en aanbouwen zijn samen dat ene pand.

De dertien maaiveldpunten liggen 0,7 tot 1,7 m buiten de muren: vijf langs de zuidgevel, vier langs de noordgevel van schip en koor, twee langs de dwarsbeuk, en één voor de toren en één voor de koorsluiting.

## Onderdelen

- **Schip**: van de toren tot het koor, 9,4 m breed (BAG).
  - Zadeldak van 54,9 graden (1,425 m per m, vlakfit op het DSM) met de nok op NAP +16,95.
  - Dakoverstek van 0,3 m op een kraag van 45 graden.
- **Koor**: even breed als het schip, met een driezijdige sluiting (oostwand en twee schuine wanden onder 45 graden, BAG).
  - Nok op NAP +19,45 (3D BAG 19,47), goot op NAP +11,7.
  - Zijvlakken 1,65 m per m; de vlakken van de sluiting lopen naar het eind van de nok, het oostvlak met 1,74 m per m.
  - De westgevel van het koor steekt boven het schipdak uit, met een opstaande rand van 0,3 m.
- **Dwarsbeuk** aan de noordkant: zadeldak van 56 graden met de nok op NAP +17,0, even hoog als het schip, en een topgevel op het noorden.
- **Steunberen**: verjongend van 1,45 tot 1,75 m diep aan de voet tot 0,35 m onder een schuine afdekking net onder de goot.
  - Zuid: één tegen de aanbouw van de toren, drie tussen de traveeën van het schip, één op de overgang naar het koor en één tussen de koortraveeën.
  - Noord: één tussen de koortraveeën.
  - Schuin op de vier hoeken van de koorsluiting.
- **Toren**: 5,6 bij 5,8 m, tot het platte dak op NAP +18,45 (3D BAG).
  - Een kroonlijst op een kraag van 45 graden en een dichte balustrade van 0,9 m dik tot NAP +19,35.
  - Een achtkante dubbele lantaarn:
    - de onderste geleding is 3,4 m breed over de vlakken, tot NAP +22,4, met een lijst;
    - de bovenste geleding is 2,5 m breed, tot NAP +25,8, met een lijst;
    - daarop een koepeltje, een bol en een naald tot NAP +31,3 (DSM-top 31,4).
  - Lage aanbouwen aan de noord- en zuidkant onder een lessenaarsdak van NAP +5,7 tot NAP +8,9.
- **Vensters en deuren** als nissen:
  - Schip zuid: een rechthoekig venster in de westelijke travee en drie spitsboogvensters. Schip noord: één spitsboogvenster.
  - Koor: twee hoge spitsboogvensters per langszijde, één in elk schuin vlak van de sluiting, en in de oostwand een venster boven een deur.
  - Dwarsbeuk: twee vensters en een deur in de noordgevel, en één venster in elke zijwand.
  - Toren: de ingang en twee vensters in de westgevel, een deur in elke aanbouw, twee galmgaten op west, zuid en noord, en een klein venster in de middelste geleding op zuid en noord.

## Geschat en weggelaten

De contouren komen uit de BAG. Met het AHN-DSM (0,5 m) en de 3D BAG zijn bepaald:

- de nokken, dakhellingen en goten van schip, koor en dwarsbeuk;
- de lessenaarsdaken van de aanbouwen;
- de hoogte van de toren en de balustrade;
- de breedte van de lantaarngeledingen, met een radiaal profiel rond het midden van de toren.

Uit foto's geschat zijn:

- de plaats en maten van de vensters, deuren en galmgaten;
- de vorm van de steunberen;
- de verdeling van de lantaarn over geledingen, lijsten, koepel en bol.

Vereenvoudigd voor de print op 1:1000:

- De rondboogvormen zijn als nis met een spitse top van 50 graden gemodelleerd.
- De balustrade is dicht en 0,9 m dik. In het echt is hij open met balusters.
- De lantaarn is dicht, terwijl hij in het echt open geledingen heeft.

Weggelaten op 1:1000:

- de schoorsteen op de westgevel van het koor en de windvanen op koor en dwarsbeuk (kleiner dan 0,9 m);
- de wijzerplaten en de ringen van de bol;
- de knik onderaan het koordak;
- de traptreden voor de oostdeur;
- de grafstenen en de paden op het kerkhof.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en de maaiveldpunten. Op 1:1000 controleert hij ook het volume en de doorsneden na overhangopvulling: geen meetbare toename.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 7 PDOK-gebouwen in de uitsnede, zonder 8.

De voet ligt mediaan 0,66 m onder het PDOK-maaiveld (min 0,28, max 0,89). Het verschil komt van het kerkhof, dat naar het zuiden oploopt.

## Bronnen

- [3D BAG pand 1663100000002000](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000002000) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, steunberen en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de daken, de toren, de lantaarn en het maaiveld.
- [Wikipedia: Petruskerk (Pieterburen)](https://nl.wikipedia.org/wiki/Petruskerk_(Pieterburen)): de bouwgeschiedenis.
- [Wikimedia Commons: Petruskerk (Pieterburen)](https://commons.wikimedia.org/wiki/Category:Petruskerk_(Pieterburen)): foto's van alle kanten, waaronder RCE-opnamen.
- [OpenStreetMap way 273206352](https://www.openstreetmap.org/way/273206352).
