# Beeld en Geluid (Hilversum)

Het Nederlands Instituut voor Beeld en Geluid aan de Media Parkboulevard 1 op het Media Park (Neutelings Riedijk, 2006): een kubus van 55,2 × 55,2 m met een huid van gekleurd reliëfglas (ontwerp Jaap Drupsteen), voor de helft onder de grond. De kloof met de depots en het atrium liggen binnen en zijn van buiten alleen te zien aan de wigvormige lichtstraat op het dak. Aan de zuidzijde ligt op het dak van de parkeergarage de cascadevijver, die in zes etappes naar de gevel afdaalt. Het model bestaat uit benoemde bouwdelen in het stelsel van de gevels (prisma's, voegen, nissen), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-beeld-en-geluid.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `beeld-en-geluid.glb`: meters, Y omhoog, drie gesloten nodes die samen één geheel vormen (97.926 m³):
  - `building:kubus met plint, zwevende doos, terras, vijverranden en paviljoen` (2.112 driehoeken, 96.931 m³);
  - `water:cascadevijver` (208 driehoeken, 938 m³, 2.345 m² in zeven vlakken) met `extras.attributes` `bgt_type` `watervlakte` en `plus_type` `meer, plas, ven, vijver`, de waarden van het BGT-waterdeel van de vijver;
  - `vegetation:begroeid dak paviljoen` (52 driehoeken, 57 m³, 143 m²) met `bgt_fysiekvoorkomen` `groenvoorziening`.
- `beeld-en-geluid.json`: catalogusitem.
  - RD-oorsprong `[140373.47, 471950.63]`, het hart van de kubus.
  - `xAxis` 15,4°: langs de zuidgevel naar het oosten; +Y wijst naar het noorden. De BAG-contour van de kubus ligt in dit stelsel op u −27,58 tot 27,63 en v −27,62 tot 27,57, recht binnen 0,02 m.
- `beeld-en-geluid-1-1000.stl`: millimeters, Z omhoog, 72,4 × 124,7 × 31,7 mm, de drie onderdelen als één volume met een vlakke voet.

z = 0 ligt op het wateroppervlak van de vijver zoals PDOK dat legt: 48,78 m ellipsoïdisch, NAP +5,62 m. De voet loopt door tot −1,62 m (NAP +4,0), 1 m onder de vloer van de afrit en het terras.

De `groundSamplePoints` liggen op dat PDOK-water vlak voor de zuidgevel: `[5 −36] [15 −40] [25 −36] [−22 −40] [−4 −44]`, alle op 48,78 tot 48,79 m. Het terrein loopt rond het gebouw op: het plein aan de noord- en oostzijde ligt op NAP +7,6 tot +7,9, de afrit van de parkeergarage langs de westgevel daalt van +7,9 naar +5,0, en het dek van de garage ten westen van de vijver ligt op +8,2. Daar wordt niet bemonsterd; de kubus steekt aan die zijden in het terrein. `groundHeight` 48,78 is de ellipsoïdische terugval, `groundOffsetMetres` is 0.

Het model vervangt vier BAG-panden: `0402100001624069` (de kubus), `0402100001617959` (de parkeergarage onder de tuin, hoogteligging −1), `0402100001627922` en `0402100001626442`. De laatste drie liggen onder het paviljoen aan de zuidrand van de vijver: de PDOK-gebouwtegel bouwt het paviljoen in drie stukken op, het middendeel op het pand van de garage. De vorige versie van dit model verborg dat middendeel en zette er niets voor terug.

## Wat de stroken ten zuiden van de kubus zijn

De vijf getrapte stroken op de luchtfoto zijn geen groene daken maar de etappes van de vijver:

- de BGT heeft er één waterdeel (`W0155.d74a4611ac8e403f8e4328438b7d6114`, watervlakte, vijver); de vijf stuwen staan als knikken in de omtrek, om de 7,45 m;
- het AHN heeft er geen meetwaarden (water), alleen op de stuwen;
- Wikipedia: de tuin ligt op de parkeergarage en "de vijver daalt in zes etappes als een cascade met verlichte watervallen af naar de zuidgevel";
- de luchtfoto's van 2016 en 2018 tonen fonteinen in een van de etappes. De groene kleur is het ondiepe water.

PDOK legt de hele vijver als één vlak op NAP +5,62. Het model zet er de zes etappes overheen, als `water`, zodat ze op de kaart en in de print de kleur van water krijgen.

## Metingen

- **Dak** (AHN-DSM 0,5 m): dakvlak NAP +33,51 (mediaan van 9.289 cellen), dakrand +33,87 over 0,9 m (zuid- en westzijde; aan de noord- en oostzijde geeft het AHN een scanschaduw), een richel van de gevelonderhoudsrail op 2 m van de rand.
- **Lichtstraat**: een wig. De oostrand ligt op u = −9,1, de westrand loopt schuin van u = −12,9 (noord, v = 25,2) naar −16,4 (zuid, v = −25,5); de opstand ligt 0,75 tot 0,9 m boven het dak, het glas zelf heeft geen meetwaarden. De loopbrug eroverheen ligt op v = −3 en +35,0.
- **Dakinstallaties**: 24 blokken, als samenhangende verhogingen uit het AHN gelezen en vergeleken met de dakdelen van de 3D BAG (LoD2.2, AHN5). Hoogste punt +35,7.
- **Zwevende doos**: de BAG-contour steekt aan de zuidoosthoek 2,1 m buiten de kubus; het AHN geeft daar +14,3.
- **Stuwkruinen** (AHN): +5,9 tot 6,1, +6,2 tot 6,5, +6,8 tot 6,9, +7,2 en +7,5; de kade aan de zuidrand +7,6 tot 7,8.
- **Paviljoen**: nieuw sinds 2022 (op de luchtfoto van 2021 staan er alleen het trappenhuis en de vitrine), niet in het AHN van de WCS en niet als eigen pand in de BAG. Omtrek en hoogte komen uit de PDOK-gebouwtegel: 22,9 × 8,8 m, dak op 56,2 tot 56,5 m ellipsoïdisch (NAP +13,1), 4,9 m boven het maaiveld.
- **Luchtfoto tegen AHN**: de jaargangen 2016 tot en met 2026 tonen hetzelfde dak; alleen het paviljoen is nieuwer dan het AHN. Op de luchtfoto van 2026 staat het dak van de kubus circa 1,2 m naar het westen en 2,3 m naar het zuiden verschoven; plaatsen komen daarom uit het AHN en de BAG.

## Opbouw

### Kubus

- Blok van 55,2 × 55,2 m tot het dakvlak, met de dakrand en de railrichel.
- **Glashuid**: de huid telt zestien paneelrijen van circa 1,65 m vanaf het plein (NAP +7,5). Het model heeft één voeg per bouwlaag van 3,296 m: 0,35 m diep, met een vlakke onderzijde en een schuine bovenzijde (65°), zodat ze zonder opvulling print. Vijf voegen lopen rondom (+17,39 tot +30,57); de voegen op +10,80 en +14,09 staan alleen waar de huid tot de grond loopt (noordgevel ten westen van de pui, zuidgevel ten westen van de hal), en die op +7,5 alleen aan de zuidgevel.
- **Lichtstraat**: opstand tot +34,35 binnen de wig, met vijftien glasvelden die 0,2 m verdiept liggen tussen dwarsregels van 0,5 m, en de loopbrug als balk van 1,1 m.
- **Installaties**: blokken op hun AHN-hoogte; in de unit aan de westrand een schacht van 1 × 2,5 m tot +32,3.

### Plint

- **Noord**: pui 2,4 m terug van u = −12 tot de noordoosthoek, van het plein (+7,5) tot de onderrand van de huid (+14,09). In het gevelvlak staan vanaf u = 1,4 de W-kolommen: vier V's van 6,55 m.
- **Oost**: pui 3,0 m terug van de doos tot de hoek, zonder kolommen; de hoek van de kubus kraagt daar uit.
- **Zuid**: de heldere pui van de hal (u −15,6 tot 3,66) ligt 0,6 m terug, van het terras tot +14,09. Ten westen daarvan loopt de huid tot het terras door.
- **West**: een heldere strook langs de afrit, 0,5 m terug, tot +10,80.

### Zwevende doos

- Een L om de zuidoosthoek: langs de zuidgevel van u = 3,66 tot 29,73 en langs de oostgevel tot v = −4,86, 2,1 m buiten de gevels, van NAP +10,4 tot +14,3.
- Vensterband in de zuid- en oostwand als nis van 0,3 m (+11,1 tot +13,6).
- Eronder aan de voorrand vier V's van W-kolommen, op een vloer op de hoogte van de vijverrand. Onder de oostarm staat niets.

### Terras en steiger

- Terras van 17,2 × 11,7 m voor de pui van de hal, op 0,3 m boven het PDOK-water.
- Loopsteiger van 2 m langs de zuidgevel naar het westen (AHN +6,0), met een bassin tussen de steiger en de gevel.

### Cascadevijver

- Omtrek uit het BGT-waterdeel. Elke etappe is een betonnen bak tot 0,08 m boven zijn waterpeil; het water is een eigen laag van 0,4 m binnen een rand van 0,5 m. De stuw is de noordrand van de hogere bak.
- Peilen: etappe 1 (aan de gevel, ook onder en naast de doos) NAP +5,72, daarna +6,0, +6,45, +6,85, +7,2 en +7,5.
- Water en beton delen geen bovenvlak; de volumes van de drie nodes tellen op tot het geheel.

### Paviljoen

- Blok van 22,9 × 8,8 m met het dak op +13,1 en een dakrand van 0,9 m.
- Het dakveld ligt 0,15 m lager; de bovenste 0,4 m is de node `vegetation`. Twee units van 1,6 × 1,4 m aan de westkant steken erdoor.

## Geschat en weggelaten

Geschat:

- De voegen: één per bouwlaag in plaats van het raster van 2.244 panelen (circa 1,6 × 1,65 m), en hun diepte.
- De plint: de diepte van de teruggelegde puien en waar ze beginnen, van foto's. De hoogte volgt de paneelrijen (vier rijen boven het plein).
- De W-kolommen: 1,2 m dik in plaats van circa 0,8 m; aantal en plaats van foto's, niet gemeten.
- De onderkant van de doos (+10,4), van een frontale foto van de zuidgevel; de bovenkant komt uit het AHN.
- De dakrand aan de noord- en oostzijde, gelijk genomen aan de gemeten zuid- en westzijde.
- De glasvelden van de lichtstraat: vijftien velden in plaats van de werkelijke roedeverdeling.
- Het terras: 0,3 m boven het PDOK-water. In het AHN ligt het op +5,0; PDOK legt het water op +5,62, dus 0,6 m te hoog.
- De vijver: etappe 1 op 0,1 m boven het PDOK-water, de randen en stuwen 0,5 m breed (BGT: stuwen 0,3 m).
- Het paviljoen: de dakrand en de units van de luchtfoto. Dat het dakveld begroeid is (sedum) is een aanname naar de roodbruine kleur op de luchtfoto's van 2023 tot 2026; de gevels zijn niet gemodelleerd omdat er geen bron voor is. De luchtfoto laat het dak tot 0,8 m verder naar het zuiden zien dan de PDOK-tegel.

Weggelaten:

- De kloof, het atrium en de brug naar de ingang: binnen, van buiten niet te zien.
- Het kleurpatroon en het reliëf van de glaspanelen: geen vorm op deze schaal.
- De tegelpaden, leidingen en dakdoorvoeren op het dak (vlak of smaller dan 0,9 m).
- Parasols en meubilair op het terras, de fonteinen in de vijver.
- De verdiepte strook en de trap langs de oostgevel, de trap naar de vijver bij de zuidoosthoek, de afrit en de keerwanden: dat is maaiveld en zit in het PDOK-terrein.
- De inrit van de parkeergarage en de trap bij de zuidwesthoek van de afrit.

## Controle

- **Generator**: de drie nodes `NoError`; het geheel is één deel, de volumes tellen op (96.931 + 938 + 57 = 97.926 m³).
- **AHN** (STL van bovenaf geraster op 0,5 m tegen het DSM): het dak van de kubus 95,9 % binnen 0,5 m en 97,6 % binnen 1 m; de vijverranden 97,5 % en 99,2 %. Het hele model 86,9 % en 91,6 %, zonder het paviljoen (niet in het AHN) 91,3 % en 96,2 %. De rest zit in het terras (bewust 0,9 m boven het AHN, zie hierboven) en in de cellen langs de gevels.
- **Printbaar op 1:1000** (`supportedSolid`, 45°, de drie onderdelen samen opgevuld): de export voegt 0,38 % toe, als wiggen onder de onderrand van de huid boven de puien en onder de doos. De puien en de ruimte onder de oostarm van de doos raken voor circa een vijfde gevuld, de strook met de W-kolommen onder de doos voor 41 % (20 % is kolom). Boven +14,1 verandert geen doorsnede. De sweep met steun v3 geeft op 1:1000 en 1:2000 geen losse delen.

## Bronnen

- [Wikipedia](https://nl.wikipedia.org/wiki/Nederlands_Instituut_voor_Beeld_en_Geluid): 54 × 54 m, 26 m hoog, begane grond plus zeven verdiepingen, 2.244 glaspanelen, de tuin op de parkeergarage en de cascade in zes etappes.
- PDOK BAG (de vier panden) en BGT (het waterdeel), december 2026.
- AHN DSM en DTM 0,5 m via de PDOK-WCS (`dsm_05m`, `dtm_05m`).
- 3D BAG LoD2.2 van pand `0402100001624069`, als controle van de dakdelen.
- De PDOK 3D-gebouwtegel en -terreintegel: de hoogte van het paviljoen en het wateroppervlak.
- PDOK-luchtfoto's 2016 tot en met 2026.
- Foto's van [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Building_of_Netherlands_Institute_for_Sound_and_Vision), alleen als visuele referentie voor de plint, de W-kolommen, de doos en de paneelverdeling.
