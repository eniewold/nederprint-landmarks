# Villa VPRO (Hilversum)

Hoofdkantoor van de VPRO op het Media Park (MVRDV, ontwerp 1993, opgeleverd 1997; Wim T. Schippersplein 1). Een compact vierkant kantoor van vijf bouwlagen onder een daktuin, half ingegraven in een helling, met patio's die als gaten in het blok zijn uitgesneden en vloeren die hellen, knikken en omkrullen. Het BAG-pand omvat ook het lage entreegebouw aan de oostkant (Wim T. Schippersplein 3A: het dek en de wig van de voormalige Net3-entree); dat is meegemodelleerd, anders verdwijnt het van de kaart. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (blokken, planvergelijkingen en één profiel voor de krul), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-villa-vpro-hilversum.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `villa-vpro-hilversum.glb`: meters, Y omhoog, één gesloten node `building:Villa VPRO met patio's, daktuin, opgetilde hoek en entreegebouw` (genus 6 door de zes kolommen, één deel, 1.052 driehoeken, 83.878 m³).
- `villa-vpro-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140116.86, 471931.16]`, midden in de villa.
  - `xAxis` 10,32°: langs de zuidgevel naar het oosten (BAG-zijde van 89,7 m; de AHN-dakranden wijken daar hooguit 0,4° van af). +Y wijst naar het noorden.
  - De opgetilde hoek ligt op (+X, +Y), het entreegebouw aan +X, de loopbrug aan −X.
- `villa-vpro-hilversum-1-1000.stl`: millimeters, Z omhoog, 104,8 × 53,8 × 27,2 mm, vlakke voet. De werkelijke, open vorm: zie [Printen](#printen).

z = 0 ligt op het maaiveld langs de noordgevel van de villa, NAP +7,9 m. De `groundSamplePoints` liggen daar 2,7 m buiten de gevel: `[−22,9 29,6] [−12,9 29,6] [−2,9 29,6] [7,1 29,6] [17,1 29,6]`. Het PDOK-terrein is op die punten vlak (51,11 tot 51,18 m ellipsoïdisch; AHN-DTM 7,9 tot 8,0). `groundHeight` 51,11 is de ellipsoïdische terugval; `groundOffsetMetres` is 0.

Het terrein rond het pand helt sterk: +14 tot +15 langs de zuidgevel, +8 aan de noordkant, +3,4 in de expeditiestraat aan de zuidoostkant en +3,7 op het parkeerterrein ten noorden van het entreegebouw. Het model bevat geen talud of heuvel. Alle gevels lopen door tot de vlakke onderkant op NAP +2,8 (z = −5,1), 0,6 m onder het laagste maaiveld; het PDOK-terrein dekt af wat onder de grond zit. Het parkeerterrein ten noorden van het entreegebouw ligt in het PDOK-terrein tot 2 m te hoog (een hellend vlak van +3,8 naar +6,0 waar het AHN vlak +3,8 meet); daar liggen daarom geen maaiveldpunten.

Het model vervangt BAG-pand `0402100001618020` (bouwjaar 1995 in de BAG, twee verblijfsobjecten). De kantoorschijf ten zuidoosten (`0402100001617958`) hoort er niet bij en blijft staan.

## Metingen

Gebouwstelsel (u, v): oorsprong op de zuidwesthoek van het BAG-pand (RD 140095,21 471899,88), u langs de zuidgevel naar het oosten, v naar het noorden; hoogtes in NAP. Model: X = u − 26,9, Y = v − 26,9, Z = NAP − 7,9.

- **Voetafdruk** uit BAG en BGT: de villa is 53,8 × 53,8 m, het entreegebouw loopt door tot u = 89,7 met een uitbouw tot u = 97,0 (v 9,5 tot 22,8). In het AHN ligt de dakrand op halve hoogte op 53,6 tot 53,8 m.
- **Hoogtes** uit het AHN-DSM van 0,5 m (PDOK WCS), per 0,5 m in het gebouwstelsel uitgelezen. De 3D BAG (LoD2.2 op AHN5, opname 2023) geeft dezelfde vlakken en hellingen; de luchtfoto (Actueel_orthoHR) toont dezelfde patio's en dakdelen.
  - Daktuin +25,85.
  - Vloerniveaus uit de patiovloeren: +12,6, +15,65, +19,05 en +22,5.
  - Dek van het entreegebouw +12,75, bordes van de expeditiepatio +6,8, kop van de wig +18,56.
- **Hellende vlakken** als planvergelijking, gepast op het AHN:
  - dakhelling: 29,25 − 0,0897 (v − 17,25), afgetopt op +29,2 (5,1°; 3D BAG 4,9°);
  - grashelling noordwest: 22,5 + 0,349 (v − 43,8) (19,2°; 3D BAG 20,0°);
  - trechter: 25,85 − 0,2 (u + v − 49) (15,8°; 3D BAG 14,6°);
  - wig: 12,6 + 0,197 (u − 66,75) (11,1°; 3D BAG 11,0°);
  - dek ten oosten van u = 76,5: 12,75 − 0,067 (u − 76,5).
- **Opgetilde hoek**: het AHN ziet de onderkant niet. Vloer uit het dek ervoor (+12,75), de onderkanten uit de vloerniveaus min de vloerdikte, de krul en de kolommen uit foto's.
- **PDOK-terrein** uit de terreintegels gelezen (ellipsoïdisch, hier NAP + 43,2 m) en per meter met het model vergeleken.

## Opbouw

### Villa

- **Hoofdmassa**: 53,8 × 53,8 m tot de daktuin op +25,85.
- **Gevelbanden**: de vier bouwlagen boven de entreelaag tekenen als glasbanden tussen doorlopende vloerranden van 0,7 m; de banden liggen als blinde nis 0,35 m terug, op alle vier de gevels.
- **Dakhelling**: één vlak van 16,8 m breed (u 29,4 tot 46,2) dat van +29,2 bij de zuidpatio's afloopt naar het dakniveau aan de noordgevel. In de zuidoosthoek het installatieveld als lager blok op +28,2.
- **Dakopbouwen**: de liftopbouw van de daktuin (2,8 × 2,4 m, +30,0), een opbouw aan de westkant van de middenpatio (+27,3) en twee lange wanden op het westdak (+27,3 en +28,0).
- **Loopbrug** aan de westgevel: van de helling naar de gevel, bovenkant +11,6.

### Patio's

Elke patio is uitgesneden tot zijn eigen vloer.

- **Noordwest**: de grashelling daalt van het dak aan de noordgevel naar +22,43 en eindigt boven de diepe patio op +15,65 (5,0 × 5,1 m).
- **Midden**: +19,05 (7,0 × 4,1 m) met aan de oostkant een schacht tot de entreelaag op +12,6. Vanuit het zuiden daalt het dak er als trechter diagonaal naartoe, tot +23,47 op de hoek.
- **Zuidwest**: terras op +22,5 met een sleuf van 4,5 m breed die in de zuidgevel uitkomt; daarachter een diep deel op +15,65 en een deel op +19,05, met een trap van +19,05 naar het terras.
- **Zuid**: twee patio's tegen de voet van de dakhelling, +22,5 en +19,05.

### Opgetilde noordoosthoek

Het dek van het entreegebouw loopt op +12,75 onder de villa door: de entree en het parkeren onder het gebouw.

- Open ruimte van 16,85 m diep (u 36,95 tot 53,8) en 24,05 m langs de oostgevel (v 29,75 tot 53,8), open naar het oosten en op de hoek naar het noorden.
- De onderkant is de vloer van de eerste verdieping (+14,95), die tussen v = 38 en v = 51 in een vloeiende krul stijgt naar de onderkant van de tweede verdieping (+18,35). Aan de oostgevel is de vloerrand van de krul te zien, met de dichte wand erboven.
- Zes kolommen op het stramien van 7,2 m (u 44,9 en 52,1; v 37,7, 44,9 en 52,1).

### Entreegebouw

- **Dek** op +12,75 (u 53,8 tot 89,7, v 0 tot 53,8), dat ten oosten van u = 76,5 afloopt tot +11,87; langs de zuidrand een oplopende rand tot +13,8.
- **Expeditiepatio** tussen de villa en het dek (u 53,8 tot 64,8, v 19,3 tot 37,0): een bordes op +6,8. Langs de villa loopt een helling van +7,4 naar +5,3; die zit in het PDOK-terrein, en het model laat daar een sleuf tot +4,6 open zodat het terrein de vloer is.
- **Wig**: het dak stijgt van het dek naar de kop boven de ingang aan het voorplein (+18,56, 8,9 m boven het plein), met de glazen pui als blinde nis.

## Geschat en weggelaten

Geschat:

- **De opgetilde hoek**: de diepte (twee traveeën plus de uitkraging), de lengte langs de oostgevel en de open noordzijde komen uit twee foto's vanaf het voorplein. De oostgevel is ten zuiden van v = 33 op de foto's niet te zien; de zuidgrens ligt op de eerstvolgende stramienlijn. Hoe ver de entreelaag naar het westen open is, is niet te zien.
- **De krul**: begin en eind uit de foto van de oostgevel (bijna twee traveeën), het profiel is een vloeiende S-kromme.
- **Kolommen**: 1,5 m in plaats van circa 0,5 m, om op 1:2000 te kunnen printen.
- **Vloerniveaus en gevelbanden**: uit de patiovloeren; vloerdikte 0,7 m uit de beschrijving. De entreelaag heeft dezelfde band gekregen als de lagen erboven.
- **Dakwanden** 1,2 m dik (luchtfoto circa 0,6 m), **loopbrug** 1,8 m breed (luchtfoto 1,5 m) op +11,6 (AHN +11,2 tot +12,3).
- **Trap in de zuidwestpatio**: één hellend vlak van 1,2 m breed.
- **Installatieveld**: één blok op de hoogte van de koelunits.

Weggelaten:

- **Glazen entreehal en de omgevouwen parkeervloer** onder het gebouw: van buiten nauwelijks te zien en niet te meten.
- **Zonnepanelen** op het westdak, de dakhelling en het dek (0,2 m hoog), **hekwerk** langs de dakrand, banken, tafels en beplanting op de daktuin; drie struiken staan wel in het AHN.
- **Balkon** op de tweede verdieping bij de noordoosthoek en de afzonderlijke glassoorten van de gevel: kleiner dan 0,9 m.
- **Billboard** op de kop van de wig, vangrails en hekken op het dek.
- **Helling in de expeditiepatio**: zit in het PDOK-terrein.
- **Garage-inrit met boom** ten oosten van het dek en de verbinding naar de kantoorschijf aan de zuidkant: buiten het pand.

## Printen

De GLB en de STL houden de werkelijke, open vorm: onder de opgetilde hoek en de loopbrug zit een vlakke onderkant.

- **In de export van de webshop** vult de overhangopvulling zelf aan (45°): 1,3 % extra volume op 1:1000 en op 1:2000. De lage strook achter de expeditiepatio (2,2 m hoog) loopt voor 64 % dicht; de hoge hoek onder de krul blijft open, met de kolommen vrij (het hoekvierkant van 7,7 m is na opvulling voor 50 % gevuld, de opening aan de oostzijde voor 29 %).
- **De losse STL** heeft geen eigen vulling en vraagt steun onder de hoek en de brug.

## Controle (6 december 2026)

- **Generator**: `NoError`, één deel, genus 6.
- **Test** (`tests/tmp-landmark-villa-vpro-hilversum.test.ts` in de webshop, één test): catalogus, as en vervangen pand; voetafdruk; daktuin en opbouwen; elke patiovloer; de sleuf in de zuidgevel; de vier hellende vlakken en de trap; de lege ruimte onder de hoek met de krul en de zes kolommen; dek, bordes en wig; plaatsing op een uitsnede van 160 × 130 m met de hoeken op de BAG-hoekpunten; de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`supportedSolid`): 1,31 % extra volume; de meetblokken in de opening zijn voor 29 % (oost), 38 % (noord) en 50 % (hoek) gevuld; geen doorsnede groeit meer dan 10,2 % (op de hoogte van de entreelaag). De sweep van `scripts/overhang-lab` (v3) meldt op 1:1000 geen ongedragen oppervlak en op 1:2000 0,16 mm².
- **AHN**: van bovenaf gerasterd op 0,5 m ligt 88,0 % van de cellen binnen 0,5 m en 91,6 % binnen 1 m van het DSM (villa 89,5 en 93,4 %, entreegebouw 88,7 en 91,8 %). De afwijkingen zitten in de buitenste cel langs de gevels (gemengde hoogtes), drie struiken op het dak, de verdikte dakwanden, het installatieveld en de sleuf van de expeditiepatio.
- **PDOK-terrein**: binnen de voetafdruk komt het terrein nergens boven het model uit, behalve in de sleuf van de expeditiepatio (bedoeld).
- **Vier kanten** naast de PDOK-reconstructie (LoD2.2, met de patio's en de dakhelling al als ruwe vlakken):
  - **Oost**: PDOK heeft een dichte wand tot op het dek. Het model heeft de opgetilde hoek met kolommen, de krul in de gevel, de gevelbanden en de ingang onder de kop van de wig.
  - **Noord**: de open hoek, de gevelbanden en de grashelling die in de noordgevel uitkomt; PDOK heeft een dichte doos met een rafelige inkeping.
  - **West**: gevelbanden, de loopbrug en de twee dakwanden; PDOK heeft een vlakke wand.
  - **Zuid**: gevelbanden, de sleuf van het terras in de gevel, de patio's met rechte wanden op hun eigen niveau en de trap; PDOK heeft scheve patiowanden en losse brokken van struiken.
- **Niet gecontroleerd**: de kaart en de preview-export (geen browser in deze sessie).

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-pand `0402100001618020` en de verblijfsobjecten, BGT-pand, Actueel_orthoHR en de 3D-terreintegels; 6 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK WCS (`service.pdok.nl/rws/ahn/wcs/v1_0`).
- [3D BAG, pand 0402100001618020](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001618020) (TU Delft/3D geoinformatie, CC BY 4.0): hellingen en niveaus ter controle.
- [Wikipedia: Villa VPRO (gebouw)](https://nl.wikipedia.org/wiki/Villa_VPRO_(gebouw)): MVRDV, opgeleverd 1997, stramien van 7,2 m, vijf bouwlagen en een daktuin.
- [architectuur.org: Villa VPRO](https://www.architectuur.org/bouwwerk/361/Villa_VPRO.html): zijde 53 m, entree op de eerste verdieping, vloeropbouw 70 cm.
- [Archis: recensie van de Villa VPRO](https://archis.org/?p=1928): de entree onder een vloer die naar de volgende verdieping omkrult en het parkeren op de helft van de entreelaag; alleen de beschrijving.
- Commons, alleen als visuele referentie:
  - [NTR gebouw](https://commons.wikimedia.org/wiki/File:NTR_gebouw.jpg) (Jeroen Mirck, CC BY 2.0): de oostgevel met de krul en de kolommen, de kop van de wig.
  - [VPRO VARA RVU NPS gebouw 1](https://commons.wikimedia.org/wiki/File:VPRO_VARA_RVU_NPS_gebouw_1.JPG) (Itsramon, CC BY-SA 3.0): de open noordoosthoek, de wig en het oplopende dek.
  - [Mediapark, Net3, VPRO](https://commons.wikimedia.org/wiki/File:Mediapark,_Net3,_VPRO_(211893339).jpg) (Marco Raaphorst, CC BY 2.0): de ingang onder de kop van de wig.
