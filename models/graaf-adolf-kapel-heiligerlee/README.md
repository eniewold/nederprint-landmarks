# Graaf Adolf Kapel (Heiligerlee)

De Graaf Adolf Kapel aan de Provincialeweg 72 in Heiligerlee is een gepleisterde zaalkerk uit 1873, gebouwd door de Graaf Adolf Stichting. Het opschrift op de voorgevel luidt "Graaf Adolf Stichting A.D. 1873". De kerk heeft een klokvormige voorgevel naar de Provincialeweg, een aangebouwde consistoriekamer en achter de voorgevel een opengewerkte dakruiter. Volgens één bron is de dakruiter in 1901 toegevoegd; dat is niet nagegaan. De kerk wordt gebruikt door de PKN en is geen rijksmonument.

## Bestanden

- `graaf-adolf-kapel-heiligerlee.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `graaf-adolf-kapel-heiligerlee.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `graaf-adolf-kapel-heiligerlee-1-1000.stl` en `graaf-adolf-kapel-heiligerlee-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-graaf-adolf-kapel-heiligerlee.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (263654,67; 575491,21), midden op de voorgevel, op het maaiveld van NAP +3,45 m. Het AHN-maaiveld ligt op 3,41 m op het plein voor de kerk, op 3,54 tot 3,72 m langs de gevels en op 3,95 m achter de kerk. Het punt ligt 0,15 m ten westen van de BAG-contour. Daar ligt de nok in het AHN.

Lokale +X loopt langs de nok naar het noorden, 7,26 graden ten westen van noord (xAxis -0,126372; 0,991983). Die richting is gemeten langs de gevels van de BAG-contour. +Y wijst naar het westen. De vlakke modelvoet ligt 0,3 m onder het maaiveld.

Het model vervangt BAG-pand 1895100000015374. Kerk, aanbouwen en consistorie vormen samen één pand. Twaalf maaiveldpunten liggen 0,8 tot 1 m buiten de gevels: voor de voorgevel, langs de oost- en de westgevel, langs de westaanbouw en rond de consistorie.

## Onderdelen

- **Schip**: 24,25 bij 7,98 m (BAG). De langsvlakken van het dak hellen 46,4 graden (1,05 m per m, gemeten in het AHN). De nok ligt op NAP +12,18 m en de goot op NAP +7,99 m aan de muur. Het overstek is 0,35 m, op een kraag van 45 graden. Aan de noordkant zit een schild van 50 graden (1,2 m per m).
- **Klokvormige voorgevel**: een gevelschijf van 0,9 m dik. De hoekpilasters zijn 0,72 m breed, steken 0,25 m uit en lopen tot de schouders op +5,7 m, met een kapiteelblok erop. Holle klokwangen lopen op naar de kroonlijst van het middendeel op +7,3 m. Die kroonlijst steekt 0,2 m uit, op een kraag. Langs het middendeel lopen twee lisenen van 0,65 m tot de kroonlijst. De rondboogbekroning heeft een straal van 1,37 m en reikt tot +9,0 m.
- **Openingen in de voorgevel**: een deur met rondboogbovenlicht tot +3,8 m, twee hoge rondboogvensters van 1,2 m breed en een oculus van 1,26 m.
- **Langsgevels**: vier rondboogvensters van 1,0 m breed in het voorste deel van het schip, aan beide kanten.
- **Dakruiter**: midden op de nok, 1,05 m achter de voorgevel. Een vierkante uurwerkkast van 1,6 m loopt tot +10,3 m, met een lijst op een kraag. Op de zuid-, oost- en westzijde zit een uurwerk. De klokkenstoel loopt tot +12,25 m, met een spitse nis per zijde. Daarboven komt een lijst tot +12,5 m, de vlakke top in het AHN, en dan een uitlopende voet met een achtkante spits tot +14,6 m.
- **Westaanbouw**: 10,75 m lang, tot 6,77 m uit de as. Het lessenaarsdak helt 20 graden, van de goot van het schip tot NAP +6,99 m aan de buitenmuur (3D BAG), met 0,3 m overstek. In de zuidgevel zit een deur.
- **Achterbouw**: een plat verbindingsdeel tot NAP +6,6 m en een platte aanbouw in de noordwesthoek tot NAP +6,52 m.
- **Consistorie**: dwars op het schip, 5,51 bij 9,78 m. Het schilddak heeft de nok op NAP +9,55 m (3D BAG), langsvlakken van 1,1 m per m en schilden van 1,5 m per m. Aan de westkant blijft een stukje topgevel staan tot NAP +7,3 m, zoals in de 3D BAG. In de oost- en noordgevel zitten rechthoekige vensters.

## Geschat en weggelaten

Deze onderdelen komen uit meetgegevens:

- de contouren uit de BAG;
- de nok, de goten, het noordschild, de aanbouwen, de consistorie en de top van de klokkenstoel uit het AHN-DSM (0,5 m) en de 3D BAG (LoD2.2);
- het maaiveld uit het AHN-DTM.

Uit frontale foto's geschat, met de gevelbreedte van 7,98 m als maat en hoogtes naar het AHN gecorrigeerd voor perspectief:

- de gevelopbouw: pilasters, lisenen, klokwangen, kroonlijst en rondboogbekroning;
- de vensters, de deur en de oculus;
- de maten van de dakruiter;
- de spitstop.

Een enkele AHN-pixel tot +16,3 m is waarschijnlijk de windwijzer. De spitstop volgt daarom de 3D BAG (NAP +17,92).

De vensters op de oostgevel zijn gespiegeld van de westgevel. De vensters van de consistorie zijn aangenomen. Van de oostkant en de achterkant zijn geen foto's gevonden.

De open klokkenstoel is dicht gemodelleerd met een nis per zijde. Ronde bogen zijn nissen met een spitse top van 50 graden, zodat ze printbaar blijven.

Weggelaten op 1:1000:

- de ronde ornamenten op de schouders (circa 0,45 m);
- de windwijzer;
- de balustrade en de stijlen van de klokkenstoel;
- de hemelwaterafvoeren;
- de plint;
- de vlaggenmast en de lantaarnpaal.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling: minder dan 3 % toename.

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark. De renders zijn vanuit vier hoeken naast de PDOK-reconstructie gelegd. De uitkomsten:

- PDOK-gebouwen in de uitsnede: 43 met het model, 44 zonder.
- De voet ligt mediaan 0,59 m onder het PDOK-maaiveld (min 0,38, max 0,92).

## Bronnen

- [3D BAG pand 1895100000015374](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000015374) en de [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour, dakvlakken en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de dakruiter en het maaiveld.
- [DBNL, monumentenbeschrijving Heiligerlee](https://dbnl.org/tekst/sten009monu04_01/sten009monu04_01_0042.php): bouwjaar 1873, gepleisterde zaalkerk, consistoriekamer, klokvormige voorgevel en opengewerkte dakruiter.
- [OpenStreetMap way 188809510](https://www.openstreetmap.org/way/188809510).
- Wikimedia Commons, [categorie Graaf Adolf Kapel (Heiligerlee)](https://commons.wikimedia.org/wiki/Category:Graaf_Adolf_Kapel_(Heiligerlee)): foto's van de voorgevel, de westgevel en de dakruiter (zie `sources` in de JSON).
