# De Verbinding (Hoogkerk, Groningen)

De Verbinding staat aan het Hoendiep 232 in Hoogkerk, gemeente Groningen. Het is de voormalige gereformeerde kerk; sinds 1945 is hij vrijgemaakt gereformeerd, nu NGK, en sinds 2021 heet hij De Verbinding. De kerk dateert uit 1861. In 1908 werd hij uitgebreid en kreeg hij de huidige toren. Daarna volgden:

- in 1920 een oostvleugel, waardoor de kerk een L-vorm kreeg;
- in 1960 het verenigingsgebouw 't Anker aan de westkant;
- in 1990 een nieuwe oostvleugel, waardoor de huidige T-vorm ontstond, en een nieuw verenigingsgebouw achter de kerk.

De pastorie links van de kerk is uit 1908. De BAG noemt 1907 als bouwjaar.

## Bestanden

- `de-verbinding-groningen.glb`: kaartmodel in meters met één gesloten node, `building:kerk` (kerk, zalen en pastorie samen).
- `de-verbinding-groningen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `de-verbinding-groningen-1-1000.stl` en `de-verbinding-groningen-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-de-verbinding-groningen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (229166,323; 581570,587), op de kruising van de nok van de voorkerk met de dwarsvleugel. Hij ligt op maaiveldniveau, NAP +0,10 m. Het AHN-maaiveld ligt aan de straat en langs de zijkanten op NAP +0,05 tot +0,35 m en op het parkeerterrein achter de zalen op -0,3 m.

- Lokale +X loopt langs de straatgevel naar het oostnoordoosten, 21,2 graden ten noorden van oost (xAxis 0,932324; 0,361625). Die richting komt uit de BAG-gevels (20,6 tot 21,5 graden).
- Lokale -Y wijst naar het Hoendiep: de voorgevel met de toren staat op y = -14,23.
- De vlakke modelvoet ligt 0,3 m onder het maaiveld.

De kerk ligt in twee BAG-panden, en het model vervangt ze allebei:

- 0014100010922166: voorkerk, toren, oostarm en de oostelijke zalen;
- 0014100010922165: westarm, westelijke zalen en pastorie.

De westarm van de dwarsvleugel valt in het tweede pand. Daarom staan de pastorie en de zalen van dat pand ook in het model.

Twaalf maaiveldpunten liggen 0,6 tot 1 m buiten de gevels van kerk en pastorie. Twee andere liggen achter de zalen op het lagere parkeerterrein. Zonder die twee stond de voet aan de achterkant maar 0,07 m in het PDOK-terrein.

## Onderdelen

Hieronder zijn de maten in het bouwstelsel (u, v) gegeven: u langs de straat, v naar achteren, met de voorgevel op v -3,03.

- **Voorkerk**: 9,45 m breed (BAG u -4,2 tot 5,25). Het zadeldak heeft een helling van 46,4 graden (1,05 m per m; 3D BAG 46,3 en 45,7 graden). De nok ligt op NAP +10,85 m (3D BAG 10,87, AHN 10,8), de goten op +6,2 m (west) en +5,8 m (oost). Het dak loopt door tot de achtergevel van de dwarsvleugel. De topgevel aan de straat heeft een stenen afdekking van 0,25 m boven het dakvlak. Aan elke kant van de toren zitten een hoog rondboogvenster en daaronder een gekoppeld venster. In de oostgevel zitten een rondboogdeur en een hoog venster, in de westgevel een hoog venster.
- **Toren (1908)**: 2,88 m breed, midden in de voorgevel, 0,6 m voor de gevel uit (BAG).
  - De romp loopt tot NAP +11,65 m.
  - Daarop staat een witte kroonlijst van 0,65 m hoog en 0,2 m uit, op een kraag van 45 graden, tot NAP +12,3 m (AHN 12,2 tot 12,3).
  - De spits is achtzijdig, met de graat naar voren. Hij heeft een uitgezwaaide voet van 1,35 m straal, die versmalt tot 0,75 m op NAP +13,2 m. De naald loopt door tot NAP +18,0 m.
  - In de voorkant zitten een gekoppeld rondboogvenster en het roosvenster.
- **Ingangsportaal**: geel gemetseld, zo breed als de toren en 0,3 m uit. Het loopt tot NAP +4,6 m en heeft een schuine afdekking van 45 graden. In het portaal zit de deur met bovenlicht.
- **Dwarsvleugel (1920 en 1990)**: 29,1 m lang (u -14,8 tot 14,3) en 11,1 tot 11,7 m diep. De zuidgevel staat op v 4,94 (west) en 5,53 (oost), de noordgevel op v 16,65. Het afgeplatte zadeldak heeft twee vlakken van 45,6 graden (1,02 m per m). Die worden op NAP +10,85 m afgevlakt tot een strook van 1,8 m breed (3D BAG en AHN). Aan beide koppen staan topgevels.
  - In de zuidgevel van de oostarm zitten twee vensters.
  - Beide koppen hebben twee hoge vensters en een klein venster in de top.
- **Achterblok**: achter de kruising, 7,85 bij 1,9 m. Het dak heeft hellingen van 47 en 43 graden en is afgeplat op NAP +8,45 m (AHN). De goten liggen op NAP +5,1 en +5,6 m.
- **Zij-ingang**: een gemetseld blokje tussen voorkerk en oostarm (BAG). Het heeft een lessenaarsdak van NAP +3,4 naar +4,3 m.
- **Platte zalen**: het verenigingsgebouw uit 1990 en de rest van 't Anker. De contouren en dakhoogtes komen uit de 3D BAG: NAP +3,17, +3,33, +4,1 en +4,45 m (AHN 3,15 tot 4,65).
- **Pastorie (1908)**: 11,8 bij 10,1 m. Het afgeknotte schilddak heeft een helling van 59,5 graden, een goot rondom op NAP +5,3 m en een plat deel op +7,6 m (3D BAG en AHN). Midden in de straatgevel staat een dakkapel met fronton tot NAP +8,1 m. De straatgevel heeft vier vensters en de voordeur. Tegen de westkant van de dwarsvleugel staat een klein plat aanbouwtje.

## Geschat en weggelaten

De contouren komen uit de BAG en de 3D BAG (LoD2.2). De dakhellingen, nokken en goten komen uit de 3D BAG en het AHN-DSM (0,5 m). Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de hoogte van de spits (5,65 m boven de kroonlijst, gemeten op een frontale foto; het AHN ziet de naald niet);
- de vorm van de uitgezwaaide voet en het aantal zijden van de spits;
- de hoogte en het uitsteken van de kroonlijst en het portaal;
- de indeling en de maten van vensters en deuren.

Niet op foto's te zien en dus geschat zijn de vensters in de oostkop van de dwarsvleugel en in de westgevel van de voorkerk.

Alle rondbogen en het roosvenster zijn als nis met een spitse top van 50 graden gemodelleerd, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de windvaan met het haantje;
- de schoorsteen op de oostkop (kleiner dan 0,9 m);
- de dakramen van de pastorie;
- de zonnepanelen op de zalen;
- de kroonlijsten, de banden en de dakoverstekken (kleiner dan 0,9 m).

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (geen meetbare toename).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 13 PDOK-gebouwen in de uitsnede, zonder 15. De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,31, max 1,07). Het maaiveld loopt van de straat naar het parkeerterrein af.

## Bronnen

- [Reliwiki: Hoogkerk, Hoendiep 232 - De Verbinding](https://reliwiki.nl/index.php/Hoogkerk,_Hoendiep_232_-_De_Verbinding): bouwgeschiedenis en foto's van 2024.
- [Wikipedia: Gereformeerde kerk (Hoogkerk)](https://nl.wikipedia.org/wiki/Gereformeerde_kerk_(Hoogkerk)).
- [Wikimedia Commons: Gereformeerde kerk (Hoogkerk)](https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk_(Hoogkerk)): voorgevel, toren, zij-ingangen en pastorie.
- [OpenStreetMap way 268584179](https://www.openstreetmap.org/way/268584179).
- 3D BAG [pand 0014100010922166](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010922166) en [pand 0014100010922165](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0014100010922165): contouren en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nokken, goten en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de dakvormen en de zalen.
