# RTL-gebouw (Hilversum)

Hoofdkantoor van RTL Nederland op het Media Park (Barend en Van Dorpweg 2, bouwjaar 2000 in de BAG). RTL Nederland is sinds 1 juli 2025 een dochter van DPG Media; volgens Wikipedia trok RTL in 2003 in dit pand, dat daarvoor van John de Mol Produkties was. Het is een kamvormig complex op een helling: een hoge westvleugel om een verdiept binnenhof, twee lage dwarsvleugels met daartussen twee open hoven en een vierkante middenopbouw, en een lange oostvleugel langs de Mies Bouwmanboulevard die aan de zuidkant als brug over de Barend en Van Dorpweg doorloopt tot op Studio 22. In elk van de twee hoven staat een laag paviljoen met een gebogen wand en een schuine pui. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (prisma's, een cirkelwand, een planvergelijking en een kegelvlak voor de schuine puien), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-rtl-gebouw-hilversum.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `rtl-gebouw-hilversum.glb`: meters, Y omhoog, één gesloten node `building:RTL-gebouw met de westvleugel, de dwarsvleugels, de hofpaviljoens en de oostvleugel` (één deel, genus 5: drie hoven, de brug en de twee openingen tussen de kolommen van de arcade; 1.946 driehoeken, 88.746 m³).
- `rtl-gebouw-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140216.56, 472551.9]`: het hart van de vierkante middenopbouw (AHN-dakranden), op de symmetrieas van de BAG-contour.
  - `xAxis` 15,38°: 30 van de 35 randen van de BAG-buitencontour liggen tussen 15,32 en 15,45° (de andere vijf zijn korter dan 3,7 m); de AHN-dakranden lopen in dit stelsel recht. +X wijst naar de boulevard (oost), +Y naar het noorden.
- `rtl-gebouw-hilversum-1-1000.stl`: millimeters, Z omhoog, 100,7 × 75,9 × 27,6 mm, vlakke voet. De werkelijke, open vorm: zie [Printen](#printen).

Het gebouw staat op een helling. z = 0 ligt op het maaiveld aan de westkant, NAP +4,9 m; aan de oost-, noord- en zuidkant ligt het maaiveld een bouwlaag hoger, op +8,3. De `groundSamplePoints` liggen langs de westgevel, tussen de gevel en de afrit naar de garage: `[−59 −20] [−59 0] [−59 10] [−59 20]`. Het PDOK-terrein ligt daar op 47,99 tot 48,16 m ellipsoïdisch (AHN-DTM 4,85 tot 4,95); `groundHeight` 48,0 is de terugval, `groundOffsetMetres` is 0. Alle gevels lopen door tot de vlakke onderkant op NAP +4,0 (z = −0,9); aan de oostkant staat het model dus 3,4 m in het terrein. Binnen de voetafdruk ligt het PDOK-terrein nergens onder +4,9.

Het model vervangt BAG-pand `0402100001617965`; dat ene pand is het hele gebouw (verblijfsobjecten Barend en Van Dorpweg 2, 13.346 m² kantoor, en Jos Brinklaan 3, 36 m²). De twee paviljoens staan in gaten van de BAG-contour en zitten dus niet in de PDOK-gebouwtegels; het PDOK-terrein heeft daar de hofvloer.

**Overlap met Studio 22.** De zuidelijke kop van de oostvleugel (u 24,54 tot 39,57, v −51,14 tot −36,52) ligt in de BAG-contour van dit pand én in die van Studio 22 (`0402100001617966`); op de begane grond is het in de BGT Studio 22. Dit model neemt de kop van de vleugel mee tot de onderkant van het model. De glazen dakstroken links en rechts van de kop liggen alleen in de contour van Studio 22 en horen bij dat model.

## Metingen

Gebouwstelsel = modelstelsel (u, v) met de oorsprong in het hart van de middenopbouw; hoogtes in NAP, Z = NAP − 4,9.

- **Voetafdruk** uit BAG en BGT. Waar het AHN er duidelijk van afwijkt, volgt het model het AHN:
  - de westgevel ligt op de AHN-dakrand u = −57,5; de BAG- en de BGT-lijn liggen op −54,73, 2,8 m verder naar binnen;
  - de westrand van de oostvleugel is de rand van de glazen dakstrook op u = 22,4 (BAG-hofrand 25,55);
  - de middenopbouw is 15,0 × 15,1 m (BAG: 17,3 m tussen de twee hoven).
- **Hoogtes** uit het AHN-DSM van 0,5 m (PDOK WCS, opname van vóór de zonnepanelen), als mediaan per dakvlak in het gebouwstelsel. De 3D BAG (LoD2.2 op AHN5, opname 2023, met zonnepanelen) geeft 0,1 tot 0,2 m meer.
  - Westvleugel +30,03, hoekstukken +15,65, rand om het hof +19,24, hofvloer +4,94.
  - Dwarsvleugels +19,35, lichtstraten +18,2, middenopbouw +23,34.
  - Paviljoens en de muur tussen de hoven +11,6 op een hofvloer van +8,34.
  - Oostvleugel +27,44, glazen dakstroken +27,17, noordoosthoek +27,52, uitbouw aan de noordkop +26,29.
- **Paviljoens**: per halve meter langs de band de rand van het dak en de voet van de pui uit het AHN.
  - Beide banden lopen van zuidwest naar noordoost op 19,3° (19,6 en 18,9° gemeten).
  - West: de noordwestwand ligt op een cirkel met straal 20,12 m om (−9,77 −15,45), door 23 randpunten (rms 0,17 m); de zuidoostrand is recht, v = 0,3558 u + 4,133.
  - Oost: de noordwestwand is recht, v = 0,3427 u − 2,845; de zuidoostrand ligt op een cirkel met straal 19,75 m om (9,95 16,2), door 28 randpunten (rms 0,18 m). De twee bogen zijn vrijwel elkaars puntspiegeling om het hart van het complex.
  - Schuine pui: aan de zuidoostkant zakt het AHN-vlak in 1,15 m van +11,6 naar de hofvloer (70°); de noordwestwand is verticaal.
- **Luchtfoto's 2016 tot en met 2025** (PDOK): de scheefstand en de schaduw verschillen per jaargang. Daaruit volgen de vorm van de paviljoendaken (felsnaden, één doorgaand vlak), de twee glazen dakstroken van de oostvleugel, de lichtstraten boven de entreetraveeën, het raamraster van de dwarsvleugels en wat er in 2025 nog op het dak staat (tot 2022 stonden er veel meer schotels; die staan nog in het AHN).

## Opbouw

### Westvleugel

- **Hoog deel** van zeven lagen (+30,03), 24,7 m diep en 47,7 m lang, met een smaller oostdeel (44,3 m). In de twee inspringingen staat een **laag hoekstuk** (+15,65).
- **Verdiept hof** (15,2 × 12,7 m, vloer +4,94, open tot de onderkant van het model) met eromheen een **rand** op +19,24: het hoge deel ligt aan de hofkant 2,1 m terug, aan de noordkant 3,8 m en aan de zuidkant 2,5 m. De rand loopt als twee armen door tot de dwarsvleugels.
- **Gevelonderhoudsinstallatie** op het dak: twee lage plateaus (+30,5) en een kast (+31,6).

### Dwarsvleugels, middenopbouw en hoven

- **Twee dwarsvleugels** van drie lagen boven het hoge maaiveld (+19,35), elk 15,3 m diep, met een inspringing van 0,75 m tegen de westvleugel (BAG).
- **Lichtstraat** boven de entreetravee in de noord- en in de zuidgevel (6,1 × 2,35 m, +18,2); de travee eronder is een nis van 0,4 m.
- **Middenopbouw** van vier lagen (+23,34) tussen de twee hoven, met aan de oostkant een strook van 1,2 m op het dakniveau van de vleugels.
- **Muur** tussen het verdiepte westelijke hof en het middenhof (+11,6, 2,2 m breed).
- **Twee paviljoens** van één laag (+11,6), elk een band van 4,4 tot 5 m breed en circa 15 m lang, schuin door het hof. Het westelijke heeft een cirkelwand aan de noordwestkant en een rechte schuine pui; het oostelijke een rechte wand en een gebogen schuine pui (kegelvlak). De cirkels hebben 256 segmenten (0,49 m per segment).
- **Dak**: drie schotelantennes van 3,7 m (twee op de noordvleugel, één hoger opgesteld op de zuidvleugel) en drie kastjes op de zuidvleugel.

### Oostvleugel

- **Schijf** van vijf lagen (+27,44), 15 m breed en 73 m lang, met een **glazen dakstrook** langs de hele westrand (2,1 m) en een tweede langs de oostrand vanaf v = 2,4 naar het zuiden (3,7 m), beide 0,27 m lager dan het dak.
- **Brug** over de Barend en Van Dorpweg: tussen v = −36,52 en −22,05 (14,5 m) is de vleugel met beide glasstroken van onderen open; de kop ten zuiden ervan staat op Studio 22.
- **Arcade** aan de boulevard ten noorden van v = −6,55: de gevel op de begane grond ligt 3,7 m terug, met drie kolommen op de rooilijn en de uitgebouwde entree (BGT).
- **Uitbouw** boven aan de noordkop (4,25 × 2,75 m, +26,29), uitkragend boven de vijver.
- **Dakinstallaties**: zes kasten van 0,95 tot 1,5 m hoog.

## Geschat en weggelaten

Geschat:

- **Onderkant van de brug** (+15,65, twee bouwlagen boven de weg). Dat de vleugel de weg overbrugt, volgt uit de BGT (een rijbaan onder het BAG-pand, tussen het BGT-pand van dit gebouw en dat van Studio 22) en uit het AHN-dak dat doorloopt. Van de hoogte van de doorgang is geen open bron gevonden; +15,65 is het niveau van de tweede verdiepingsvloer (lagen van 3,68 m boven +8,3) en van de lage hoekstukken van de westvleugel.
- **Arcade**: gevellijn, kolommen en entree uit de BGT; de onderkant van de overstek (+11,6, één bouwlaag) is geschat. De kolommen zijn 1,5 m (BGT 0,9 tot 1,1 m).
- **Uitbouw aan de noordkop**: plaats en bovenkant uit het AHN; hij ligt buiten de BAG- en de BGT-contour en is daarom een uitkragende doos, met de onderkant op +22,3.
- **Entreetravee** in de noord- en de zuidgevel: een blinde nis van 0,4 m tot onder de lichtstraat. Aan de zuidkant kijkt het AHN door het glas tot +11,1.
- **Paviljoendaken**: in het AHN 0,1 m gebold, hier vlak. Dat de puien van glas zijn, is niet vast te stellen; het dak is op de luchtfoto een licht felsdak.
- **Leidingstraat** langs de noordrand van het westelijke hof (AHN 5 tot 19 m door elkaar, nergens boven dakniveau): een dichte rand op +19,24.
- **Zuidwesthoek van de westvleugel**: in het AHN staat daar geen dicht dak (9 tot 29 m door elkaar), op de luchtfoto's is de dakhoek recht. Het model heeft een volle hoek.
- **Schotels**: doorsnede uit de luchtfoto, plaats en bovenrand uit het AHN; schijf en voet zijn één massieve vorm.

Weggelaten:

- **Zonnepanelen** op alle daken (in de opdracht uitgesloten).
- **Raamraster** van de dwarsvleugels: kleine vierkante vensters op een steek van circa 1,2 m, kleiner dan 0,9 m. Van de gevels van de west- en de oostvleugel is geen open foto gevonden; ze zijn glad.
- **Rail van de gevelonderhoudsinstallatie**: de ladderband langs alle dakranden van de westvleugel (in het AHN een rommelige strook van 1 m buiten het dichte dak). Een rail, lager dan 0,9 m.
- **Lager dan 0,9 m**: de verhoogde hoek op het dak van de oostvleugel (AHN +0,4 m), een unit van 0,6 m aan de zuidkant, de dakranden (0,1 tot 0,2 m), de leidingen op de armen van de westvleugel.
- **Schotels die er niet meer staan**: het AHN heeft er op de dwarsvleugels nog een tiental; op de luchtfoto van 2025 staan er drie.
- **Loopbrug** over de vijver naar de oostgevel (u 43 tot 48, v 10 tot 12,6; AHN +10,7): geen deel van het pand.
- **Glazen dakstroken en lage delen ten zuiden van v = −36,52**: in de contour van Studio 22.

## Printen

De GLB en de STL houden de werkelijke, open vorm: de brug, de arcade en de uitbouw aan de noordkop zijn van onderen open.

- **In de export van de webshop** vult de overhangopvulling zelf aan (45°): 1,7 % extra volume op 1:1000. Onder de brug groeien twee wiggen vanaf de landhoofden (58 % van de ruimte onder het dek); de doorgang blijft als driehoek open. Onder de overstek van de arcade raakt 71 % gevuld, onder de uitbouw 15 %.
- **De losse STL** heeft geen eigen vulling en vraagt steun onder de brug, de arcade en de uitbouw.

## Controle (7 december 2026)

- **Generator**: `NoError`, één deel, genus 5.
- **Test** (`tests/tmp-landmark-rtl-gebouw-hilversum.test.ts` in de webshop, één test): catalogus, as en vervangen pand; voetafdruk; de westvleugel met hoekstukken, rand en hof; de dwarsvleugels met lichtstraten en nissen; middenopbouw en muur; beide paviljoens (cirkel, rechte rand, schuine pui en kegelvlak); de oostvleugel met glasstroken, brug, arcade, kolommen, entree en uitbouw; dakinstallaties en schotels; plaatsing op een uitsnede van 140 × 110 m met drie hoeken op de BAG-hoekpunten; de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`supportedSolid`): 1,74 % extra volume; van de veertien gemeten doorsneden groeit er geen meer dan 6,6 % (onder het brugdek). De sweep van `scripts/overhang-lab` (v3) meldt op 1:1000 en op 1:2000 geen printbaar ongedragen oppervlak (1,36 en 0,19 mm² in stukjes waar geen printlijn in past).
- **AHN**: van bovenaf gerasterd op 0,5 m ligt 91,8 % van de cellen binnen 0,5 m en 93,8 % binnen 1 m van het DSM (westvleugel 94,1 en 95,1 %, dwarsvleugels en middenopbouw 90,7 en 93,2 %, hoven 94,4 en 95,2 %, oostvleugel 90,4 en 92,9 %). De afwijkingen:
  - de glazen dakstroken van de oostvleugel: het AHN kijkt erdoorheen (model tot 6 m hoger);
  - de schotels die er sinds 2022 niet meer staan (AHN 2 tot 3 m hoger);
  - de leidingstraat aan het westelijke hof en de zuidwesthoek van de westvleugel (zie Geschat);
  - de buitenste cel langs de gevels.
- **PDOK-terrein** (terreintegels van 7 december 2026): 47,99 tot 48,16 m op de maaiveldpunten; in het westelijke hof +5,0, in het oostelijke hof +8,4 (NAP-equivalent). In het middenhof loopt het PDOK-terrein af van +8,5 aan de oostkant naar circa +6 bij de muur, terwijl de hofvloer in het AHN vlak op +8,34 ligt. Het westelijke paviljoen en de muur staan daar dus tot 2 m hoger boven het terrein dan in het echt. Het model heeft geen eigen hofvloer.
- **Vier kanten** naast de PDOK-reconstructie (LoD2.2; die heeft de hoofdmassa's, de glasstroken en de hoekstukken al als vlakke blokken):
  - **Boven en in de hoven**: de twee paviljoens ontbreken in de reconstructie helemaal.
  - **Oost**: de arcade met kolommen en entree, en de brug over de weg; in de reconstructie loopt de vleugel overal dicht tot de grond.
  - **Zuid**: de doorgang onder de brug, de entreetravee met lichtstraat, de schotel en de kastjes.
  - **Noord**: de uitbouw aan de kop van de oostvleugel, de entreetravee met lichtstraat en twee schotels.
  - **West**: hier heeft het model niet meer dan de reconstructie, op de gevellijn na (2,8 m verder naar buiten): een gladde gevel van 25 m hoog, met de installaties op het dak.
- **Niet gecontroleerd**: de kaart en de preview-export (geen browser in deze sessie); de gevels, de hoogte van de doorgang en van de arcade tegen foto's vanaf de grond (niet gevonden op Wikimedia Commons).

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-pand `0402100001617965` met zijn verblijfsobjecten, BGT (pand, wegdeel, terreindelen), de luchtfoto's `Actueel_orthoHR` en de jaargangen 2016 tot en met 2025, en de 3D-terrein- en gebouwtegels; 7 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK WCS (`service.pdok.nl/rws/ahn/wcs/v1_0`).
- 3D BAG, pand [0402100001617965](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001617965) (TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle.
- OpenStreetMap (ODbL): node 2877924229 "RTL Nederland" (office=broadcaster, Barend en Van Dorpweg 2), alleen voor de naam van de gebruiker.
- Wikipedia (CC BY-SA), geraadpleegd op 7 december 2026: [RTL (Nederland)](https://nl.wikipedia.org/wiki/RTL_(Nederland)) ("sinds 1 juli 2025 een dochter van het Belgische DPG Media") en [Media Park](https://nl.wikipedia.org/wiki/Media_Park) (RTL Nederland vestigde zich in 2003 in het noordelijke deel van het Media Park, in het oude pand van John de Mol Produkties).
