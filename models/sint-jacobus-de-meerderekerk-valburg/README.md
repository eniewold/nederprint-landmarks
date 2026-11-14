# Sint-Jacobus de Meerderekerk (Valburg)

De Sint-Jacobus de Meerderekerk staat aan de Kerkstraat 18 in Valburg, gemeente Overbetuwe, en is een gemeentelijk monument. Het is een rooms-katholieke kerk uit 1888, ontworpen door Alfred Tepe. Ze verving een oudere kerk verderop in de Kerkstraat. De kerk is een neogotische pseudobasiliek: een middenschip met twee lagere zijbeuken, zonder lichtbeuk, en een vierkante toren met naaldspits in de voorgevel aan de straat.

## Bestanden

- `sint-jacobus-de-meerderekerk-valburg.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-jacobus-de-meerderekerk-valburg.json`: catalogusitem.
- `sint-jacobus-de-meerderekerk-valburg-1-1000.stl` en `sint-jacobus-de-meerderekerk-valburg-1-100.stl`: printbestanden in millimeters, Z omhoog.
- Generator: `scripts/generate-sint-jacobus-de-meerderekerk-valburg.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het schip, op RD 182611,97, 435926,89 en NAP +9,85. Volgens het AHN ligt het maaiveld rondom op NAP +9,7 tot +10,2. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De twaalf `groundSamplePoints` liggen 0,6 tot 0,9 m buiten de gevels:

- één voor de toren en één voor elke zijbeuk aan de voorkant;
- drie langs de zuidoostelijke en twee langs de noordwestelijke zijbeuk;
- één langs het koor aan de zuidoostkant en één voor de apsis;
- twee langs de buitengevels van de aanbouw aan de noordwestkant.

De X-as loopt langs de as van de kerk, van de toren naar de apsis: 43,4 graden in RD. Dat is de richting van de zijgevels in de BAG en van de nok in het AHN en de 3D BAG. +X wijst naar het noordoosten (apsis), +Y naar het noordwesten.

## Onderdelen

- **Middenschip en apsis**: 6,24 m breed (BAG), van de voorgevel achter de toren tot de apsis. Het zadeldak heeft de nok op NAP +22,38 en helling 1,46 (56 graden). Dat komt uit het AHN-dwarsprofiel en de 3D BAG. De goot ligt op +17,82, met een kroonlijst en bakgoot tot +18,15 en 0,3 m overstek. De apsis heeft drie zijden met een kopgevel van 2,4 m. Ze ligt onder drie schilden met helling 1,66 (59 graden), zodat de nok net als in de 3D BAG eindigt op 22,1 m achter de voorgevel.
- **Zijbeuken**: buitenmuren op 6,08 m van de as. De lessenaarsdaken hebben helling 0,82 (39 graden) en lopen van +17,38 tegen het middenschip naar de goot op +14,95. De bakgoot heeft een bovenkant op +15,15. Aan de voorkant hebben de zijbeuken een schuine hoek en aan de koorzijde twee schuine zijden, met schilden in dezelfde helling. Tussen de dakvoet van de zijbeuken en de kroonlijst van het schip blijft een strook muur van circa 0,5 m.
- **Toren**: 4,64 bij 4,54 m (BAG), muren tot +24,1. Op de voorhoeken staan steunberen van 0,8 m breed tot +20,5, met een kap van 45 graden. Een laag schilddakje met 0,3 m overstek (goot +24,4) gaat over in de achtkante naald met de vlakken naar de gevels. De voet is 3,4 m over de vlakken op +25,6 en de top ligt op +35,3.
- **Steunberen**: tussen de traveeën van de zijbeuken, op de schuine hoeken aan de voorkant en op de hoeken van de apsis.
- **Lage uitbouw**: tegen de zuidoostelijke zijbeuk, 2,5 bij 1,3 m (BAG), plat op +12,6 (AHN).
- **Aanbouw aan de noordwestkant**: de sacristie en de verbinding met de pastorie, schuin op de kerk zoals in de BAG. Het platte dak ligt op +13,5. Langs de zijbeuk en tussen zijbeuk en koor ligt het lager, op +12,7 (AHN).
- **Vensters en deuren** (blinde nissen van 0,3 tot 0,4 m):
  - Zijbeuken: spitsboogvensters van 0,7 m, één in de schuine hoek, één in de voorkant en één in de eerste travee, en twee in elk van de volgende drie traveeën.
  - Koormuren en de drie zijden van de apsis: hoge spitsboogvensters.
  - Toren: de deur en een groot spitsboogvenster in de voorgevel. Op drie zijden staan twee kleine vensters en twee galmgaten. Aan de achterkant staan de galmgaten boven het schipdak.
  - Aanbouw: vier vensters in de buitengevels.

## Vervangen panden

- `1734101000006377`: de kerk met toren, uitbouw en aanbouw.

Het schuurtje ten oosten van het koor (`1734101000022209`, 18 m², nok +12,6 in de 3D BAG) is een los pand en blijft staan. Dat geldt ook voor de pastorie (`1734101000006378`), die op de aanbouw aansluit. Een 1:1000-export met en zonder landmarks verliest alleen het kerkpand.

## Geschat en weggelaten

**Geschat:**

- De hoogte van de torenspits. Het AHN meet +34,0 in de cel van de top en de flanken op +30,2 en +26,4. De top op +35,3 is daaruit doorgetrokken en vergeleken met de verhouding van naald en torenromp op de foto's.
- De maten van de vensters, deur, galmgaten en steunberen, en de hoogte van de torensteunberen. Ze zijn van de foto's afgelezen en geschaald op de torenhoogte en de traveebreedte.
- De noordwestkant van zijbeuk en koor achter de aanbouw. Die is gespiegeld van de zuidoostkant.

**Weggelaten:**

- de vijfde travee met vensters aan beide zijbeuken: daar staan de lage uitbouw en de aanbouw voor;
- kruis en haan op de spits, het kruis op de apsis, het dakraampje op de apsis, de kleine ventilatieopeningen in de muurstrook van het schip, de waterlijsten en de afdekking van de aanbouw: dunner dan 0,9 m of minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-kerkpand verdwijnt en verder geen enkel pand.
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,56 m boven de voet (min 0,29, max 0,81).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Valburg,_Kerkstraat_18_-_Jacobus_de_Meerdere>
- Foto's op Commons:
  - <https://commons.wikimedia.org/wiki/Category:Jacobus_de_Meerderekerk_(Valburg)>
  - <https://commons.wikimedia.org/wiki/File:Exterieur_(1888)_-_Valburg_-_20237931_-_RCE.jpg>
  - <https://commons.wikimedia.org/wiki/File:Valburg_(Overbetuwe)_RK_kerk.JPG>
  - <https://commons.wikimedia.org/wiki/File:Valburg,_andere_kerk_2008-03-23_08.37.JPG>
  - <https://commons.wikimedia.org/wiki/File:Valburg,_kerk2_foto2_2011-05-02_10.35.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/297045424>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000006377>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
