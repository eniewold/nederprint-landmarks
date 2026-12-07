# Omroeptoren (Hilversum)

De straalverbindings- en zendtoren aan de Witte Kruislaan 47, aan de noordkant
van het Media Park: een bijna vierkante betonschacht van J.H. van der Zee en
A. Auer (1973) met zeven ringen, in 2001 met een stalen vakwerkmast verhoogd
tot 196 m.

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `omroeptoren-hilversum.glb` | Catalogusbron in meters: nodes `building:Omroeptoren met ringen, schotelbordessen en mast` en `building:Laagbouw rond het binnenterrein` |
| `omroeptoren-hilversum-1-1000.stl` | Toren en laagbouw in één stuk op 1:1000 (102 × 76 × 197 mm) |
| `omroeptoren-hilversum.json` | Catalogusitem met RD-georeferentie, vervangen BAG-panden, hoofdmaten en bronnen |

Generator: `node scripts/generate-omroeptoren-hilversum.mjs` (`--scale 2000`
voor een STL op 1:2000).

## Oorsprong en oriëntatie

De oorsprong ligt in het hart van de schacht op het maaiveld van het
binnenterrein (RD 139788,30 / 472752,02, NAP +6,28 m). Dat hart is het midden
van de BGT-contour van het torenpand zonder de lage aanbouw; het midden van de
mast in het AHN ligt er 0,4 m vandaan. De top staat op de luchtfoto 12 m
noordelijker door de scheefstand van de opname; daar is niets op geplaatst.

Het model is gebouwd in het stelsel van de toren: +X haaks op de oostgevel, +Y
haaks op de noordgevel. De gevels staan 10,43 graden tegen de klok in gedraaid
(lengtegewogen richting van de BGT-zijden; het lage gebouw staat op dezelfde
hoek), en die draaiing staat in `xAxis` [0,98348; 0,18103]. De STL is niet
gedraaid.

Het maaiveld wordt op vier punten op het binnenterrein bemonsterd, op 9 tot
10 m van het hart (`groundSamplePoints`); `groundHeight` 49,42 m is de laagste
PDOK-terreinhoogte op die punten (ellipsoïdisch). De onderkant van het model
ligt 0,5 m onder z = 0.

## Vervangen panden

- `NL.IMBAG.Pand.0402100001475178`: de toren zelf (1977 in de BAG, 114 m²).
  De PDOK-reconstructie is een hoekige kolom met groeven tot 143,6 m, zonder
  ringen en zonder mast.
- `NL.IMBAG.Pand.0402100001475607`: het lage U-vormige gebouw rond het
  binnenterrein (3584 m²). Dit pand is geen deel van de toren, maar de
  PDOK-reconstructie ervan heeft punten van de ringen meegenomen: in de
  verbinding tussen toren en oostvleugel, tot 4 m naast de schacht, staan
  dakvlakjes op 19, 29, 86, 95 en 115 m. Dat is een naald die door de platforms
  heen tot boven het dak van de bovenste ring steekt. Daarom is het gebouw als
  tweede onderdeel meegenomen, als blokken op de hoogte uit het AHN.

## Onderdelen

Toren (één gesloten volume):

- Schacht van 9,9 m in het vierkant. Elke gevel bestaat van links naar rechts
  uit de kopse kant van de wand om de hoek (2,0 m), een vensterstrook (1,2 m,
  als nis van 0,5 m) en het brede wandvlak; de vier gevels zijn zo in
  molenwiekopstelling gelijk.
- Kroon: de vier wandvlakken eindigen op 140,3 m, de kern en de opstanden rond
  de vensterstroken op 143,6 m.
- Vier open platforms van 20,66 m doorsnede met de bovenkant op 79,1, 86,3,
  91,4 en 96,1 m: een plaat die naar de schacht toe dikker wordt, op getrapte
  consoles op de vier hoeken.
- Drie glazen ringen van 20,66 m, daken op 105,9, 110,85 en 115,8 m, elk met
  een dakrand, een 0,35 m terugliggende glasband en een borstwering; de
  onderkant loopt schuin terug naar de ring eronder, de onderste rust op
  consoles.
- Twee stalen schotelbordessen aan de zuid-, oost- en westkant van de voet
  (17,9 m breed, bovenkant op 14 en 22 m) en de lage aanbouw tegen de
  zuidgevel.
- Mast: het vakwerk als dichte staaf van 3,2 naar 2,8 m in het vierkant tot
  184,8 m, 45 graden gedraaid ten opzichte van het noorden, en daarboven de
  antennepaal tot 196 m.

Laagbouw (één gesloten volume, zeventien dakvlakken en twaalf installaties):
oostvleugel 3,69 m, verbinding met de toren 3,1 m, zuidvleugel 11,33 m (west)
en 12,22 m (oost), zuidoostblok 9,0 m met drie koelmachines tot 10,1 m,
westvleugel met de buitenste hal op 12,09 m, een tussenlid op 10,7 m en de
binnenste strook op 11,33 m met een opbouw tot 14,61 m, en het noordblok op
15,05 m met een opbouw tot 17,57 m. Op de zuidvleugel staan acht stellingen en
cabines van 14,9 tot 17 m.

## Wat uit bronnen komt en wat geschat is

Gemeten:

- Voetafdruk, hart en richting van de schacht: BGT en BAG (10,01 × 9,82 m).
- Kroon: AHN-DSM en 3D BAG geven stroken op NAP +146,6 m langs alle vier de
  gevels en een dakvlak op NAP +149,9 m, dus 140,3 en 143,6 m boven het
  maaiveld. Wikipedia en tgooi.info noemen 142 m voor het beton; het model
  volgt de meting.
- Totale hoogte 196 m en ringdiameter 20,66 m: Wikipedia en tgooi.info. Het
  AHN bevestigt de straal (hoge punten tot 10,4 m uit het hart).
- Daken van de laagbouw: mediaan van het AHN-DSM per dakvlak; contouren uit de
  BAG, met de dakrand van de zuidvleugel 0,4 m naar binnen en die van het
  zuidoostblok 1,2 m naar het noorden zoals het AHN ze toont.

Uit foto's:

- De hoogtes van de ringen, van het vakwerk en van de antennepaal zijn gemeten
  op `ZendmastHilversum2017-4.jpg`, een opname van ver uit het noordnoordoosten,
  en geschaald tussen de bovenkant van het beton (143,6 m) en de top (196 m):
  0,109 m per pixel. Met de ringdiameter als maat is de schaal 2 % groter en
  liggen de ringen 1 tot 1,5 m lager. De bronnen noemen 83 m voor de eerste
  ring; de foto geeft 79 m voor het onderste platform en 86 m voor het tweede.
  Het AHN-DSM helpt hier niet: in de zone van de ringen staan waarden tussen 20
  en 100 m door elkaar.
- Breedte van de wandkop (foto 2,1 m, BGT 1,6 m), diepte van de vensternis,
  maat en trede van de consoles, dikte van de platformrand (in het echt circa
  0,5 m, hier 0,9 m) en de verdeling van de glazen ringen.
- De schotelbordessen: de omtrek komt van de luchtfoto (17,9 m breed, zuidrand
  9,1 m uit het hart), de twee hoogtes zijn geschat op een dronefoto uit 2014
  en het noordelijke einde (2 m voorbij het hart) is een aanname, want de
  ringen dekken het op de luchtfoto af.
- De hoogte van de lage aanbouw tegen de zuidgevel (4,2 m) is niet gemeten.

Dikker dan in het echt, voor de print: de antennepaal is 1,8 m in plaats van
1,0 m (0,8 m dikker) en loopt door tot 196 m, waar in het echt de laatste
2 m een spriet van circa 0,2 m is. Het vakwerk van circa 3 m is een dichte
staaf van dezelfde buitenmaat. De schotelbordessen zijn 0,9 m dik; in het echt
een rooster op liggers.

## Weggelaten

- Schotels en antennes op de platforms en de antennepanelen rond het vakwerk
  (kleiner dan 1,5 m per stuk; de panelen maken de mast op foto's tot 6,5 m
  breed).
- Grote schotels: de dronefoto van 2014 toont er meerdere op de bordessen en op
  de zuidvleugel, de luchtfoto van nu toont er op de bordessen geen en op de
  zuidvleugel andere dan het AHN. Alleen de stellingen en cabines waar ze op
  staan zijn als blok opgenomen.
- Leuningen, ladders, kooiladder aan de glazen ringen en de ventilatiekappen in
  de vensterstroken (kleiner dan 0,9 m).
- Twee kabelgoten van circa 0,4 m tussen de toren en de zuidvleugel, op 7 m
  hoogte.
- Twee smalle open schachten in het dak van de kroon (0,6 tot 1,3 m breed).
- Zonnepanelen, spanten boven de westelijke hal en kanalen smaller dan 2 m op
  de daken van de laagbouw.

## Controle

- Generator: beide nodes `NoError`, genus 0, elk één geheel; toren 8152
  driehoeken (20,66 × 20,66 × 196,5 m), laagbouw 544 driehoeken
  (101,9 × 76,2 × 18,07 m).
- Print op 1:1000 met opvulling onder 45 graden: de toren krijgt 12,6 % volume
  erbij, als kraag onder elk platform en onder de onderste glazen ring en als
  wig onder de schotelbordessen. Schacht, glazen ringen, kroon en mast blijven
  gelijk, en tussen de ringen blijft het aan de rand open (doorsnede op 82 m:
  159 van 335 m²). De groeven tussen de glazen ringen lopen grotendeels dicht.
  De laagbouw krijgt niets erbij. De sweep van de webshop meldt op 1:1000 en
  op 1:2000 geen ongedragen oppervlak.
- Vorm tegen het AHN-DSM, van bovenaf gerasterd: laagbouw 83,7 % binnen 0,5 m
  en 90,4 % binnen 1 m; de rest zit op dakranden en bij stellingen waar het AHN
  schotels zag. Voor de toren is die vergelijking niet te maken: op de kroon
  staat de mastvoet met antennes door het dakvlak heen.
- De slanke delen op 1:2000: antennepaal 0,9 mm, vakwerk 1,4 tot 1,6 mm,
  platformrand en bordessen 0,45 mm dik. Geen proefdruk gemaakt.

## Bronnen

- [Wikipedia: Omroeptoren van Hilversum](https://nl.wikipedia.org/wiki/Omroeptoren_van_Hilversum)
  en [Wikidata Q44595985](https://www.wikidata.org/wiki/Q44595985) (BAG-pand
  van de toren).
- ['t Gooi: KPN-toren](http://www.tgooi.info/omroep/kpn_toren.php).
- [Wikimedia Commons: Zendmast Hilversum](https://commons.wikimedia.org/wiki/Category:Zendmast_Hilversum):
  `ZendmastHilversum2017-4.jpg` (opstand), `KPN-zendmast Hilversum.jpg` (ringen
  en consoles), `KPN Zendmast.JPG`, `ZendmastHilversum2017-1.jpg` en `-2.jpg`
  (schacht, kroon en voet), `DJI00501.jpg` (bordessen en binnenterrein). De
  foto's zijn alleen als referentie gebruikt en staan niet in de repo.
- PDOK: BGT (pand), BAG-WFS (panden 0402100001475178 en 0402100001475607),
  AHN-WCS `dsm_05m` en `dtm_05m`, luchtfoto `Actueel_orthoHR` en de
  gebouw- en terreintegels van de 3D Basisvoorziening; 3D BAG voor de
  dakniveaus van de kroon. Opgehaald op 6 december 2026.

Licentie van het model: eigen werk op basis van open bronnen.
