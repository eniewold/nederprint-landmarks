# Sint-Jozefkerk (Delfzijl)

De Sint-Jozefkerk aan de Buitensingel 16 in Delfzijl is de rooms-katholieke parochiekerk die in 1924-1925 is gebouwd naar ontwerp van Clemens Hardeman. Ze werd op 16 juli 1925 ingewijd en verving een kleinere kerk uit 1816-1819. Het is een late neogotische kruisbasiliek op een enigszins centraliserende plattegrond. Ze heeft een breed middenschip, smalle aangekapte zijbeuken, een transept, een veelhoekig koor en een uitgebouwde westtoren met een ingesnoerde spits. De kerk is samen met de pastorie rijksmonument 516183. De pastorie hoort in de BAG bij hetzelfde pand en zit daarom in het model.

## Bestanden

- `sint-jozefkerk-delfzijl.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `sint-jozefkerk-delfzijl.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `sint-jozefkerk-delfzijl-1-1000.stl` en `sint-jozefkerk-delfzijl-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-sint-jozefkerk-delfzijl.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (257339,01; 595000,07), in de viering. Lokale +X loopt langs de nok van het schip naar het koor, 6,76 graden ten zuiden van oost (xAxis 0,993048; -0,117711). Die richting is gemeten langs de gevels van de BAG-contour en de dakvlakken in de 3D BAG. +Y loopt naar het noorden. z = 0 ligt op het maaiveld NAP +1,25 m; het AHN-maaiveld rond de kerk ligt tussen 1,1 en 1,3 m. De vlakke modelvoet ligt 0,3 m onder z = 0, en het model zakt 0,3 m onder het laagste van de twaalf maaiveldpunten (`groundOffsetMetres`). Het model is 29,1 bij 34,7 m inclusief de pastorie en 29,75 m hoog. Het vervangt BAG-pand 0010100000010445.

## Onderdelen

- **Middenschip**: lichtbeuk van 8,6 m breed onder een zadeldak van 48 graden, goot NAP +8,9 m, nok NAP +13,7 m, met een overstek van 0,35 m en een kraag eronder. In beide lichtbeukwanden zitten drie kleine spitsboogvensters als nis.
- **Zijbeuken**: smal (1,85 m) onder een lessenaarsdak van 29 graden tegen de lichtbeuk, goot NAP +5,9 m. Ze hebben spitsboogvensters en drie steunberen per zijde.
- **Transept**: 6,6 bij 14,3 m, goot NAP +9,3 m, zijvlakken van 53 graden en aan beide einden een schild van 55 graden. De nok kruist die van het schip op dezelfde hoogte, zodat er in de viering vier kilgoten ontstaan. In beide kopgevels zit een groot spitsboogvenster, met steunberen op de hoeken.
- **Koor**: 7,3 m breed met een driezijdige sluiting, goot NAP +9,1 m, dakvlakken van 51 graden. De koorvensters zijn hoge lancetten en op de hoeken van de sluiting staan steunberen.
- **Westtoren**: romp van 4,7 bij 4,4 m tot NAP +19,0 m, met getrapte hoeksteunberen naar het westen en opzij. Op de westgevel zitten een ingangsportaal met tuitgevel en spitsboogdeur, een groot spitsboogvenster en drie lancetten. In de bovenste geleding zitten aan elke kant drie galmgaten. De ingesnoerde spits heeft een vierkante voet met 0,3 m overstek en wolfseinden van 63 graden tot NAP +21,3 m, en daarboven een achtkante naald tot NAP +31,0 m.
- **Doopkapel**: tegen de noordkant van de toren, met een tentdak van NAP +4,5 tot +7,2 m en twee spitsboogvensters.
- **Traptoren**: een smalle vijfhoekige aanbouw tegen de zuidkant van de toren, muren tot NAP +11,0 m, puntdak tot NAP +13,2 m.
- **Sacristie, portaal en kaarsenkamer**: de sacristie ten zuiden van het koor heeft een schilddak met de nok op NAP +7,24 m, een dakkapel en een schoorsteen. Het portaal tegen het zuidtransept heeft een plat dak op NAP +4,75 m. De kaarsenkamer ten noorden van het koor heeft een schilddak.
- **Dakkapellen**: vijf dakkapelletjes met een puntdakje: twee op het schip, één op elk transeptschild en één op de koorsluiting.
- **Pastorie**: 11,4 bij 10,9 m onder een afgeknot schilddak van 48 graden. De goot ligt op NAP +8,7 m, het platte dak op NAP +11,5 m. Er staan vier schoorstenen en een dakkapel in het westvlak. In de voorgevel zitten een driezijdige erker en de voordeur. De vensters van twee bouwlagen zijn nissen. Aan de zuidkant staat een serre met een plat dak op NAP +5,0 m, en een plat tussenlid op NAP +4,76 m sluit aan op de zuidbeuk.

## Geschat en weggelaten

De contour komt uit de BAG. Nokken, goten en dakhellingen van schip, zijbeuken, transept, koor, sacristie en pastorie komen uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m). De torenhoogte en de spits komen uit het AHN: de wolfseinden lopen tot ongeveer NAP +19 tot +21 m, en de piek ligt op NAP +30,6 m op een cel van 0,5 m. De top van NAP +31,0 m is daaruit geschat. Uit foto's van de Rijksdienst voor het Cultureel Erfgoed geschat zijn: de knik van de spits, het achtkant, de steunberen en hun trappen, het portaal, de hoogte van de traptoren en de doopkapel, de plaats en maat van alle vensters en deuren, en de plaats van de dakkapellen (ook uit de luchtfoto). De ramen van de pastorie zijn regelmatig verdeeld en niet per gevel nagemeten. Rondbogen en spitsbogen zijn als nis met een spitse bovenkant gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000: het kruis en de haan op de spits, de pirons op de daken, de ronde metseldecoratie boven de galmgaten, de tracering in de vensters, de muizetandfriezen en de klossen onder de goten, de stoep, de glas-in-loodvensters zelf en de tuinmuren.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. De steunopvulling is 0,5 mm³ op 5617 mm³. Het PDOK-pand is weg (40 tegen 41 PDOK-gebouwen). De voet ligt mediaan 0,52 m onder het PDOK-maaiveld (min 0,34, max 0,59). Kijk op de kaart vooral na of de spits de juiste hoogte en slankheid heeft, en of de pastorie op de juiste plek ten zuiden van de kerk staat.

## Bronnen

- [3D BAG pand 0010100000010445](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000010445): maaiveld en dakvlakken.
- [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nokken, goten, toren, spits en maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvormen, dakkapellen en schoorstenen.
- [Reliwiki: Delfzijl, Buitensingel 16 - Sint-Jozefkerk](https://reliwiki.nl/index.php/Delfzijl,_Buitensingel_16_-_Sint-Jozefkerk): naam, architect, bouwjaar en de monumentomschrijving.
- [Rijksmonumentenregister 516183](https://monumentenregister.cultureelerfgoed.nl/monumenten/516183).
- [Wikimedia Commons: Sint-Jozefkerk, Delfzijl](https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk,_Delfzijl): foto's van de Rijksdienst voor het Cultureel Erfgoed van de west-, noordwest-, noordoost- en zuidoostzijde en van de pastorie.
- [OpenStreetMap way 48354899](https://www.openstreetmap.org/way/48354899).
