# Van Nellefabriek (Rotterdam)

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `van-nellefabriek.glb` | Catalogusbron in meters: node `building:fabriek` (fabrieksstrook, hallen, expeditiegebouw, kantoor, ketelhuis, tank, schoorsteen en de twee loodsen langs de Schie als gesloten solid) |
| `van-nellefabriek-1-1000.stl` | Het complex op 1:1000 met de onderkant (NAP -0,5 m) op het printbed (277 × 338 × 45,7 mm); het ketelhuis, de tank, de schoorsteen en de twee loodsen zijn losse delen |
| `van-nellefabriek-grondplaat-1-1000.stl` | Idem op een grondplaat van 1 mm |
| `van-nellefabriek.json` | Catalogusitem met RD-georeferentie, vervangen BAG-panden, hoofdmaten en bronnen |

De GLB is in meters met de glTF-conventie Y omhoog. De oorsprong ligt op RD
(89323,24, 437704,44), tussen de fabriek en het expeditiegebouw, op het
maaiveld (NAP 0 m). Het model staat in het stelsel van het gebouw: +X (u)
wijst 37,53 graden noord van oost, dwars op de fabrieksstrook naar de Schie,
en +Y (v) langs de strook naar het noordwesten (`xAxis` in de JSON). Het
maaiveld wordt op elf punten direct rond de gebouwen bemonsterd
(`groundSamplePoints`, AHN NAP 0,0 tot +0,3 m); `groundHeight` 43,63 is het
laagste PDOK-maaiveld op die punten (ellipsoïdisch) als terugval. Vervangt de
PDOK-reconstructie van `NL.IMBAG.Pand.0599100000763318` (fabriek en hallen),
`NL.IMBAG.Pand.0599100000763320` (expeditiegebouw),
`NL.IMBAG.Pand.0599100000763317` (kantoor),
`NL.IMBAG.Pand.0599100000763319` (ketelhuis) en de loodsen
`NL.IMBAG.Pand.0599100000763322` en `NL.IMBAG.Pand.0599100000763321`.

Opbouw (hoogtes in NAP):

- **Fabrieksstrook** van 19,3 m diep tussen de BAG-gevels: de tabaksfabriek
  (acht lagen, +31,09 m), de koffiefabriek (vijf lagen tot het terras op
  +19,92 m aan de achterzijde, met de teruggelegde branderij op +23,75 m) en
  de theefabriek (drie lagen, +12,75 m) met het smalle eindtravee.
- **Sheddak van de koffiefabriek**: zaagtanden onder 45 graden op de gevels,
  steek 4,04 m (de kolomafstand van 5,71 m gedeeld door wortel 2), oplopend van
  +23,75 naar +25,30 m met het glas op het noorden.
- **Glasgevels**: per bouwlaag een band van 2,2 m hoog die 0,3 m terugligt
  tussen de borstweringen, met een schuine bovenkant van 50 graden.
  Vloerpeilen +5,30 m en daarboven om de 3,69 m, afgeleid uit de dakhoogtes
  van de drie fabrieken. De trappenhuizen en kopgevels zijn dicht.
- **Trappenhuizen** aan de straatzijde: tussen tabak en koffie (+31,07 m,
  liftopbouw +34,21 m, balkons +29,5 m) en tussen koffie en thee (+23,73 m,
  twee liftopbouwen +27,03 m), elk met hun lage aanbouw; aan de zuidkop het
  trappenhuis (+34,24 m) met de liftopbouw (+39,7 m) en de balkons.
- **Theekoepel** op de tabaksfabriek: trommel van 4,6 m straal met een
  dakschijf van 5,2 m straal op +37,20 m, op een schuine kraag.
- **Hallen**: de hoge hal (+14,46 m), de lage hal (+9,10 m) met zes sheds
  (nok +11,20 m, steek 8,74 m, glas op het noordwesten), de gang (+5,19 m) en
  de hallen ten zuiden ervan (+7,12 en +7,70 m, opbouwen +9,46 en +9,30 m).
- **Expeditiegebouw** (+12,70 m) met twee dakopbouwen (+15,32 m), glasbanden
  rondom en de luifel boven het laadperron (bovenkant +4,07 m).
- **Transportbruggen** als kokers van 2,8 m hoog: twee van de koffiefabriek
  naar het expeditiegebouw (1,6 m breed), met aan beide einden een steil stuk:
  de bovenkant loopt van +6,1 m aan de fabrieksgevel onder 35 graden naar de
  knik op +8,5 m, dan flauw op naar +11,1 m en vanaf de tweede knik onder 22
  graden omlaag naar +9,4 m aan het expeditiegebouw (AHN-DSM per 0,5 m, beide
  bruggen gelijk); en twee lange recht boven elkaar van de tabaksfabriek omlaag (1,8 m breed),
  die op 0,25 m langs het trappenhuis scheren. De bovenste loopt van de zesde
  bouwlaag naar de bovenste laag van het expeditiegebouw (bovenkant +22,83
  naar +12,02 m, uit het AHN-DSM). De onderste is in het DSM onzichtbaar omdat
  ze eronder ligt; ze vertrekt drie lagen lager en komt één laag lager aan
  (vloer +8,99 naar +5,30 m, afgelezen van een foto van de RCE). De loopbrug
  van het kantoor naar de kop van de fabriek ligt op +7,1 m.
- **Kantoor**: de rechte vleugel (+18,08 m) met het trappenhuis (+20,53 m), de
  gebogen vleugel (+13,21 m) op de BAG-boog met glasbanden per recht stuk, de
  laagbouw ertussen (+8,63 m) en de portiersloge aan het eind (+5,31 m).
- **Ketelhuis**: de lage bunker (+5,0 m) met de halfronde uitbouw, het hoge
  ketelhuis (+13,7 m), twee tongewelven (kruin +12,15 en +12,05 m), de tank
  (+12,75 m) en de achtkante schoorsteen: een schacht van 2,6 m aan de voet
  en 2,0 m aan de kop, een uitkragende kraag van +43,2 tot +44,2 m en de
  rookpijpen als stomp tot +45,2 m.
- **Loodsen langs de Schie**: de lange loods aan het water (40 × 201 m) met
  twaalf schaaldaken dwars op de loods, elk een cirkelboog van de goot op
  +5,2 m naar de kruin op +6,5 m over 16,8 m, als één doorsnede geëxtrudeerd;
  en de L-vormige loods erachter met een plat dak op +4,45 m.

Het vorige model bestond uit 18 blokken met op hele meters afgeronde daken,
zonder sheddaken, schoorsteen, tank, luifel, loopbrug naar het kantoor en de
loodsen, en met rechte bruggen op een kiel.

Vergelijking met het AHN-DSM: binnen de voetafdruk ligt 92 % van de circa
124.000 cellen binnen 0,5 m, 96 % binnen 1 m en 98 % binnen 2 m (mediaan
0,0 m). De rest zit op de dakranden en in het glas van de sheddaken, waar het
DSM gaten heeft.

Printbaar op 1:1000: zonder de bruggen en de luifel heeft het model geen
ondervlak dat vlakker hangt dan 45 graden; het script controleert dat. De
bruggen en de luifel hangen vrij zoals in het echt en krijgen in de export
opvulling. Met Ondersteuning v3.0 op 1:1000 is dat 1,1 cm³ bij 326 cm³ model,
zonder printbare delen die ongedragen blijven. De dunste delen zijn de
bruggen (1,6 m breed), de schoorsteen (2,0 m onder de kraag) en de stomp van
de rookpijpen (1,2 m).

Geschat: de hoogte van de brugkokers, de peilen van de onderste lange brug
(van een foto), de tapsheid en de kraag van de
schoorsteen (van een foto), de straal van de trommel van de theekoepel, de dikte van de
luifel en de vloerpeilen van het kantoor. Weggelaten: de dakletters VAN NELLE
(staven dunner dan 0,9 m), het hekwerk op de schoorsteen, de vakwerken en het glas van de bruggen, de
lichtstraten en kleine installaties op de daken (lager dan 0,9 m, ook de
lichtstraten en de flauwe welving van 0,5 m op de L-vormige loods), het lage
laadperron langs de tabaksfabriek en de installaties ten zuiden van de lage
hal.

Bronnen: [Wikipedia](https://nl.wikipedia.org/wiki/Van_Nellefabriek)
(Brinkman en Van der Vlugt, 1925-1931, werelderfgoed), PDOK BAG (de zes
contouren), PDOK AHN (DSM en DTM 0,5 m via WCS, in het gebouwstelsel
uitgelezen: dakranden, dakhoogtes, sheddaken, bruggen, schoorsteen en
maaiveld), de PDOK luchtfoto en foto's van de Rijksdienst voor het Cultureel
Erfgoed op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Van_Nelle_Factory,_Rotterdam)
(bruggen, trappenhuizen, schoorsteen en gevelindeling).
