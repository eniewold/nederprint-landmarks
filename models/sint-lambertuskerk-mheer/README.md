# Sint-Lambertuskerk (Mheer)

Rooms-katholieke parochiekerk Sint-Lambertus naast het kasteel van Mheer (Eijsden-Margraten), gebouwd in 1876-1881 naar ontwerp van Pierre Cuypers. Een neogotische eenbeukige kruiskerk in baksteen, omgekeerd georiënteerd: de toren met ingesnoerde naaldspits en de ingang staan aan de oostzijde, het driezijdig gesloten koor wijst naar het westen (de kasteelkant). Naast het koor liggen lage zijkapellen; aan de noordzijde is dat de kapel van de familie De Loë met een eigen ingang. De grafkapel De Loë op het kerkhof is een eigen BAG-pand en hoort niet bij dit model. BAG en AHN bepalen ligging en hoofdvorm: maaiveld NAP +165,5 m langs de zijgevels, 166,0 m op het kerkhof (noord) en 165,05 m voor de toren; alle hoofddaken hebben de nok op NAP +180,3 m, de top van de torenspits ligt op circa NAP +211,3 m (zonder kruis).

## Bestanden

- `sint-lambertuskerk-mheer.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-lambertuskerk-mheer.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-lambertuskerk-mheer-1-1000.stl` en `sint-lambertuskerk-mheer-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong op de as van de kerk bij de oostmuur van het transept (RD 183529,64 / 310139,07). +X loopt langs de as van het koor naar de toren (oostnoordoost), 18,5 graden linksom van RD-oost, gemeten aan de gevels in de BAG en de nok in het AHN; +Y wijst naar het noordnoordwesten (kerkhof). z = 0 ligt op NAP +165,1 m; de bodem ligt 0,4 m daaronder, zodat de voet ook voor de toren, waar het terrein het laagst is, in het maaiveld staat. `groundOffsetMetres` is -0,4 en de twaalf `groundSamplePoints` liggen langs de zijgevels en voor de koorsluiting, niet op de lagere straat voor de toren.

## Onderdelen

- Schip, 11,2 m breed, drie traveeën: dakvlakken 1,24 (51 graden) van de nok tot de goot op NAP +173,4 m, twee steunberen per zijde, een spitsboogvenster per travee en drie dakkapelletjes met zadeldakje per zijde.
- Transept: 6,7 m breed, armen tot 9,3 m uit de as met schilden; dakvlakken 1,7 (60 graden), goot NAP +174,6 m, kilgoten met het schip en het koor. Groot spitsboogvenster en twee steunberen in elke kopgevel, diagonale hoeksteunbeer aan de zuidoostkant, venster in de oostwand van de zuidarm. Op de kruising een dakruiter: achtkante lantaarn en naald tot circa NAP +185,9 m.
- Koor: 8,1 m breed, driezijdige sluiting met schilden, dakvlakken 1,55, goot NAP +174,0 m, diagonale steunberen op de sluitingshoeken, drie spitsboogvensters en een dakkapel per zijde.
- Zijkapellen naast het koor tot 8,95 m uit de as: lessenaarsdak (helling 0,65) met goot op NAP +170,1 m en schilden op de twee afgeschuinde westgevels, vensters in de lange en schuine gevels, een dakkapel op de zuidkapel.
- Kapelvleugel De Loë op de noordkapel: 2,9 m breed, nok NAP +176,5 m langs de dwarsas, schild naar het noorden, hoog venster in de kop en een steunbeer.
- Laag portaal tegen het noordelijke transept onder een flauw lessenaarsdak (NAP +168,65 m), met deur.
- Toren: onderbouw 4,6 x 6,5 m tot NAP +181,6 m met een schuine versnijding naar de schacht van 5,3 x 5,4 m tot de kroonlijst op NAP +191,0 m; portaalnis tussen de lisenen met deur, gekoppelde vensters op de onderbouw, drie galmgaten en een uurwerknis per zijde. Ingesnoerde achtkante naaldspits: van het vierkant op de kroonlijst naar een achtkant (apothema 1,55 m) op NAP +196,0 m en dan steil tot de top.
- Traptorentje in de hoek van toren en schip: achtkant (apothema 1,05 m) tot NAP +178,7 m met spits tot NAP +184,5 m; diagonale steunberen op de hoeken van schip en toren.

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de versnijding en de stadia van de toren, de knik in de spits tussen de AHN-punten (steile leien geven gaten in het DSM; de top ligt iets boven de hoogste 0,5 m-cel van NAP +210,86 m), de hoogte van het traptorentje en de dakruiter, de dakkapellen, en de maten en hoogtes van vensters, deuren, galmgaten, uurwerk en steunberen. De kapelvleugel De Loë komt uit een nok in het AHN onder de bomen aan de noordwestkant en de luchtfoto; zijn kopgevel is als schild gemodelleerd.
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): de kruisen op spits en dakruiter, het traceerwerk, de rondboogfriezen onder de kroonlijsten, de wijzerplaten zelf, de trap voor de torendeur (zit in het PDOK-terrein) en de grafmonumenten op het kerkhof.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0936100000004383 verdwijnt (7 in plaats van 8 PDOK-gebouwen in de uitsnede); de voet ligt mediaan 0,85 m in het PDOK-maaiveld (min 0,23, max 1,11).
- [Controle op de kaart](http://localhost:3000/kaart/50.78046/5.79173/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Lambertuskerk (Mheer)](https://nl.wikipedia.org/wiki/Sint-Lambertuskerk_(Mheer))
- [OpenStreetMap way 274554120](https://www.openstreetmap.org/way/274554120)
- [Wikimedia Commons: Sint-Lambertuskerk, Mheer](https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk,_Mheer) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0936100000004383](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000004383)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
