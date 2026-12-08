# Muziekpaviljoen (Hilversum)

Het radiogebouw aan de Frits Spitsstraat 1 en 3 op het Media Park, direct ten westen van Beeld en Geluid (P.J. Elling, 1962-1966, gemeentelijk monument). Gebouwd als muziekbibliotheek, fonotheek en radiostudio's van de Nederlandse Radio Unie; onder het NOB heette het Audiocentrum (gebouw 1), Hilversum 3 en 3FM zonden er tot 2004 uit. Sinds de verbouwing van 2011 is het een bedrijfsverzamelgebouw met onder meer de studio's van EMG (nu Gravity Media); toen is ook de grote kelder voor regiewagens gebouwd, met het groene dak erop. De slug van het model is `radiogebouw-media-park-hilversum`.

Het complex staat in een helling: het maaiveld ligt aan de zuidwestkant op NAP +12,3 m en zakt naar +6,4 m langs de noordgevel. Het kelderdek ligt aan de zuidwestkant gelijk met het voorplein en staat aan de noordkant 5,9 m boven het maaiveld.

## Bestanden en plaatsing

- `radiogebouw-media-park-hilversum.glb`: meters, Y omhoog, vier gesloten nodes die samen één geheel vormen (94.691 m³, 4.896 driehoeken over de vier nodes, genus 0):
  - `building:Muziekpaviljoen met kelderdek, zuidvleugel, middenvleugel, entreehal, gang en luifel` (3.156 driehoeken, 86.592,7 m³);
  - `vegetation:grasdak` (20 driehoeken, 2.161 m², 1.126,5 m³) met `extras.attributes` `bgt_fysiekvoorkomen` `groenvoorziening` en `plus_fysiekvoorkomen` `gras- en kruidachtigen`;
  - `road:voorplein en binnenhof` (222 driehoeken, 628,6 m³) met `bgt_functie` `voetpad` en `bgt_fysiekvoorkomen` `open verharding`;
  - `building:schotelgebouw Media Parkboulevard 7` (1.498 driehoeken, 6.343,2 m³).
- `radiogebouw-media-park-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140290, 471880]`, midden in de middenvleugel.
  - `xAxis` 10,33°: langs de vleugels naar het oostnoordoosten (naar Beeld en Geluid). +Y wijst naar het noordnoordwesten. De lange BAG-randen liggen op 10,2 tot 10,5°; de dakranden in het AHN lopen in dit stelsel recht.
  - `replacesBuildings`: BAG-panden `0402100001618018` (het Muziekpaviljoen met de kelder) en `0402100001618013` (het schotelgebouw).
  - `replacesTerrain`: BGT-wegdeel `G0402.b5b23aa4cf4d421eb4561004984daed6`, zie [Maaiveld](#maaiveld).
- `radiogebouw-media-park-hilversum-1-1000.stl`: millimeters, Z omhoog, 94,5 × 115,5 × 18,3 mm, vlakke voet. Dit is de printvorm: gelijk aan de GLB, met de ruimte onder de luifel dicht (1,2 % meer volume).

z = 0 ligt op het maaiveld langs de noordgevel, NAP +6,42 m. De voet loopt door tot −3,0 m (NAP +3,42): overal rond het complex ligt het terrein hoger.

### Maaiveld

De `groundSamplePoints` liggen 2,2 m buiten de noordgevel van de kelder: `[−30 53,5] [−24 53,5] [−18 53,5] [−12 53,5]`. Het PDOK-terrein is daar 49,63 tot 49,69 m ellipsoïdisch (AHN-maaiveld NAP +6,36 tot +6,51). `groundHeight` 49,63 is de ellipsoïdische terugval, `groundOffsetMetres` is 0. Het voorplein (NAP +12,32) komt zo op 55,53 m, gelijk met het PDOK-gazon ten zuiden ervan (55,55 m).

In de BGT is het hele kelderdek, inclusief het binnenhof, één wegdeel (voetpad, open verharding, hoogteligging 0). PDOK heeft daar geen maaiveldpunten en interpoleert het als een schuin vlak van NAP +12,95 (zuidwesthoek) naar +6,0 (noordoosthoek), dwars door de kelder en in de zuidwesthoek tot 0,6 m boven het werkelijke voorplein. Het model vervangt dat vlak door het dek, het gras en de bestrating; daarom staat het wegdeel in `replacesTerrain`. Het ligt geheel binnen de voetafdruk van het model.

### Buurpanden

- `0402100001618013` (Media Parkboulevard 7, 1994, met de schotels op het dak) zit aan het complex vast: de 3D BAG geeft een gedeelde wand van 51 m², de dekstrook van de kelder sluit aan op de zuidgevel en de westgevel is de wand van de inrit naar de kelder. Het is meegenomen als eigen node.
- `0402100001618014` (Media Parkboulevard 11, 1994) staat 2,8 m los van de keldergevel, met maaiveld ertussen en zonder gedeelde wand in de 3D BAG. Het blijft de PDOK-reconstructie.
- Beeld en Geluid en het parkeerdek ten noorden horen niet bij dit model.

## Metingen

Alle hoogtes komen uit het AHN-DSM op 0,5 m, uitgelezen in het gebouwstelsel; de 3D BAG (LoD2.2 op AHN5, 2023) geeft dezelfde niveaus.

- **Grasdak.** Kleinste-kwadratenvlak door 8.000 cellen: NAP = 12,553 − 0,00020 u − 0,00054 v, rms 0,035 m. De helling is 0,06 % (0,03°): het dak is vlak. Wat helt is het maaiveld eromheen. De grindrand rond het gras ligt op +12,31 en is 1,8 tot 2,7 m breed.
- **Voorplein en binnenhof.** Voorplein +12,33, binnenhof +13,05, vijf plantenbakken van 2,5 × 2,4 m met de bovenkant op +13,68, hart op hart 7,15 m.
- **Zuidvleugel.** Kopblok en hoge strook +21,02. Glazen hal: twee dakvlakken, NAP = 20,923 + 0,03091 v (zuid, rms 0,034) en 17,872 − 0,0392 v (noord, rms 0,036); nok +19,58 op v = −43,52.
- **Middenvleugel.** Hoge strook +21,00. Lager deel: NAP = 19,289 + 0,02352 v (zuid, rms 0,033) en 19,968 − 0,03554 v (noord, rms 0,026); nok +19,56 op v = 11,50. Oostblok +17,47.
- **Entreehal** +17,47, **gang** +17,00, **luifel** +13,45, **schotelgebouw** +16,62 met schoteltoppen op +18,1 tot +19,5.
- Wanden uit de BAG en het BGT-pand (het binnenhof en het dek liggen buiten het BGT-pand).

## Opbouw

Het script bouwt in het gebouwstelsel (u, v), dat hier ook het modelstelsel is.

- **Kelderdek**: de BAG-contour als blok tot +12,32, met de dekstrook tot de zuidgevel van het schotelgebouw.
- **Grasdak**: L-vorm om de middenvleugel, als hellend vlak volgens de planvergelijking (geen trapjes). De graslaag begint 0,3 m onder de grindrand en is circa 0,53 m dik; het gebouw houdt eronder op, zodat de twee nodes geen bovenvlak delen.
- **Bestrating**: voorplein, twee treden en het binnenhof als laag van 0,5 m; de plantenbakken en het bordes van de entree steken erdoorheen.
- **Vleugels**: wanden tot onder de dakplaat, daarboven het dak over een grotere rechthoek (overstek 0,4 tot 1,2 m, plaat 0,5 m). De flauwe zadeldaken zijn twee vlakken die elkaar in de nok snijden.
- **Gevels**: vensters als nissen van 0,3 m. Glazen hal: dertien traveeën in twee stroken met de borstwering ertussen. Kopblok: vier vensters per laag en de glasstrook van het trappenhuis. Entreehal: zes glastraveeën naast het tochtportaal.
- **Dak**: twaalf koepels op het haldak, dertien langs de dakopstand van de middenvleugel, twee luiken en twee dakkasten.
- **Gang en luifel**: de gang als blok, de luifel als plaat van 0,5 m op vier kolommen, open eronder.
- **Schotelgebouw**: blok met zes schotels van 3,4 m en drie van 2,0 m (schijf op een voet, de as 30° boven de horizon naar het zuiden) en de koelunit.

## Geschat en weggelaten

Geschat:

- Vensterritme en -maat: naar een foto van de zuidwestkant (2014) en een luchtfoto uit het zuidoosten (2022). De gevels aan het binnenhof, de noordgevel van de middenvleugel en het oostblok zijn niet van dichtbij gefotografeerd en volgen hetzelfde ritme.
- De glazen hal heeft in het echt circa 44 stijlen; het model heeft dertien traveeën.
- De overstekken: het AHN toont langs de dakranden een gemengde strook van 0,5 tot 2 m; breedte per gevel daaruit geschat, de plaat is in het echt dunner dan 0,5 m.
- De kolommen onder de luifel zijn niet waargenomen; hoogte van het tochtportaal (+16,2) geschat.
- De stand van de schotels (30°, naar het zuiden) en hun maat; de plaats komt uit het AHN en de luchtfoto.
- Koepels 1,1 m in plaats van circa 0,9 m; traptreden van 0,95 m.

Weggelaten:

- De gevels van de kelder (noord- en oostzijde, bij de inrit): er zijn geen foto's van gevonden, dus geen deuren of ramen.
- Kelderramen in de plint (circa 0,6 m hoog), de lantaarnpalen in de plantenbakken, hekwerken en de stalen trap aan de westgevel van het schotelgebouw: kleiner dan 0,9 m.
- Het stalen frame waarop de schotels staan (open constructie, in het AHN 0,2 m) en de kleinste schotels.
- De zonwering aan de gevels (open lamellen); alleen de dakplaat steekt over.

## Controle (8 december 2026)

- Generator: elke node `NoError` en één geheel, de volumes tellen op tot het geheel (geen overlap), niets onder de vlakke onderkant.
- AHN-pasvorm (STL van bovenaf gerasterd op 0,5 m tegen het DSM): 92,9 % binnen 0,5 m en 94,5 % binnen 1 m; grasdak 100 %, middenvleugel 94,8 / 96,5 %, zuidvleugel 91,2 / 92,9 %. De afwijkingen liggen langs de dakranden (overstekken, gemengde AHN-cellen) en op de schotels.
- Printcontrole op 45° (`supportedSolid`, de vier onderdelen samen): 0,50 % extra volume, onder de luifel, de overstekken en de nissen; gras en bestrating houden hun vorm. Sweep v3: op 1:1000 geen los oppervlak, op 1:2000 0,36 mm² waarvan 0 printbaar.
- Niet gecontroleerd op de kaart of in een preview-export (subagent zonder browser). Na te kijken: of het gras de groene klassekleur krijgt, of het voorplein aansluit op de straat en het gazon, en of onder het model geen gat zichtbaar is nu het BGT-wegdeel verborgen wordt.

## Bronnen

- PDOK: BAG-panden `0402100001618018` (1966) en `0402100001618013` (1994), BGT (pand `G0402.855ea64ded4c4eb0bf587d732ddcb7a4`, wegdeel `G0402.b5b23aa4cf4d421eb4561004984daed6`, luifel `G0402.5fc46f4fa96744d2a0df00ee9a586471`), luchtfoto Actueel_orthoHR en het PDOK-terrein (3D Basisvoorziening); 8 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK-WCS (`dsm_05m`, `dtm_05m`).
- 3D BAG LoD2.2 (api.3dbag.nl), als controle op de dakniveaus en de gedeelde wand.
- <https://nl.wikipedia.org/wiki/Muziekpaviljoen>: naam, architect, bouwjaren, Audiocentrum (gebouw 1), verbouwing 2011, monumentstatus. Wikidata [Q111724001](https://www.wikidata.org/wiki/Q111724001); OpenStreetMap [way 52652675](https://www.openstreetmap.org/way/52652675) (Muziekpaviljoen, `ref:bag` 0402100001618018).
- Foto's van Wikimedia Commons, alleen als visuele referentie: [zuidwestkant, 2014](https://commons.wikimedia.org/wiki/File:Muziekpaviljoen_te_Hilversum_vernieuwd.JPG), [entreehal, 2007](https://commons.wikimedia.org/wiki/File:Hilversum_Audiocentrum1_Main_Entrance_1.jpg), [luchtfoto uit het zuidoosten, 2022](https://commons.wikimedia.org/wiki/File:Media_Park,_Hilversum_2022-10-18.jpg).
