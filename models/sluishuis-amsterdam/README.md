# Sluishuis (Amsterdam)

Woon- en werkcomplex aan de Haringbuisdijk op het Steigereiland, bij de entree van IJburg (BIG en Barcode Architects, geopend 13 juli 2022). Een gesloten bouwblok rond een binnenhof dat op twee hoeken vervormd is: de noordhoek is opgetild tot een poort boven het IJ waardoor het water de hof in loopt, de zuidhoek is omlaag gedrukt tot een cascade van daktuinen met twee openbare trappen naar het dak. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (blokken, twee hellende snijvlakken, terrassen, trappen, balkons), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-sluishuis-amsterdam.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `sluishuis-amsterdam.glb`: meters, Y omhoog, één gesloten node `building:Sluishuis bouwblok met poort, terrassen, trappen en balkons` (genus 0, één deel, 16.402 driehoeken, 151.993 m³).
- `sluishuis-amsterdam.json`: catalogusitem.
  - RD-oorsprong `[127362.9, 486349.53]`, midden in het bouwblok.
  - `xAxis` 33,68°: langs de noordwestgevel, van de westhoek naar de noordhoek (BAG-zijde van 86,2 m). +Y wijst naar het noordwesten.
  - De noordhoek met de poort ligt op (+X, +Y), de lage zuidhoek met het plein op (−X, −Y), de dijk met de toegangsbrug aan −Y.
- `sluishuis-amsterdam-1-1000.stl`: millimeters, Z omhoog, 90,2 × 90,7 × 41,8 mm, vlakke voet. Dit is de printvorm, zie [Printvorm](#printvorm-stl).

z = 0 ligt op het dek rond en onder het gebouw, NAP +2,2 m (AHN5 2,15 tot 2,3; PDOK-terrein 45,1 tot 45,2 m ellipsoïdisch). Het water van het IJ en het binnenbassin ligt 2,2 m lager (AHN5 NAP 0,0; PDOK 42,9). De voet loopt door tot −3,0 m, 0,8 m onder water, zodat de voeten van de poort in het water staan. `groundOffsetMetres` is 0.

De `groundSamplePoints` liggen op het dek onder de vleugels die op de grond staan: `[−35,1 35] [−19,1 35] [−35,1 −1] [−35,1 −37] [0,9 −33] [32,9 −33] [32,9 −17]`. Zonder deze punten zou de bemonstering rond de voetafdruk op het water uitkomen en het model 2,2 m laten zakken. `groundHeight` 45,1 is de ellipsoïdische terugval.

Het model vervangt BAG-pand `0363100012252462` (2022). De PDOK-reconstructie daarvan is een dicht blok: de gevels lopen onder de uitkragingen recht door tot het water, dus zonder poort. Onder het pand ligt in het PDOK-terrein overal maaiveld (dek, binnentuin) of water; het model bevat daarom geen dek, tuin of steigers.

## Metingen

Gebouwstelsel (u, v): oorsprong in de westhoek van het BAG-pand, u langs de noordwestgevel, v haaks daarop naar het zuidoosten. Model: X = u − 43,1 en Y = 43,0 − v.

- **Voetafdruk** uit de BAG: 86,2 m (u) bij 85,9 m (v); de kop van de zuidwestvleugel steekt voor u < 13,2 door tot v = 88,7. De BAG-binnenring (u 34,7 tot 67,2 en v 19,0 tot 51,4) is het binnenbassin.
- **Hoogtes** uit AHN5 (DSM 0,5 m, opname 2023), per 0,25 m in het gebouwstelsel uitgelezen. De 3D BAG (LoD2.2, op dezelfde opname) gaf dezelfde niveaus.
  - Verdiepingsvloeren: begane grond tot +6,6, daarboven tien woonlagen per 3,2 m: 6,6 9,8 13,0 16,2 19,4 22,6 25,8 29,0 32,2 35,5.
  - Dakrand en dakpad +39,2, zonnepaneelvelden +40,1, twee opbouwen +41,0.
- **Niet gebruikt**: boven het water van de binnenhof is het AHN5-raster opgevuld door interpolatie. Dat geeft een schijnhelling van 45° van het dek naar de noordhoek (tot +36). Op de luchtfoto en de foto's ligt daar water.
- **Poort**: het AHN ziet de onderkant niet. De voet volgt uit het PDOK-terrein (water onder de vleugels tot u = 34 en v = 52) en de BAG-binnenring, de top uit foto's.

## Opbouw

### Bouwblok

- **Noordwestvleugel**: u 0 tot 86,2, 19,0 m diep, dak +39,2.
- **Noordoostvleugel**: u 67,2 tot 86,2, van de noordhoek tot de zuidoostgevel.
- **Bovenste woonlaag aan de hof**: ligt 2,0 m terug met een dakterras op +35,5 (AHN5: strook op +35,5 langs beide hofgevels).
- **Westkop**: de zuidwestvleugel blijft op dakhoogte tot v = 37,0 (buitenste rij) en v = 34,5 (binnenste rij).
- **Doorgang** van 4 m naar de hof tussen de zuidwestvleugel (tot u = 19,5) en de zuidoostvleugel (vanaf u = 23,5).

### Poort

De onderkant van elke uitkragende vleugel is één hellend vlak over de volle vleugeldiepte, van de top op de noordhoek naar het water bij de rand van het binnenbassin.

- Top +32,2 op de noordhoek: de twee bovenste woonlagen lopen door tot de punt (foto's van beide gevels).
- Voet op het water op 51,5 m van de noordhoek, op beide gevels.
- Helling 32,2 m over 51,5 m, 32°. Dat is dezelfde maat als de terrassen: één verdieping per travee.
- In het hoekvierkant overlappen de vleugels. Daar geldt het laagste van de twee vlakken, met een kilkeper van de top naar de binnenhoek. Vanuit de hof is de opening daardoor ook een driehoek, met de top op +20,3.

### Terrassen

De zuidwest- en de zuidoostvleugel zakken één verdieping (3,2 m) per travee van 5,2 m, van het dak tot +6,6 bij de zuidhoek. Elke vleugel heeft twee rijen terrassen met de trap ertussen; 39 terrassen in totaal. Elk terras heeft plantenbakken van 1,5 × 0,9 m langs de open randen; de bovenwand is de gevel van de woning erachter.

- **Zuidwestvleugel**: buitenste rij u 0 tot 10 vanaf v = 37,0, binnenste rij u 13 tot 19,5 een halve travee eerder (v = 34,5).
- **Zuidoostvleugel**: binnenste rij v 67,0 tot 76,2 haalt het dak op u = 67,2, de buitenste rij v 76,2 tot 85,9 anderhalve travee later op u = 75,2.

### Trappen

Twee openbare trappen van het plein naar het dak, met dezelfde helling als de terrassen.

- **Zuidwest**: 3 m breed tussen de twee rijen (u 10 tot 13), bovenaan op v = 30.
- **Zuidoost**: 2 m breed in een sleuf in de buitenste rij (v 77,8 tot 79,8) met een plantenbak aan weerszijden, bovenaan op u = 81.

### Balkons en vensters

- **Balkons**: 291 stuks in dambordpatroon (om de travee, per verdieping verspringend) op de vier buitengevels en de vier hofgevels. In plattegrond een trapezium van 5,0 naar 3,6 m, 2,0 m diep.
- **Vensters**: 334 blinde nissen. In de traveeën zonder balkon een verdiepingshoog venster van 3,4 × 2,4 m (0,3 m diep), op de begane grond de hoge pui (3,8 × 3,2 m, 0,35 m diep).
- Balkons en vensters staan alleen waar de gevel bestaat: boven de onderkant van de poort en onder het terras erboven.

### Dak

- Dakpad van 3,8 m langs de buitengevels op +39,2, met het uitkijkpunt op de noordhoek als uitsparing in de velden.
- Zes aaneengesloten velden met zonnepanelen op +40,1.
- Twee opbouwen tot +41,0 (westkop en oosthoek).

## Geschat en weggelaten

Geschat:

- **De poort**: top en voet uit foto's, het PDOK-terrein en de BAG-binnenring, niet gemeten. De top kan een halve verdieping afwijken, de voet een paar meter.
- **Balkons**: het dambordpatroon, de breedte en de diepte komen uit foto's; ze zijn niet per balkon gemeten. De onderkant loopt onder 45° terug naar de gevel (in het echt circa 30°), zodat een balkon zonder steun print. De glazen balustrade is massa (0,9 m).
- **Vensters en pui**: maat en ritme uit foto's.
- **Plantenbakken**: één maat (AHN5: 0,9 tot 1,0 m hoog, 1,2 tot 1,7 m breed).
- **Traptreden**: 1,3 × 0,8 m in plaats van de werkelijke treden.
- **Zonnepaneelvelden**: als rechthoeken uit het AHN5 overgenomen.

Weggelaten:

- **Vensters in de zwarte onderkant van de poort**: nissen in een ondervlak printen niet.
- **Hoekbalkons** om de gebouwhoeken en balkons in de doorgang.
- **Beplanting, meubilair en schuurtjes** op de terrassen; glazen balustrades langs het dakpad: kleiner of dunner dan 0,9 m.
- **Twee smalle dakputten** (circa 1 × 3 m) en losse installaties op het dak.
- **Dekken, steigers en de binnentuin** rond en in het gebouw: die zitten in het PDOK-terrein.

## Printvorm (STL)

De GLB houdt de werkelijke vorm: een onderkant van 32°. Dat print niet zonder steun.

- **In de export van de webshop** vult de overhangopvulling zelf aan (45°): 2,3 % extra volume, alleen bij de voeten van de uitkragingen. De doorgang blijft open.
- **De losse STL** heeft onder elke uitkraging een vulling tot een vlak van 45° vanaf de top op de noordhoek (7,6 % extra volume). De poort is daarin een open spitse doorgang van circa 32 m breed op het water in plaats van 51,5 m. Zo print het model zonder steunconstructie.

## Controle (26 november 2026)

- **Generator**: `NoError`, één deel, genus 0. De 3D BAG LoD2.2 heeft 147.301 m³ vanaf het maaiveld, zonder poort.
- **Tests**: `npx vitest run tests/landmark-models.test.ts tests/landmark-api.test.ts`: de eigen test en de 60 API-tests slagen. De eigen test controleert:
  - catalogus, as en vervangen pand;
  - voetafdruk, dakrand, zonnepaneelvelden en opbouwen;
  - de top van de poort, de lege ruimte onder beide uitkragingen en de voet bij het bassin;
  - tien terrasniveaus met plantenbakken op beide lage vleugels;
  - de treden van beide trappen en de open doorgang;
  - balkons op alle vier de buitengevels;
  - de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`supportedSolid`): 2,3 % extra volume, de twee meetblokken in de poortopening blijven voor minder dan 2 % gevuld, geen doorsnede groeit meer dan 5,1 %.
- **three.js** (`GLTFLoader`): één node, 16.402 driehoeken, afmetingen 90,2 × 90,7 × 41,8 m.
- **Kaart** (dev-server, [controlekaart](http://localhost:3000/kaart/52.364337/4.98145/300/1:1/0)): het model staat op het dek (45,08 m ellipsoïdisch), de voeten van de poort in het water, de toegangsbrug vanaf de dijk ligt aan de zuidoostzijde. Met `landmarks=0` verschijnt het PDOK-pand op dezelfde plek, aan weer verdwijnt het.
- **Preview-export** op de locatie (1:570, 200 × 200 mm, 62 objecten): het model staat compleet op het terrein, met de binnentuin en het water van het PDOK-terrein in de hof.
- **Vier kanten** naast de PDOK-reconstructie en de foto's:
  - **Noord** (de poort): PDOK heeft hier dichte gevels tot het water. Het model heeft de driehoekige doorgang, de zwarte onderkanten, de punt van twee woonlagen en de balkons.
  - **Oost**: de overhangende boeg van de noordoostgevel en de afdalende terrassen van de zuidoostvleugel met de trapsleuf; PDOK heeft een rechte wand en een rafelige trap.
  - **Zuid**: twee rijen terrassen per vleugel met plantenbakken, beide trappen, de doorgang en de hof met de poort erachter; PDOK heeft brokkelige blokken zonder trappen.
  - **West**: de noordwestgevel met de schuine onderkant en de westkop met het begin van de terrassen; PDOK heeft een dicht blok.

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-pand `0363100012252462`, Locatieserver, Actueel_orthoHR en het 3D-terrein; 26 november 2026.
- AHN5 DSM 0,5 m (opname 2023) via ahn.arcgisonline.nl, `Hoogtebestand/AHN5_DSM_50cm`.
- [3D BAG, pand 0363100012252462](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012252462) (TU Delft/3D geoinformatie, CC BY 4.0): niveaus ter controle.
- [Wikipedia: Sluishuis (Amsterdam)](https://nl.wikipedia.org/wiki/Sluishuis_(Amsterdam)): BIG en Barcode Architects, geopend 13 juli 2022.
- Commons, alleen als visuele referentie:
  - [Sluishuis](https://commons.wikimedia.org/wiki/File:Sluishuis.jpg) (Hay Kranen, CC BY 4.0): de poort vanaf het IJ.
  - [Sluishuis IJburg Amsterdam 2022 - 12](https://commons.wikimedia.org/wiki/File:Sluishuis_IJburg_Amsterdam_2022_(Q107141506)_-_12.jpg) (Hay Kranen, CC BY 4.0): de noordwestgevel frontaal, met de helling van de onderkant.
  - [Sluishuis IJburg Amsterdam 2022 - 5](https://commons.wikimedia.org/wiki/File:Sluishuis_IJburg_Amsterdam_2022_(Q107141506)_-_5.jpg) (Hay Kranen, CC BY 4.0): de boeg van de noordoostgevel.
  - [Sluishuis IJburg Amsterdam 2022 - 1](https://commons.wikimedia.org/wiki/File:Sluishuis_IJburg_Amsterdam_2022_(Q107141506)_-_1.jpg) en [- 2](https://commons.wikimedia.org/wiki/File:Sluishuis_IJburg_Amsterdam_2022_(Q107141506)_-_2.jpg) (Hay Kranen, CC BY 4.0): de terrassen vanuit het zuiden en de oosthoek met de balkons.
  - [Sluishuis housing block BIG](https://commons.wikimedia.org/wiki/File:Sluishuis_housing_block_BIG.jpg) (נדבך, CC0): de poort vanuit de hof.
  - [Stairs at Sluishuis](https://commons.wikimedia.org/wiki/File:Stairs_at_Sluishuis.jpg) en [Sluishuis 5](https://commons.wikimedia.org/wiki/File:Sluishuis_5.jpg) (IchbincoolXD, CC BY-SA 4.0): de trap en de noordoostgevel.
