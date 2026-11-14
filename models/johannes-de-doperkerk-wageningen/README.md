# Sint-Johannes de Doperkerk (Wageningen)

De Sint-Johannes de Doperkerk staat aan de Bergstraat 17 in Wageningen en heet in de stad ook de Bergstraatkerk. Het is een rooms-katholieke kerk uit 1924-1925, ontworpen door H.J. van der Heijden uit Hilversum, en een gemeentelijk monument. De kerk is een centraalbouw met Byzantijnse vormen. Op 7 april 1945 bliezen de Duitsers de toren van 64 m op, waarbij ongeveer driekwart van de kerk verloren ging. Jan van Dongen jr. herbouwde de kerk in 1949-1950, zonder de hoge toren. Aan de straatkant staat nu een lage vierkante toren met een tentspits. De pastorie aan de Bergstraat hoort bij hetzelfde BAG-pand.

## Bestanden

- `johannes-de-doperkerk-wageningen.glb`: één node `building:kerk`, meters, Y omhoog.
- `johannes-de-doperkerk-wageningen.json`: catalogusitem.
- `johannes-de-doperkerk-wageningen-1-1000.stl` en `johannes-de-doperkerk-wageningen-1-100.stl`: printbestanden in millimeters, Z omhoog.
- Generator: `scripts/generate-johannes-de-doperkerk-wageningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt midden onder de piramide van de kern, op RD 174202,53, 442206,21. De modelnul ligt op NAP +10,25. Het terrein loopt af van de Bergstraat (+12,25 voor de voorgevel) naar de tuin aan de noordkant (+10,2 tot +10,7, AHN). De modelnul ligt daarom op het laagste punt, bij de noordwestelijke aanbouw. Aan de straatkant loopt de voet ongeveer 2 m onder het maaiveld door. De voet ligt 0,3 m onder de oorsprong en `groundOffsetMetres` is -0,3.

De twaalf `groundSamplePoints` liggen 0,6 tot 0,9 m buiten de gevels:

- drie aan de noordkant: voor de apsis en voor de twee aanbouwen;
- drie aan de westkant: voor de westgevel en voor de twee okselmuren;
- twee voor de voorgevel;
- twee aan de oostkant: voor de oostgevel en voor het platte blok bij de noordoostelijke aanbouw;
- één langs het platte aanbouwblok bij de toren;
- één voor de straatgevel van de pastorie.

De X-as loopt langs de as van de kerk, van de voorgevel naar de apsis: 100,95 graden in RD. Dat is de richting van de gevels in de BAG en van de dakvlakken in de 3D BAG. +X wijst naar het noorden (apsis), +Y naar het westen.

## Onderdelen

- **Kern**: een vierkant van 27,8 m onder een steile piramide met de top op NAP +42,1. Alle grote dakvlakken hebben helling 1,40 (54,5 graden), volgens de 3D BAG en de AHN-dwarsprofielen.
- **Kruisarmen**: 16,9 m breed, met zadeldaken in dezelfde helling en de nok op +34,5. Piramide en armen komen daardoor op dezelfde goothoogte, +22,65.
  - De west-, oost- en noordarm steken 3,5 m uit de kern.
  - De zuidarm met de voorgevel is verlengd tot 10,7 m voor de kern.
  - De kopgevels hebben een borstwering van 0,5 m boven het dakvlak.
  - De west-, oost- en noordgevel hebben een overstekende tandlijst van 0,3 m.
  - Op de hoeken van de west-, oost- en voorgevel staan hoekpijlers.
  - Op elke top staat een sokkel.
- **Voorgevel**: een rondboogvenster van 4,7 m breed, het portaal met timpaan, twee zijdeuren en een smal venster in de top.
- **Dwarsschip**: roosvensters van 4,6 m in de west- en oostgevel.
- **Apsis**: een halve zestienhoek met straal 5,6 m en muren tot +21,0. Het kegeldak heeft zestien vlakken en loopt tot +28,9. Onder de goot zitten acht kleine vensters.
- **Aanbouwen naast de apsis**: zadeldaken langs de as met de nok op +20,4, met een schild aan de noordkant. In de noordgevels zitten vensters; in de oostelijke aanbouw zit de dubbele garagedeur. Ten oosten daarvan ligt een plat blok op +17,3.
- **Zuidwestelijke oksel**: een laag blok met tentdak van +18,9 tot +21,8.
- **Toren**: in de zuidoostelijke oksel, 6,8 m in het vierkant.
  - Muren tot +28,6, daarboven een kroonlijst en een borstwering tot +29,8.
  - Daarbinnen een tentspits van 4,5 m breed tot +35,5.
  - Drie galmgaten in elke zijde.
  - Aan de straatkant een lessenaarsdak van +22,0 naar +20,0.
- **Platte aanbouwen**: een plat aanbouwblok op +16,4 tussen de toren en de oostarm, met drie bogen aan de oostkant. Verder het tussenlid naar de pastorie op +15,0, een trappenhuis op +18,0 en het lessenaarsdak voor de oostgevel.
- **Pastorie**: een zadeldak met de nok op +24,8, 2,6 graden gedraaid ten opzichte van de kerk.
  - Een schoorsteen op de straatgevel en een op de nok.
  - Drie dakkapellen aan de westkant en een aan de oostkant.
  - Vensters en de voordeur in de straatgevel, vensters in de westgevel.
  - Aan de oostkant de smalle aanbouw met de garagedeur.
- **Dakkapellen op de armen**: zes kleine kapellen, zichtbaar op de luchtfoto en als AHN-pieken van 1,2 tot 1,8 m.
- **Okselmuren**: hoge rondboogvensters en drie oculi naast de toren.

## Vervangen panden

- `0289100000002618`: de kerk met toren, aanbouwen en pastorie.

Een 1:1000-export met en zonder landmarks verliest alleen dit pand (PDOK-gebouwen 45 met en 46 zonder).

## Geschat en weggelaten

**Geschat:**

- De maten van vensters, deuren, roosvensters, galmgaten, hoekpijlers, toppen en tandlijsten. Ze zijn afgelezen van foto's en geschaald op de gevelbreedte (BAG) en de nokhoogte (AHN).
- De hoogte van de torenspits. Het AHN meet +36,6 in de cel van de top, inclusief bol en kruis. Uit de flanken (helling 2,5) volgt +35,5.
- De zuidwand van de oostarm. Die zit achter het platte blok en is gespiegeld van de westarm.
- De hoogtes van de aanbouw naast de pastorie. Het AHN is daar gemengd met het buurpand.

**Weggelaten:**

- de kruisen op de piramide, de toren en de toppen;
- de hoekbollen en het dakkapelletje van de torenspits;
- de waterlijsten, de rondboogfriezen en de trap voor de voorgevel.

Deze onderdelen zijn dunner dan 0,9 m of hebben minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-kerkpand verdwijnt en verder geen enkel pand.
- Het PDOK-maaiveld ligt binnen de muren mediaan 1,74 m boven de voet (min 0,43, max 1,98). Dat komt door de helling van circa 2 m tussen de straat en de tuin. De voet staat aan de lage noordkant op het maaiveld en loopt aan de straatkant het terrein in.

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Johannes_de_Doperkerk_(Wageningen)>
- Reliwiki: <https://reliwiki.nl/index.php/Wageningen,_Bergstraat_17_-_Johannes_de_Doper>
- Wikidata: <https://www.wikidata.org/wiki/Q52160789>
- Foto's op Commons: <https://commons.wikimedia.org/wiki/Category:Katholieke_kerk,_Wageningen>
- OpenStreetMap: <https://www.openstreetmap.org/way/297533694>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0289100000002618>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
