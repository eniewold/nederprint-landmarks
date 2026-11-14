# Rehoboth (Teuge)

Rehoboth is een klein evangelisatiegebouw aan de Rijksstraatweg in Teuge, gemeente Voorst, en een rijksmonument (523350). F.G. Haverkamp bouwde het in 1907 in overgangsarchitectuur voor bijeenkomsten van leden van de Nederlands Hervormde kerk. Het is een zaalkerk van één bouwlaag onder een zadeldak met overstekende windveren; de topgevel met de ingang kijkt naar de straat. Achter de zaal staan een plat afgedekte aanbouw uit 1936 (wachtkamer en vergaderzaal) en een blinde aanbouw uit 1976. Alles is één BAG-pand (bouwjaar 1907).

## Bestanden

- `rehoboth-teuge.glb`: één node `building:kerk`, meters, Y omhoog.
- `rehoboth-teuge.json`: catalogusitem.
- `rehoboth-teuge-1-1000.stl` en `rehoboth-teuge-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in de zaal, op RD 200073,68, 471946,06 en NAP +5,65. Volgens het AHN ligt het maaiveld op NAP +5,57 tot +5,76 rond het gebouw. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De twaalf `groundSamplePoints` liggen 0,5 tot 0,8 m buiten de gevels:

- twee voor de voorgevel;
- drie langs elke zijgevel van de zaal en de aanbouw;
- drie achter de aanbouwen.

De X-as loopt langs de zijgevels: -27,9 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG. -X wijst naar de voorgevel aan de Rijksstraatweg, +Y naar het noord-noordoosten.

## Onderdelen

- **Zaal**: 9,3 bij 6,02 m (BAG) onder één zadeldak. De helling is 0,96, dus 43,8 graden (3D BAG 0,95 en 0,97). De nok ligt op NAP +12,30 (3D BAG 12,29 tot 12,31), het dakvlak snijdt de zijgevels op +9,41.
- **Overstekken**: langs de zijgevels 0,35 m met een onderkant van 45 graden (de bakgoot). De windveren steken 0,35 m voor de voorgevel en 0,2 m achter de achtergevel uit. Daar is de dakplaat aan de buitenrand 0,35 m dik en loopt de onderkant onder 54 graden terug naar de gevel.
- **Schoorsteen**: 0,9 bij 0,9 m aan de noordkant van de achtergevel, tot NAP +11,8 (AHN-piek, foto van de noordkant).
- **Aanbouw 1936**: 4,4 bij 7,1 m (BAG), aan de noordkant 1,39 m breder dan de zaal, met een plat dak op NAP +9,35 (AHN 9,2 tot 9,4).
- **Aanbouw 1976**: 2,3 bij 3,15 m (BAG) achter de aanbouw van 1936, met een plat dak op NAP +8,95 (AHN 8,8 tot 9,1).
- **Vensters en deuren** (blinde nissen van 0,35 m met een spitse bovenkant van 45 graden):
  - Voorgevel: de ingang met bovenlicht en boogtrommel (1,2 m breed, tot 3,1 m), twee rondboogvensters van 0,95 m en het halfronde venster in de geveltop.
  - Zuidgevel: één breed rondboogvenster van 1,0 m en twee smalle van 0,7 m.
  - Noordgevel: drie rondboogvensters van 0,75 m.
  - Aanbouw 1936: de gekoppelde ramen in de zuid- en noordgevel, en de deur in de westgevel van het noordelijke uitstek.

## Vervangen panden

- `0285100000107059`: de zaal met de beide aanbouwen.

De buurpanden (onder meer `0285100000105968` ten noordoosten en `0285100000130699` ten zuidoosten) liggen ruim 4 m van het model en raken het niet.

## Geschat en weggelaten

**Geschat:**

- De plaats en maten van de vensters en de deuren. Ze komen uit de frontale foto van de voorgevel (138 px/m) en de schuine foto's van beide zijgevels.
- De overstekken van de goten en de windveren, uit de foto's en het AHN.
- De doorsnede van de schoorsteen; de hoogte en plaats komen uit het AHN.

**Weggelaten:**

- de makelaar met de spits op de voorgevel, het gele sierspant in de geveltop, de gootlijsten en de boeiboorden van de aanbouwen: dunner dan 0,9 m;
- het gepleisterde trasraam, de aanzet- en sluitstenen en de naamstenen: minder dan 0,3 m reliëf;
- de zonnepanelen op de aanbouw van 1936: plat op het dak.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden geeft 0,14 % extra volume en blijft ook in de doorsneden onder 3 %.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (10 naar 9 gebouwen).
- De voet ligt binnen de muren mediaan 0,44 m onder het PDOK-maaiveld (min 0,31, max 0,49).

## Bronnen

- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/523350>
- Wikidata: <https://www.wikidata.org/wiki/Q17600654>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Rehoboth,_Teuge>
- OpenStreetMap: <https://www.openstreetmap.org/way/269057960>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000107059>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
