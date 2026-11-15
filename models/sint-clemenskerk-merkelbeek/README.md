# Sint-Clemenskerk (Merkelbeek)

Rooms-katholieke parochiekerk Sint-Clemens aan de Wilmenweg in Merkelbeek (gemeente Beekdaelen), geen rijksmonument. Johannes Kayser ontwierp de neogotische driebeukige kerk (1876-1878) met de zijbeuken onder één steil zadeldak en een ingebouwde westtoren van drie geledingen met een ingesnoerde achtkante naaldspits. In 1935 verving Joseph Franssen het oude priesterkoor door een transept en een nieuw koor met driezijdige sluiting. Naast het koor staan twee lage sacristieën met schilddak, en aan de noordoostzijde staat een lage aanbouw met zadeldak. Ze horen bij hetzelfde BAG-pand en zijn meegemodelleerd. Het maaiveld ligt op circa NAP +101,75 m voor de toren en loopt op tot 102,5 m aan de noordoostzijde. De nok van het schip ligt op NAP +117,0 m, de spitstop op circa NAP +133,7 m (zonder kruis).

## Bestanden

- `sint-clemenskerk-merkelbeek.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-clemenskerk-merkelbeek.json`: catalogusitem met oorsprong, as, `groundSamplePoints` en `replacesBuildings`.
- `sint-clemenskerk-merkelbeek-1-1000.stl` en `sint-clemenskerk-merkelbeek-1-100.stl`: printbestanden in mm, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as ter hoogte van de oostgevel van het schip, op maaiveld (RD 193897,592 / 329509,381). +X loopt langs de as naar het koor (oostnoordoost), 15,6 graden linksom van RD-oost, gemeten aan de gevels in de BAG en de nok in het AHN. +Y wijst naar het noordnoordwesten. z = 0 ligt op NAP +101,7 m. De bodem ligt 0,55 m onder z = 0 en `groundOffsetMetres` is -0,3.

## Onderdelen

- Schip met zijbeuken, 13,74 m breed, van de westgevel tot de viering: nok 15,3 m, dakvlakken 1,04 (46 graden, 3D BAG), goot 8,15 m. Steunberen met een versnijding per travee van 3,0 m, zes spitsboogvensters per zijde en een rozetvenster in de westgevel van elke zijbeuk. Twee dakkapelletjes op elk dakschild.
- Toren met drie geledingen en versnijdingen van 0,15 m: de onderste geleding 6,44 m breed met afgeschuinde voorhoeken (BAG), de bovenste 5,8 m tot de kroonlijst op 19,7 m. Er zijn hoeklisenen op de klokkenverdieping, een ingangsportaal met wimperg en deurnis, een hoog spitsboogvenster in de middelste geleding en per vrije zijde twee galmgaten. De spits begint met een uitkragende kraag en een vierkante voet onder 48 graden (3D BAG). Daarop staat een achtkante naald met apothema 1,45 m op 21,9 m en de top op 32,0 m.
- Transept van 1935: 7,35 m breed, nok 15,25 m loodrecht op het schip, dakvlakken 1,0 en goot 11,6 m. Aan beide topgevels springt een middendeel 1,04 m vooruit, met een groot spitsboogvenster en een schuine afdekking. Op de hoeken staan steunberen, één dakkapel staat op elk dakschild van beide armen, en boven de lage hoekbouwen zitten vensters.
- Lage hoekbouwen tussen schip en transept met een lessenaarsdak van 6,5 naar 4,5 m.
- Koor: 6,64 m breed met de nok op de hoogte van het schip, dakvlakken 1,15 en goot 11,4 m. De driezijdige sluiting (BAG) heeft schilden van 52 graden (3D BAG) en een spitsboogvenster in elk vlak.
- Sacristieën aan weerszijden van het koor: zadeldak loodrecht op het koor met de nok op 11,2 m, een schild aan de buitenkant (goot 8,7 m) en een venster in de kopgevel.
- Lage aanbouw aan de noordoostzijde: nok 7,8 m langs de as, dakvlakken 0,9, schild aan de oostkant, kleine vensters.

## Geschat en weggelaten

- Geschat uit foto's: de spitstop (het AHN ziet de naald tot 30,8 m; de top op 32,0 m komt uit de verhouding toren/spits op een rechtgezette RCE-foto), de geledingen van de toren, het portaal, de hoeklisenen, de lessenaarsdaken van de hoekbouwen, de plaats van de dakkapellen (luchtfoto) en de maten van vensters, deuren, galmgaten en steunberen. De dakhellingen en nokhoogtes komen uit het AHN en de 3D BAG.
- Weggelaten (kleiner dan 0,9 m of vlak in de gevel): het kruis op de spits en de pinakel op het koor, de boogfriezen langs de topgevels van de zijbeuken, de natuurstenen plint en speklagen, het traceerwerk en de kleine schoorsteen op het zijbeukdak naast de toren.

## Controle

- Eén gesloten solid (genus 0), printbaar op 1:1000 zonder steun: de overhangopvulling voegt minder dan 3 % volume toe.
- Export op 1:1000: het PDOK-pand 0881100000601951 verdwijnt (28 PDOK-gebouwen met het model, 29 zonder). De voet ligt mediaan 0,65 m in het PDOK-maaiveld (min 0,38, max 0,88).
- [Controle op de kaart](http://localhost:3000/kaart/50.95398/5.94076/200/1x1/0).

## Bronnen

- [Wikipedia: Sint-Clemenskerk (Merkelbeek)](https://nl.wikipedia.org/wiki/Sint-Clemenskerk_(Merkelbeek))
- [Reliwiki: Merkelbeek, Wilmenweg 1 - Clemens](https://www.reliwiki.nl/index.php/Merkelbeek,_Wilmenweg_1_-_Clemens)
- [OpenStreetMap way 271525787](https://www.openstreetmap.org/way/271525787)
- [Wikimedia Commons: Clemenskerk (Merkelbeek)](https://commons.wikimedia.org/wiki/Category:Clemenskerk_(Merkelbeek)) (foto's alleen bekeken, niet opgenomen)
- [3D BAG, pand 0881100000601951](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0881100000601951)
- PDOK BAG-WFS, AHN-WCS (dsm_05m, dtm_05m) en luchtfoto.
