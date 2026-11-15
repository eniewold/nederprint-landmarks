# Sint-Brigidakerk (Noorbeek)

Rooms-katholieke parochiekerk Sint-Brigida aan de Pley in Noorbeek (Eijsden-Margraten), rijksmonument. De kerk staat op een kunstmatige kerkheuvel met een kerkhof en een mergelstenen keermuur. De onderbouw van de toren is 11e/12e-eeuws, het mergelstenen schip 13e-eeuws en rond 1400 en in de 16e eeuw gotisch verbouwd; het portaal en de bijruimtes naast de toren zijn in 1847 in baksteen gebouwd, de sacristie en de bij-sacristie naast het koor bij de restauratie van Willem Sprenger (1903-1913). Het BAG-bouwjaar 1903 hoort bij die restauratie. De Brigidakapel ten oosten van het koor is een eigen BAG-pand en hoort niet bij dit model.

BAG en AHN bepalen ligging en hoofdvorm: maaiveld NAP +144,0 m aan de west- en zuidzijde, oplopend tot 144,6 m aan de oostkant van de kerkheuvel; nok van het schip NAP +158,65 m, top van de torenspits circa NAP +180,9 m (zonder kruis).

## Bestanden

- `sint-brigidakerk-noorbeek.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-brigidakerk-noorbeek.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-brigidakerk-noorbeek-1-1000.stl` en `sint-brigidakerk-noorbeek-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong in het schip (RD 184766 / 308827). +X loopt langs de as van de toren naar het koor (oostnoordoost), 30,8 graden linksom van RD-oost, gemeten aan de zijbeukmuren in de BAG en de nok in het AHN; +Y wijst naar het noordnoordwesten. z = 0 ligt op NAP +143,7 m; de bodem ligt 0,3 m daaronder. `groundOffsetMetres` is -0,3 en de twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels, op de kerkheuvel en niet op de lagere Pley ten oosten van de keermuur.

## Onderdelen

- Toren: 6,4 x 6,65 m tot de goot op NAP +163,4 m, met een kraag van 45 graden onder de dakvoet. Gekoppelde galmgaten op elke zijde en lichtspleten op de lagere geleding. Geknikte leien spits: een lage vierkante rok tot een achthoek (apothema 2,3 m) op NAP +167,4 m, daarboven een steile achtkante naald.
- Schip: lichtbeuk 7,4 m breed, zadeldak met dakvlakken 1,5 (56 graden) van de goot op NAP +153,1 m tot de nok; kleine vensters in de lichtbeuk boven de zijbeukdaken, drie dakkapelletjes op de zuidzijde en twee op de noordzijde.
- Zijbeuken onder een lessenaarsdak: de zuidbeuk (4,65 m breed, helling 0,34, goot NAP +150,1 m) en de smallere noordbeuk (3,4 m, helling 0,6, goot NAP +149,45 m), elk met steunberen en een spitsboogvenster per travee.
- Portaal en bijruimte uit 1847 naast de toren aan de zuidzijde, onder een lessenaarsdak in het verlengde van de zuidbeuk, met deur en vensters.
- Koor: 6,1 m breed, driezijdige sluiting met schilden, dakvlakken 1,78, goot NAP +152,82 m, nok NAP +158,25 m; diagonale steunberen op de hoeken, spitsboogvensters in de sluiting en boven de sacristieën, een dakkapel per zijde.
- Sacristie ten noorden van het koor onder een schilddak (helling 1,0, goot NAP +147,5 m) met afgeschuinde noordoosthoek, platte aanbouwen tussen sacristie, koor en noordbeuk, en een platte bij-sacristie ten zuiden van het koor.

## Geschat en weggelaten

- Geschat uit foto's: de knik in de spits (steile leien geven gaten in het DSM; de top ligt iets boven de hoogste 0,5 m-cel van NAP +180,7 m), de maten en hoogtes van vensters, galmgaten, deuren, steunberen en dakkapellen, en de indeling van het portaal naast de toren (zijn zuidkant staat deels onder een boom in het AHN).
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): de kruisen op spits en koor, de wijzerplaten op de spits, het traceerwerk, de waterlijsten tussen de torengeledingen, de schoorsteen bij de sacristie (staat op oude foto's, niet in het AHN), de keermuur, de trappen en de grafkruisen op het kerkhof.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 0936100000008003 verdwijnt (39 in plaats van 40 PDOK-gebouwen in de uitsnede); de voet ligt mediaan 0,67 m in het PDOK-maaiveld (min 0,31, max 0,92).
- [Controle op de kaart](http://localhost:3000/kaart/50.76862/5.80909/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Brigidakerk (Noorbeek)](https://nl.wikipedia.org/wiki/Sint-Brigidakerk_(Noorbeek))
- [OpenStreetMap way 274553534](https://www.openstreetmap.org/way/274553534)
- [Wikimedia Commons: Sint-Brigidakerk (Noorbeek)](https://commons.wikimedia.org/wiki/Category:Sint-Brigidakerk_(Noorbeek)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 0936100000008003](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000008003)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
