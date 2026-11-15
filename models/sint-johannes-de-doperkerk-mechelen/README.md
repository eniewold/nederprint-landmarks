# Sint-Johannes de Doperkerk (Mechelen)

Rooms-katholieke kerk op de kerkheuvel van Mechelen (gemeente Gulpen-Wittem), rijksmonument 39226, ook bekend als Sint-Jan de Doperkerk. Na de brand van 1568 in 1810-1811 met hergebruik van het oude muurwerk herbouwd en verhoogd naar plannen van Mathias Soiron (bakstenen schip met mergelspeklagen en rondboogvensters), in 1863-1867 westwaarts verlengd met bakstenen pseudotransepten en de westtoren met ingesnoerde naaldspits, en in 1935 voorzien van een nieuwe oostpartij in kunradersteen naar ontwerp van Joseph Cuypers. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld rond de kerk circa NAP +111,66 m, nok van het schip NAP +126,66 m, nok van het koorblok NAP +130,96 m, top van de torenspits circa NAP +143,66 m (zonder kruis en haan).

## Bestanden

- `sint-johannes-de-doperkerk-mechelen.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-johannes-de-doperkerk-mechelen.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-johannes-de-doperkerk-mechelen-1-1000.stl` en `sint-johannes-de-doperkerk-mechelen-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

Oorsprong op de noklijn van het schip ter hoogte van het pseudotransept, op maaiveld (RD 192966,27 / 311992,50). +X loopt langs de kerkas van de toren naar het koor (oostnoordoost), 27,3 graden linksom van RD-oost, gemeten aan de dakvlakken in de 3D BAG en de nokken in het AHN; +Y wijst naar het noordnoordwesten. De bodem steekt 0,3 m onder maaiveld; `groundOffsetMetres` is -0,5, omdat het PDOK-maaiveld aan de straatkant in het zuidoosten tot 0,2 m onder de voet zakte bij -0,3. Het kerkhof loopt van circa NAP +111,7 m aan de zuid- en oostkant op tot +112,5 m aan de noordkant; de `groundSamplePoints` liggen 0,5 tot 1 m buiten de muren.

## Onderdelen

- Schip van 26,4 x 12,0 m, goot 9,0 m en nok 15,0 m boven maaiveld (45 graden), met overstekende goten (onderkant onder 45 graden) en drie rondboogvensters per zijgevel; aan de noordkant boven een lage aanbouw met plat dak.
- Westtoren van 5,6 x 6,2 m met kroonlijst tot 21,3 m, deur, twee ronde vensters en galmgaten op alle vier zijden; ingesnoerde spits: een lage vierzijdige voet op de kroonlijst en een achtzijdige naald tot 32,0 m.
- Bakstenen pseudotransepten (1863) met een dwars zadeldak (nok 11,0 m) en een hoog rondboogvenster in elke kopgevel, en een lager dwars tussenstuk (nok 8,4 m) tot het koorblok.
- Koorblok van 1935, even breed als het schip maar hoger: goot 13,25 m, nok 19,3 m, dwarsarmen met een eigen zadeldak (nok 12,45 m, 40 graden), drie lichtbeuken per zijmuur boven de dwarsarmen, een beeldnis in de oostgevel, een dakkapel op het zuidelijke dakvlak, een schoorsteen in de noordelijke armgevel en een vierkante dakruiter met galmgaten en piramidedak tot 22,8 m op de nok bij de oostgevel.
- Twaalfzijdige apsis (straal 5,8 m, muur tot 9,0 m) met een twaalfzijdig kegeldak onder 50 graden en een fries van nissen; twee driezijdige absidiolen met halve piramidedaken tegen de dwarsarmen.
- Sacristievleugel aan de noordkant (11,6 x 5,6 m, nok 7,9 m, 48 graden) met twee dakkapellen, deur en vensters, een lessenaarsdak tegen de noordarm en een lage aanbouw met plat dak; aan de zuidkant een lage aanbouw met plat dak voor de zuidarm.

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de torenspits (het AHN heeft gaten in de steile leien en geeft alleen minstens 31,5 m boven maaiveld) en de breedte van de spitsvoet, de dakruiter, de dakkapellen, de plaats en maat van vensters, nissen en galmgaten, de absidiolen en de hoogtes van de lage aanbouwen (die uit het AHN, vorm uit de BAG-contour).
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): kruis en haan op toren en dakruiter, de wijzerplaten, de boogfriezen onder de kroonlijst, de mergelspeklagen, de geknikte schouders van de pseudotransept-gevels, de dakgoten en regenpijpen, de trappen en de kerkhofmuur.

## Controle

- Eén gesloten solid (genus 0); printbaar op 1:1000 zonder steun (volumetoename door de overhangopvulling onder 3 %).
- Export op 1:1000: het PDOK-pand 1729100001032369 verdwijnt (29 PDOK-gebouwen met, 30 zonder het model); de voet ligt mediaan 0,95 m in het PDOK-maaiveld (min 0,00 aan de zuidoostkant, max 1,40 aan de hogere noord- en westkant van de kerkheuvel).
- [Controle op de kaart](http://localhost:3000/kaart/50.79663/5.92565/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Jan de Doperkerk (Mechelen)](https://nl.wikipedia.org/wiki/Sint-Jan_de_Doperkerk_(Mechelen))
- [Rijksmonumentenregister 39226](https://monumentenregister.cultureelerfgoed.nl/monumenten/39226)
- [OpenStreetMap way 274355557](https://www.openstreetmap.org/way/274355557)
- [Wikimedia Commons: Exterior of Sint Jan de Doperkerk, Mechelen](https://commons.wikimedia.org/wiki/Category:Exterior_of_Sint_Jan_de_Doperkerk,_Mechelen) (foto's alleen bekeken, niet opgenomen)
- [3D BAG pand 1729100001032369](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001032369)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
