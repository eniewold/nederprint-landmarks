# NPO-gebouw (Hilversum)

Kantoor van de NPO op het Media Park (Bart de Graaffweg 2): de ronde kantoortoren die in het bestemmingsplan en in OpenStreetMap "Peperbus" heet (bouwjaar 1996 in de BAG), met het voormalige Filmcentrum van de NOS, het hoekige kantoor ten zuiden en oosten ervan, en daartussen een atrium achter een schuine pui. Aan de noordkant zit het gebouw vast aan het NOS-gebouw (het voormalige Videocentrum); dat is een eigen model. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (prisma's, een trommel van 96 segmenten, planvergelijkingen voor de lichtstraten en de lichtkap), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-npo-gebouw-hilversum.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `npo-gebouw-hilversum.glb`: meters, Y omhoog, één gesloten node `building:NPO-gebouw met de Peperbus, het atrium en het Filmcentrum` (genus 0, één deel, 7.304 driehoeken, 64.144 m³).
- `npo-gebouw-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140087.9, 472342.03]`: het hart van de Peperbus (cirkelfit op 121 boogpunten van de BAG-contour, straal 14,11 m).
  - `xAxis` 15,40°: het gemiddelde van tien lange BAG-randen van het Filmcentrum (15,35 tot 15,44°); de AHN-dakranden lopen in dit stelsel recht. +X wijst naar de straat (oost), +Y naar het NOS-gebouw (noord).
- `npo-gebouw-hilversum-1-1000.stl`: millimeters, Z omhoog, 70,9 × 115,0 × 25,2 mm, vlakke voet. De werkelijke, open vorm: zie [Printen](#printen).

z = 0 ligt op het maaiveld, NAP +4,3 m. De `groundSamplePoints` liggen op het voorplein ten westen van de Peperbus en langs de kop van de westvleugel: `[−17 0] [−16 8] [−16 −8] [−12 −20] [−11,5 −30]`. Het PDOK-terrein ligt daar op 47,40 tot 47,48 m ellipsoïdisch (AHN-DTM 4,27 tot 4,39); `groundHeight` 47,4 is de terugval, `groundOffsetMetres` is 0. Rond het pand is het terrein vlak: in het PDOK-terrein loopt het van 0,46 m onder tot 0,65 m boven het modelmaaiveld (het binnenhof ligt het laagst, een plantvak ten zuiden van de Peperbus het hoogst). Alle gevels lopen door tot de vlakke onderkant op NAP +3,5 (z = −0,8).

Het model vervangt de BAG-panden `0402100001617957` (de Peperbus met de lage aanbouw) en `0402100001626689` (het Filmcentrum). Het verblijfsobject van 15.000 m² kantoor op nummer 2 hangt in de BAG aan het ronde pand, maar past daar niet in (615 m² per laag); het bestemmingsplan noemt de twee delen apart: Filmcentrum 15.754 m², Peperbus 2.995 m². Het atrium en de glazen gang liggen in geen van beide panden en ook niet in de PDOK-gebouwtegels; daar staat nu alleen terrein. Het NOS-gebouw (`0402100001618024`) hoort er niet bij: het model eindigt op die pandgrens.

## Metingen

Gebouwstelsel = modelstelsel (u, v) met de oorsprong in het hart van de Peperbus; hoogtes in NAP, Z = NAP − 4,3.

- **Voetafdruk** uit BAG en BGT. Waar het AHN er duidelijk van afwijkt, volgt het model het AHN: de westgevel van de westvleugel op u = −7,65 (BAG −7,5), de zuidgevel van de strook op v = −44,7 (de BAG-lijn op −45,29 is daar de rand van de richel).
- **Hoogtes** uit het AHN-DSM van 0,5 m (PDOK WCS), per 0,5 m in het gebouwstelsel uitgelezen; gevelposities en richelbreedtes uit het mediane dwarsprofiel per gevel. De 3D BAG (LoD2.2 op AHN5, opname 2023) geeft dezelfde dakniveaus.
  - Peperbus: dak +23,9, terras +20,45, opbouw +27,55, kastje +28,7.
  - Aanbouw +11,8, +8,85 en +9,05; glazen gang +8,45; atrium +14,85.
  - Filmcentrum: strook langs de straat +25,05 met de richel op +21,3; laagbouw +8,42; opbouwen +26,3 en +27,87; westvleugel en zuidstrook +18,55 met de richel op +14,85; zuidwestvleugel +15,45; zuidoostblok +11,7.
- **Hellende vlakken** als planvergelijking:
  - lichtstraten van het atrium: 15,6 − 0,26 (v_noord − v), zes tanden van 2,5 m (14,6°);
  - lichtkap op de Peperbus: 24,45 + 0,5 (−1,75 − v) (26,6°; 3D BAG 24,25 tot 26,26).
- **Schuine pui** van het atrium: u = 17,05 + 0,367 (21 − v), een rechte door de AHN-dakrand per halve meter (20,2° ten opzichte van de gevels).
- **Luchtfoto's 2018 tot en met 2025** (PDOK): de scheefstand verschilt per jaargang, zodat de opbouw, de ring, de galerijen aan de koppen en de horizontale banden in de gevels uit meer hoeken te zien zijn. De luchtfoto van dit jaar staat hier vrijwel recht (de dakrand van de Peperbus is 0,3 m verschoven op 20 m hoogte).

## Opbouw

### Peperbus

- **Trommel** van 28,2 m doorsnede in 96 segmenten, vijf lagen tot het dak op +23,9, met een dakrand van 0,7 m breed tot +24,25.
- **Terras en ring**: aan de westkant ligt de bovenste laag terug tot een straal van 11,25 m, met rechte stukken bij de trappentoren en de inham. Het terras op +20,45 ligt achter een ring die 0,5 m buiten de gevel kraagt (AHN-rand op 14,6 m).
- **Inham** in de zuidgevel (4,9 m breed, tot het maaiveld), uit de BAG-contour.
- **Opbouw in de vorm van een b** (+27,55): een balk van het hart naar het noorden die buiten de trommel doorloopt als trappentoren tot het maaiveld, met een ronde installatieruimte (straal 4,6 m) ertegenaan en een kastje erop.
- **Lichtkap**: glazen kap van 2,8 × 3,5 m die naar het zuiden oploopt.
- **Vensterbanden** op alle vijf de lagen als blinde nissen van 0,35 m.

### Aanbouw en atrium

- **Lage aanbouw** aan de oostkant van de toren (+11,8) met een lager deel (+8,85) en de verbinding naar de toren (+9,05); een **glazen gang** (+8,45) naar het Filmcentrum.
- **Atrium**: vlak dak op +14,85 achter de schuine pui, die van de hoek van het NOS-gebouw naar de westgevel van het Filmcentrum loopt. De pui is een nis van 0,35 m tussen een plint en de dakrand. Langs de westgevel van het Filmcentrum loopt het dak als strook van 0,8 m door tot de westvleugel (AHN 0,9 m).
- **Zes zaagtand-lichtstraten** op het atriumdak: verticale noordrand op +15,6, in 2,5 m aflopend naar +14,95, met de westeinden trapsgewijs langs de pui. De eerste tand loopt in het echt door in het NOS-pand en eindigt hier op de pandgrens (v = 14,25).

### Filmcentrum

- **Strook langs de straat**: 15 m breed en 60 m lang, zes lagen (+25,05). De bovenste laag ligt aan de westkant terug achter een richel op +21,3.
- **Zuidblok** op dezelfde hoogte, 7 m breder, met de **dakopbouwen**: trappenhuis en installatieruimte (+26,3 en +27,87) en twee koelunits (+27,65).
- **Laagbouw** van één laag langs de straat (+8,42) met drie kappen (+10,55), en de **luifel**: een driehoekige plaat op dezelfde hoogte die tot 5,7 m uitkraagt, eronder open.
- **Zuidoostblok** van twee lagen (+11,7).
- **Westvleugel en zuidstrook** van vier lagen (+18,55) rond het binnenhof. Onder de vierde laag loopt een **richel** op +14,85 langs de lange gevels; aan de westkop en de zuidkop is het een **galerij** van 1,6 en 1,4 m met een traptoren (+16,95 en +17,0). Onder de galerijen is het open.
- **Zuidwestvleugel** van drie lagen (+15,45) met een dakrand op +14,8 aan de westkant, een entreeportaal (+7,4) en een uitbouw.
- **Vensterbanden** als blinde nissen van 0,35 m in de lange gevels, met dichte hoeken van 1,6 m.

## Geschat en weggelaten

Geschat:

- **Vloerniveaus en vensterbanden**. Van de gevels is geen open foto gevonden. De lagen van de Peperbus (4,0 m) volgen uit het terras en de aanbouw, die van het Filmcentrum (3,5 m) uit de richels op +14,85 en +21,3. Dat de gevels horizontale banden hebben, is op de schuine luchtfoto's van 2018, 2019 en 2021 te zien; de hoogte en de plaats van de banden zijn geschat.
- **Ring om het terras**: 1,0 m breed en 0,55 m boven het terras (AHN 0,2 m), om op de kaart leesbaar te blijven. De **dakrand** is 0,35 m hoog (AHN 0,1 tot 0,3 m).
- **Richels**: 0,9 m breed en 0,9 m dik (AHN 0,6 tot 0,8 m breed; de dikte is niet te meten). De richel op +21,3 is een gesloten trede tot het atriumdak.
- **Galerijen aan de koppen**: op de luchtfoto open staalwerk met trappen; hier een plaat met een gesloten traptoren.
- **Luifel aan de straat**: plaat van 0,9 m dik zonder kolommen. Alleen de contour (in de BAG, niet in het BGT-pand) en de bovenkant (AHN) zijn gemeten.
- **Pui van het atrium**: nis tussen +5,4 en +13,7.
- **Atrium en glazen gang** zijn gesloten volumes; wat er onder het dak open is, is van boven niet te zien.

Weggelaten:

- **Zonnepanelen** op alle daken (in de opdracht uitgesloten).
- **Lager dan 0,9 m**: het luik en de rails van de gevelinstallatie op het dak van de Peperbus, de luchtkanalen en een lage unit op de strook (AHN 0,6 tot 0,8 m), de dakranden van de aanbouw en de vleugels (0,1 tot 0,2 m).
- **Smaller dan 0,9 m**: de luifel langs de zuidgevel van de aanbouw (0,6 m), de richels langs de oostgevels (AHN 0,3 m) en langs de noord- en zuidgevel van de zuidwestvleugel (0,4 tot 0,5 m), de ladders op de ring.
- **Schotel** op de hoek van het NOS-gebouw boven de punt van het atrium: hoort bij het NOS-gebouw.
- **Overkapping** ten oosten van het zuidoostblok (BGT: overig bouwwerk, 1 tot 2 m hoog) en de **tent** in het binnenhof: geen deel van het pand.
- **Het deel van het atrium binnen de contour van het NOS-pand** (u 21,3 tot 27,3, v 14,25 tot 23,1): hoort bij het model van het NOS-gebouw.

## Printen

De GLB en de STL houden de werkelijke, open vorm: de luifel, de galerijen, de richels en de ring kragen uit.

- **In de export van de webshop** vult de overhangopvulling zelf aan (45°): 0,5 % extra volume op 1:1000. Onder de luifel raakt 30 % gevuld, onder de galerij aan de westkop 7 %; de vensterbanden blijven open (3 tot 4 %).
- **De losse STL** heeft geen eigen vulling en vraagt steun onder de luifel en de galerijen.

## Controle (7 december 2026)

- **Generator**: `NoError`, één deel, genus 0.
- **Test** (`tests/tmp-landmark-npo-gebouw-hilversum.test.ts` in de webshop, één test): catalogus, as en vervangen panden; voetafdruk; de trommel met ring, terras, inham en opbouw; aanbouw; het atrium met de pui, de pandgrens en de zes lichtstraten; strook, laagbouw, luifel en opbouwen; vleugels met richel, galerijen en traptorens; vensterbanden; plaatsing op een uitsnede van 120 × 160 m met drie hoeken op de BAG-hoekpunten; de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`supportedSolid`): 0,48 % extra volume; van de vijftien gemeten doorsneden groeit er geen meer dan 3,6 % (net onder de richel). De sweep van `scripts/overhang-lab` (v3) meldt op 1:1000 en op 1:2000 geen ongedragen oppervlak.
- **AHN**: van bovenaf gerasterd op 0,5 m ligt 92,6 % van de cellen binnen 0,5 m en 95,2 % binnen 1 m van het DSM (Peperbus 90,5 en 94,2 %, aanbouw en atrium 89,2 en 93,9 %, strook 90,8 en 93,3 %, vleugels 95,7 en 97,5 %). De afwijkingen zitten in de buitenste cel langs de gevels en de trommelrand, en vooral langs de oostgevels van de strook: het DSM loopt daar over 1,2 m schuin af van het dak naar de laagbouw (scanschaduw achter de hoge gevel), het model heeft er een rechte gevel.
- **PDOK-terrein**: binnen het modelkader ligt het terrein overal boven de onderkant van het model en hooguit 0,65 m boven het modelmaaiveld, onder de laagste vensterband.
- **Vier kanten** naast de reconstructie van de 3D BAG (LoD2.2; die heeft de hoofdmassa's, de dakopbouwen en het terras al als vlakke blokken):
  - **Noord en west**: het atrium met de pui en de lichtstraten ontbreekt daar helemaal; het model heeft verder de ronde trommel met ring en dakrand, de ronde installatieruimte, de trappentoren, de galerij aan de westkop en de vensterbanden. De reconstructie heeft een veelhoek met verticale naden en een hoekige opbouw.
  - **Oost**: de luifel is in het model een open plaat (in de reconstructie een dicht blok), met de drie kappen op de laagbouw, de koelunits en de vensterbanden.
  - **Zuid**: de inham van de Peperbus, de richel om de vleugels, de galerij met traptoren aan de zuidkop, het entreeportaal en de dakrand van de zuidwestvleugel.
- **Niet gecontroleerd**: de kaart en de preview-export (geen browser in deze sessie); de gevelindeling tegen foto's vanaf de grond (niet gevonden).

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-panden `0402100001617957` en `0402100001626689` met hun verblijfsobjecten, BGT-pand, de luchtfoto's `Actueel_orthoHR` en de jaargangen 2018 tot en met 2025, en de 3D-terreintegels; 7 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK WCS (`service.pdok.nl/rws/ahn/wcs/v1_0`).
- 3D BAG, panden [0402100001617957](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001617957) en [0402100001626689](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001626689) (TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle.
- OpenStreetMap (ODbL): de ways "Peperbus" (52652986) en "Filmcentrum" (66559026), alleen voor de namen van de twee bouwdelen.
- [Bestemmingsplan Media Park, bijlage bij de toelichting](https://www.ruimtelijkeplannen.nl/documents/NL.IMRO.0402.05bp00mediapark-oh01/tb_NL.IMRO.0402.05bp00mediapark-oh01_8.pdf): "NOS: A. Filmcentrum, kantoren 15.754 m²; B. Peperbus, kantoren 2.995 m²" (via een zoekresultaat; het document zelf is niet geopend).
