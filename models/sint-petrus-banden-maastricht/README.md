# Sint-Petrus' Bandenkerk (Heer, Maastricht)

Rooms-katholieke parochiekerk aan de Dorpstraat in Heer, ontworpen door Caspar Franssen uit Roermond: eerste steen 13 september 1903, gewijd 16 april 1905, rijksmonument 506637. Een neoromaanse kruisbasiliek in baksteen met lisenen, rondboogfriezen en leien daken. Het dubbeltorenfront staat aan de straat aan de oostkant (liturgisch west), met een ronde traptoren aan de noordtoren en de vroegere doopkapel (nu Mariakapel) aan de zuidtoren; de halfronde apsis ligt aan de westkant, geflankeerd door twee kleine apsiden aan de zijbeuken. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld circa NAP +57,3 m, nok van schip en transept NAP +78,2 m, top van de torenspitsen NAP +99,3 m.

## Bestanden

- `sint-petrus-banden-maastricht.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-petrus-banden-maastricht.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-petrus-banden-maastricht-1-1000.stl` en `sint-petrus-banden-maastricht-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong midden op de kerkas op maaiveld (RD 178932,46 / 316794,54), ongeveer halverwege apsis en torenfront. +X loopt langs de nok naar het torenfront (oost), 10,67 graden rechtsom van RD-oost, evenwijdig aan de BAG-gevels van de zijbeuken en de 3D BAG-dakvlakken; +Y wijst naar het noorden. Het model staat 0,3 m in het maaiveld (`groundOffsetMetres`) op twaalf `groundSamplePoints` voor het torenfront, langs beide zijbeuken, bij de apsis, de sacristie en de transeptgevels; de vlakke onderkant ligt op -0,6 m.

## Onderdelen

- Schip en koor onder één zadeldak: muren 10,5 m uit elkaar, nok 20,87 m, helling 45 graden, goot 15,67 m; westgevel boven de apsis en voorgevel tussen de torens als topgevel. Drie dakkapellen per dakschild.
- Transept van 10,6 m breed met dezelfde nok, topgevels met roosvenster, twee hoge vensters en een venster in de geveltop, hoeksteunberen van 1 m met afzaat; één dakkapel per dakvlak per arm.
- Zijbeuken met lessenaarsdak van 10,6 m tegen de lichtbeuk naar 7,5 m aan de buitenmuur (helling 0,57); twee vensters per travee, gepaarde lichtbeukvensters, en midden tussen transept en torens aan elke kant een schoorwand op het zijbeukdak met een pijler buiten de muur.
- Twee vierkante torens van 6,3 m met hoeklisenen, portaal, vensters per geleding en gepaarde galmgaten op alle zijden, kroonlijst op een kraag van 45 graden tot 32,0 m en een vierzijdige tentspits tot 42,0 m.
- Ronde traptoren (straal 1,2 m) aan de noordtoren met kegeldak tot 24,5 m; veelhoekige doopkapel aan de zuidtoren (muren 4,5 m, dak tot 6,3 m).
- Middenrisaliet van 0,7 m tussen de torens met hoofdportaal, twee hoge vensters en roosvenster, met een afzaat tot 14,2 m.
- Halfronde apsis (straal 4,45 m) met kegeldak van 12,45 tot 16,9 m en vijf vensternissen; kleine apsiden aan beide zijbeuken met kegeldak van 5,9 tot 8,3 m.
- Sacristie aan de zuidkant van het koor met zadeldak (nok 10,2 m) en een schild op het westen; plat bergingsgebouwtje van 3,2 m aan de noordkant.

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de traptoren en de doopkapel (die staat niet in de BAG-contour; hoogte uit het DSM), de schoorwanden, het middenrisaliet, de kroonlijst onder de spitsen, de plaats van de dakkapellen, en maten en hoogtes van alle vensters, galmgaten en portalen.
- Weggelaten (kleiner dan 0,9 m): rondboogfriezen, waterlijsten, plinten, kruisen en windhanen op de spitsen en de topgevels, wijzerplaten, de schoorsteen bij het transept, de trappen voor de portalen en regenpijpen. De oude kerk van Soiron en de pastorie aan de Oude Kerkstraat zijn eigen panden en blijven PDOK.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0935100000037888 verdwijnt (39 naar 38 PDOK-gebouwen); de voet (z = 0) ligt mediaan 0,50 m in het PDOK-maaiveld (min 0,36, max 0,71). De doopkapel staat niet in de BAG-contour en vervangt dus geen PDOK-pand; de aangrenzende woningen aan de Dorpstraat blijven PDOK.
- [Controle op de kaart](http://localhost:3000/kaart/50.84051/5.72696/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Petrus' Bandenkerk (Maastricht)](https://nl.wikipedia.org/wiki/Sint-Petrus'_Bandenkerk_(Maastricht))
- [Wikimedia Commons: Sint-Petrus' Bandenkerk (Heer, Maastricht)](https://commons.wikimedia.org/wiki/Category:Sint-Petrus'_Bandenkerk_(Heer,_Maastricht)) (foto's alleen bekeken, niet opgenomen)
- [Rijksmonumentenregister 506637](https://monumentenregister.cultureelerfgoed.nl/monumenten/506637)
- [3D BAG pand 0935100000037888](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000037888)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
