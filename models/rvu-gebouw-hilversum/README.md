# RVU-gebouw (Hilversum)

Voormalig kantoor van de RVU aan het Wim T. Schippersplein 7 op het Media Park (MVRDV, 1994-1997; later NTR). Eén lange doos van cortenstaal die als een schacht in de flank van de heuvel is geschoven: het grasdak ligt aan het zuideinde gelijk met de heuvelkruin, het noordelijke kopeind zweeft op kolommen boven een verdiept lavaveld en kijkt met een glazen gevel uit op Villa VPRO. Een openbaar pad loopt over het dak, daalt halverwege met een trap in een sleuf door het gebouw naar de entree en komt onder het kopeind uit. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (een langsdoorsnede onder één dakvlak, prisma's, nissen), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-rvu-gebouw-hilversum.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `rvu-gebouw-hilversum.glb`: meters, Y omhoog, drie gesloten nodes die samen één geheel vormen (9.958,5 m³, genus 1 door de trapsleuf in het zwevende deel):
  - `building:RVU-gebouw cortenstalen doos met trapsleuf, kolommen en glazen kopgevel` (5.916 driehoeken, 9.412,4 m³);
  - `vegetation:grasdak` (1.398 driehoeken, 513,7 m³, 1.027 m²);
  - `road:voetpad` (12 driehoeken, 32,5 m³) met `extras.attributes` `bgt_functie` `voetpad` en `bgt_fysiekvoorkomen` `open verharding`.
- `rvu-gebouw-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140064.59, 471823.51]`, midden in de voetafdruk.
  - `xAxis` 73,73°: langs de as naar het noordnoordoosten, naar het zwevende kopeind. +Y wijst naar het westnoordwesten.
  - Het zuideinde in de heuvel ligt op x = −40,05, de glazen kopgevel op x = +40,05.
- `rvu-gebouw-hilversum-1-1000.stl`: millimeters, Z omhoog, 80,1 × 15,8 × 11,6 mm, vlakke voet. Dit is de printvorm, zie [Printvorm](#printvorm-stl).

z = 0 ligt op het lavaveld onder het zwevende kopeind, NAP +14,40 m. De voet loopt door tot −3,0 m (NAP +11,4): de doos in de helling, de kolommen en de voet van de trap staan daardoor ook bij een grover terrein in de grond.

De `groundSamplePoints` liggen op het lavaveld onder het kopeind: `[21,95 4] [21,95 −4] [29,95 4] [29,95 −4] [36,95 0]`. Het PDOK-terrein is daar 57,55 tot 57,75 m ellipsoïdisch (NAP +14,38 tot +14,58) en vlak over 16 × 22 m. De sleuf waarin het middendeel staat ligt 3 m hoger en de heuvelkruin 5,7 m: daar wordt niet bemonsterd. `groundHeight` 57,55 is de ellipsoïdische terugval.

`groundOffsetMetres` is 0,1. Het dak ligt aan het zuideinde gelijk met de kruin (PDOK-terrein daar 5,67 tot 5,81 m boven het laagste meetpunt, het dak 5,73 m). Met 0,1 m marge dekt het terrein het gras en het pad daar niet af.

Het model vervangt BAG-pand `0402100001617926` (1997), het enige pand onder de voetafdruk. De PDOK-gebouwtegels en de 3D BAG hebben van dit pand geen reconstructie: op de kaart staat er alleen de helling met een sleuf. Het PDOK-terrein volgt onder het gebouw de vloer van die sleuf (NAP +17,2 tot +17,7 onder het middendeel, +14,4 tot +14,6 onder het kopeind). Het model bevat daarom geen helling, talud of lavaveld.

## Metingen

Gebouwstelsel (s, t): oorsprong midden op het zuideinde (RD 140053,37 471785,06), s langs de as, t haaks daarop naar het oostzuidoosten. Model: X = s − 40,05 en Y = −t.

- **As**: 73,73°, gemeten aan beide dakranden in het AHN-DSM (0,5 m). De BAG-rechthoek ligt op 74,42°; de westelijke dakrand loopt daar 1,1° van af, de oostelijke 0,3°. In het gekozen stelsel liggen de randen op −7,9 en +7,9 m.
- **Voetafdruk**: 80,1 × 15,8 m (BAG 80,13 × 15,90; noordrand in het AHN op 80,1; de bron noemt 76,15 × 15,8 m voor de doos zonder de aanzet in de heuvel).
- **Dakvlak**: één vlak zonder dwarshelling, NAP = 20,133 + 0,0279 s (kleinste kwadraten over 3.499 cellen, rms 0,03 m). Dat is 1,6°: van +20,13 aan het zuideinde naar +22,37 aan het kopeind. De heuvelkruin ten zuiden ligt op +20,1 tot +20,2.
- **Maaiveld langs de voet** (AHN-DTM en PDOK-terrein): tot s = 8 daalt het van de kruin naar de sleuf; van 8 tot 46 m ligt de strook langs beide gevels op +17,0 tot +17,8; van 48 tot 58 m zakt het naar het lavaveld op +14,4 tot +14,6, dat tot voorbij het kopeind doorloopt.
- **Trapsleuf** (AHN per 0,5 m): bodem van t = −1,1 tot +0,6, van s = 34,2 tot 54,7. De trap daalt van het dak (+21,09) naar een bordes op +17,1 (s 44,6 tot 48,1) en verder naar +14,6 op s = 54,7, onder het gebouw. Beide armen hebben dezelfde helling (0,38).
- **Pad, daklicht en lichtkoepels**: uit de luchtfoto (8 cm); het dak is in het DTM maaiveld, dus zonder scheefstand. Het daklicht staat ook in het AHN: een opstand van 0,5 tot 1,0 m rond glas zonder meting.
- **Niet gemeten**: de onderkant van het zwevende deel, de kolommen en de vensters. Het AHN ziet ze niet; zie [Geschat en weggelaten](#geschat-en-weggelaten).

## Opbouw

### Doos

- Langsdoorsnede onder het dakvlak over de volle breedte van 15,8 m.
- **In de helling**: tot de landlijn massief tot de onderkant van het model. De landlijn loopt scheef, van 49,5 m aan de westgevel naar 52,5 m aan de oostgevel, zoals de hoogtelijn van +16,6 in het terrein.
- **Zwevend kopeind**: voorbij de landlijn alleen de doos tussen de onderkant op +16,6 (z = 2,2) en het dak, 5,0 tot 5,8 m hoog, met de ruimte eronder open.
- **Kolommen**: negen stuks van 1,2 m. Drie onder de glazen kopgevel (s = 79; t = 5,7, −0,95 en −5,4) en drie paren op t = ±5,5 (s = 72,5, 66 en 59,5).

### Trapsleuf

- Sleuf van 2,0 m (t −1,2 tot +0,8) van het dak tot de treden, van s = 34,2 tot 54,7. In het zwevende deel gaat de sleuf door de doos heen.
- Bovenarm in vijf treden van 2,08 × 0,80 m, bordes op +17,1, benedenarm in drie treden van 2,2 × 0,83 m tot +14,6.
- De laatste treden staan onder het zwevende deel als blok tot de voet.

### Gevels

- **Lange gevels**: per gevel zestien vensternissen van 1,4 × 1,9 m (NAP +17,9 tot +19,8, 0,3 m diep) om de 4,2 m vanaf s = 10,5, en één hoog venster van 1,0 × 2,8 m bij het kopeind (s = 76,7).
- **Glazen kopgevel**: nissen van 0,4 m diep binnen een cortenrand van 0,5 m, verdeeld in zes velden en drie stroken (laag, hoog, laag) met stijlen van 0,35 m en regels van 0,3 m.

### Dak

- **Gras** (`vegetation`): de bovenste 0,5 m van het dak binnen een cortenrand van 0,5 m, met uitsparingen voor het pad, de sleuf (rand 0,4 m), het daklicht en de koepels.
- **Pad** (`road`): de bovenste 0,5 m van een strook van 1,9 m (t −1,15 tot +0,75) van het zuideinde tot de trapkop. Het dak zit niet in de BGT (het pand ligt eronder, hoogteligging 0). De attributen zijn die van het aansluitende voetpad op de kruin, BGT-wegdeel `G0402.ccb242c5b9c14aed8013568729caf5cd`.
- Onder gras en pad houdt de doos 0,5 m onder het dakvlak op. De drie nodes delen geen bovenvlak en hun volumes tellen op tot het geheel.
- **Daklicht** bij het kopeind: opstand van 1,6 × 5,1 m en 0,8 m hoog (s 69,0 tot 74,1, t 2,3 tot 3,9), het glas 0,3 m verdiept.
- **Lichtkoepels**: zes van 1,3 m en een rij van vier van 0,9 m langs het pad.

## Geschat en weggelaten

Geschat:

- **Onderkant van het zwevende deel** op NAP +16,6: de vloer op het bordes (+17,1, AHN) min 0,5 m. Op foto's is de doos aan het kopeind ruim tweemaal zo hoog als de ruimte eronder; dat klopt hiermee (5,8 tegen 2,2 m). De onderkant kan enkele decimeters afwijken.
- **Landlijn**: 49,5 tot 52,5 m, waar het PDOK-terrein onder +16,6 zakt. Onder het gebouw is dat terrein zelf een interpolatie.
- **Kolommen**: in het echt ronde stalen kolommen van circa 0,25 m, hier 1,2 m zodat ze op 1:1000 bestaan. De voorste rij volgt een foto, de paren daarachter zijn een aanname.
- **Vensters**: ritme en maat naar foto's, voor beide lange gevels gelijk genomen en niet per venster gemeten. In het echt zijn het smalle verticale vensters, meestal in paren; hier één nis per paar.
- **Glazen kopgevel**: zes velden in plaats van de fijnere werkelijke verdeling.
- **Traptreden**: circa 2,1 × 0,8 m in plaats van de werkelijke treden.
- **Lichtkoepels**: 1,3 en 0,9 m in plaats van 1,1 en 0,8 m, 0,4 en 0,3 m hoog. De rij van vier ligt 0,25 m verder van het pad dan gemeten, zodat er gras tussen past.
- **Gras- en padlaag** 0,5 m dik, cortenrand 0,5 m.

Weggelaten:

- **Hekwerk** van gaas langs de dakranden, het pad en de sleuf, en de leuningen van de trap: dunner dan 0,9 m.
- **Picknicktafels en de gemaaide cirkel** op het dak bij het kopeind: los meubilair (in het AHN staan de tafels op een andere plek dan op de luchtfoto) en een patroon in het gras zonder hoogte.
- **Noodtrap in een kooi** en de fietsenrekken onder het kopeind: alleen van één foto bekend, positie niet te meten.
- **Entreedeuren** aan het bordes: in een sleuf van 2 m niet zichtbaar.
- **Het lavaveld, de taluds en het pad langs de oostzijde**: die zitten in het PDOK-terrein.

## Printvorm (STL)

De GLB houdt de werkelijke vorm: een vlakke onderkant 2,2 m boven het lavaveld, op kolommen. Dat print niet zonder steun.

- **In de export van de webshop** worden de drie nodes samen opgevuld (het pad draagt attributen) en gaat de opvulling naar de doos. Onder het kopeind komt een omgekeerde piramide van 45°: 13,4 % extra volume op de doos, de ruimte onder het kopeind is dan voor 79 % gevuld. Boven de onderkant en in de helling verandert niets.
- **De losse STL** heeft de kolommen niet. De doos staat op een teruggelegde voet die onder 45° uitloopt naar de onderrand (19,0 % extra volume), zodat ze als zwevend volume leesbaar blijft en zonder steunconstructie print.

## Controle (6 december 2026)

- **Generator**: alle nodes `NoError`, één geheel, genus 1; twee keer draaien geeft dezelfde bestanden.
- **Test** (`RVU-gebouw Hilversum catalogue and print test`): catalogus, as, vervangen pand en meetpunten; de drie nodes met hun klasse en attributen; voetafdruk, dakvlak, cortenrand, pad, sleuf met bordes en trapvoet; de lege ruimte onder het kopeind met alleen de negen kolommen; de landlijn; de nissen; plaatsing op een uitsnede van 120 × 140 m; de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`shareModelSupport` met `supportedSolid`): 13,4 % extra volume op de doos, gras en pad houden hun vorm, doorsneden boven de onderkant groeien minder dan 1 %, het deel in de helling minder dan 0,5 %. De sweep met methode v3 geeft 13,5 % (hij rekent vanaf 0,1 m lager) en geen ongedragen oppervlak.
- **AHN-pasvorm**: de GLB van bovenaf gerasterd op 0,5 m tegen het DSM: 94,0 % van de cellen binnen 0,5 m en 96,5 % binnen 1 m. De afwijkingen zitten in de buitenste halve meter van de dakranden (mengcellen en overhangende bomen aan de oostzijde), langs de randen van de sleuf (leuningen) en op de treden.
- **Vier kanten** in een eigen render met het PDOK-terrein eromheen. PDOK heeft hier geen gebouw, dus elke kant is nieuw:
  - **Noord**: de zwevende kop met de glazen gevel op kolommen boven het lavaveld.
  - **West en oost**: de cortengevel die als wig uit de helling komt, met de vensterrij.
  - **Zuid**: het grasdak dat op de kruin begint, met het pad, de koepels en de trapsleuf.
- **Niet gecontroleerd in deze sessie**: de kaart en een preview-export. Kijk daar naar de aansluiting van het dak op de kruin, de hoogte van het kopeind boven het lavaveld en het terrein dat onder het gebouw oploopt (tussen 48 en 58 m ligt het PDOK-terrein hoger dan de trapvoet).

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-pand `0402100001617926`, BGT (pand en het aansluitende voetpad), Actueel_orthoHR en het 3D-terrein; 6 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK-WCS (`dsm_05m`, `dtm_05m`).
- [Wikidata Q125679019](https://www.wikidata.org/wiki/Q125679019): adres, bouwjaren, architecten, BAG- en OSM-id.
- [architectuur.org: RVU-gebouw](https://www.architectuur.org/bouwwerk/362/RVU_gebouw.html): cortenstaal, 76,15 × 15,8 m, het pad door het gebouw, de lavatuin eronder.
- [archiweb.cz: NTR Headquarters](https://www.archiweb.cz/en/b/sidlo-ntr-drive-rvu): één bouwlaag, zwevend boven het lavaveld, de entree halverwege de trap.
- [Stephen Varady, RVU TV Offices](https://stephenvaradyarchitraveller.com/2016/06/10/hilversum-rvu-tv-offices-netherlands/): foto's, alleen als visuele referentie voor de kolommen, de onderkant, de kopgevel en de vensters. Op Wikimedia Commons staan geen foto's van dit gebouw.
