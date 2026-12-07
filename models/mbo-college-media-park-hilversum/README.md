# MBO College Hilversum, Gateway B, C en D (Hilversum)

Kantoor- en onderwijsgebouw op het Media Park (Koos Postemalaan 2, 4 en 6): Gateway C, D en B, drie van de vier delen van het Gateway-complex van Klunder Architecten (bouwjaar 2000 in de BAG). MBO College Hilversum (ROC van Amsterdam) zit in Gateway D (nummer 4, Media Studies) en Gateway C (nummer 2). Het zijn twee kantoortorens van vijf lagen met daartussen een hal waarvan het dak aan drie ruimtelijke vakwerken hangt. Gateway A (nummer 8), de toren ten oosten ervan, is een eigen BAG-pand en hoort niet bij dit model. Het model bestaat uit benoemde bouwdelen in een eigen gebouwstelsel (prisma's, hellende flanken als vlakken, staven als omhulsels), zonder gestapelde hoogtelagen. Reproductie: `node scripts/generate-mbo-college-media-park-hilversum.mjs`; alle invoer staat als constanten in de generator.

## Bestanden en plaatsing

- `mbo-college-media-park-hilversum.glb`: meters, Y omhoog, één gesloten node `building:Gateway B, C en D met de hal, de vakwerken en de dakopbouwen` (één deel, genus 94 door de open vakwerken en de balkons, 8.202 driehoeken, 65.081 m³).
- `mbo-college-media-park-hilversum.json`: catalogusitem.
  - RD-oorsprong `[140150, 472597]`: midden in de hal.
  - `xAxis` 15,40°: de lengtegewogen richting van alle BAG-randen van meer dan 8 m (15,403°); de AHN-dakranden van beide torens, de opbouwen en de dakstroken lopen in dit stelsel recht. +X wijst naar Gateway A (oost), +Y naar de Koos Postemalaan (noord).
- `mbo-college-media-park-hilversum-1-1000.stl`: millimeters, Z omhoog, 86,8 × 48,6 × 32,9 mm, vlakke voet. De werkelijke, open vorm: zie [Printen](#printen).

z = 0 ligt op het maaiveld, NAP +8,15 m. De `groundSamplePoints` liggen langs de west- en zuidkant, buiten de verdiepte tuinen: `[−50 −12] [−50 −16] [12 −27,5] [20 −27,5] [41 −21,5]`. Het PDOK-terrein ligt daar op 51,29 tot 51,44 m ellipsoïdisch (AHN-DTM 8,14 tot 8,30); `groundHeight` 51,3 is de terugval, `groundOffsetMetres` is 0.

De onderkant van het model ligt op NAP +2,4 (z = −5,75), dus 5,75 m onder het maaiveld. Dat is nodig voor twee verdiepte tuinen waar de gevel in het echt doorloopt tot het souterrain:

- ten zuiden van toren B: AHN-DTM +3,9 tot +5,0, in het PDOK-terrein 4,0 tot 5,3 m (NAP-gelijkwaardig) en daar ook buiten de pandcontour zichtbaar;
- ten westen van toren C: AHN-DTM tot +2,8 langs de gevel. In het PDOK-terrein ligt daar buiten de contour een weg op +8,8; de kuil zit er alleen binnen de pandcontour in.

Elders dekt het PDOK-terrein de voet af. Aan de noordwestkant ligt het PDOK-terrein tot 1,3 m boven het modelmaaiveld (het AHN geeft daar +8,3, het PDOK-terrein 52,2 tot 52,5 m ellipsoïdisch); de onderste vensterrij van toren C begint daar net boven het terrein.

Het model vervangt BAG-pand `0402100001618019`. Dat pand bevat ook een strook van het binnenhof tussen toren B en Gateway A (u 37,9 tot 45): een terras op maaiveld boven de garage, dat niet gemodelleerd is. Gateway A (`0402100001618023`), De Matrix (`0402100001617956`) en het RTL-gebouw (`0402100001617965`) horen er niet bij.

## Metingen

Gebouwstelsel = modelstelsel (u, v) met de oorsprong midden in de hal; hoogtes in NAP, Z = NAP − 8,15.

- **Voetafdruk** uit de BAG (de BGT-contour is dezelfde). De gevels tussen de torens en de hal staan niet in de BAG en komen uit het AHN: u = −23,4 en u = 22,2.
- **Hoogtes** uit het AHN-DSM van 0,5 m (PDOK WCS), per 0,5 m in het gebouwstelsel uitgelezen; randen van opbouwen uit de mediaan per kwart meter. De 3D BAG (LoD2.2 op AHN5, opname 2023) geeft dezelfde dakniveaus.
  - Torens: dak +27,83 (19,7 m boven het maaiveld).
  - Toren C: verhoogd dak +29,77, opbouw +32,32 met kasten op +33,45 en +33,6, laag blok +28,55, aanbouwtje +11,3.
  - Toren B: opbouw +32,3, koelerrij +35,28, kast +33,7, laag blok +28,6, portaal +11,34.
  - Hal: lage daken +13,8 (west en oost) en +13,92 (midden), hoge stroken +16,12, entreeblok +12,93.
- **Hellende flanken van de dakstroken** als vlakken: het AHN-profiel dwars op de stroken (mediaan per halve meter over 34 m) daalt vanaf de dakrand 1,5 m per meter over 1,0 m (56°), tot +14,62. Op de luchtfoto zijn die flanken als geribde banden van circa 0,9 m te zien.
- **Vakwerken**: bovenrand uit het AHN-maximum (+16,7 tot +16,9), knoopafstand 4,9 m en voetbreedte 2,3 tot 2,6 m van de luchtfoto van 2022 op 40 pixels per meter.
- **Luchtfoto's 2016 en 2018 tot en met 2026** (PDOK): de vorm van torens, opbouwen, stroken en vakwerken is in al die jaren gelijk. Wat veranderde:
  - de dakbedekking van de hal is in 2026 donker (daarvoor blauw en lichtgrijs);
  - het entreeblok heeft in 2026 een ander dakbeeld (panelen of nieuwe bedekking), de contour is dezelfde;
  - op het oostelijke lage dak staat sinds 2024 een dakunit die niet in het AHN zit.

## Opbouw

### Toren C (Gateway C, nummer 2)

- **Romp** van 22,7 × 40,45 m, vijf lagen van 3,9 m.
- **Verhoogd dak** (+29,77) boven de zuidelijke helft, 2,3 m terug van de westgevel en 2,0 m van de zuidgevel, met een lichtstrook eronder als nis aan drie kanten.
- **Installatie-opbouw** (+32,32) van 7,9 × 26,4 m met twee kasten erop; een laag blok met de afvoerkappen aan de noordrand.
- **Inham** midden in de zuidgevel, 6,8 m breed en 2,2 m diep, open tot de dakrand, met drie balkons van wand tot wand.
- **Westgevel**: acht vensters per laag, een doorlopende vensterband op de derde laag (die om de hoek doorloopt tot de inham) en een glazen hoek aan de noordkant, van de grond tot onder de dakrand.
- **Aanbouwtje** van één laag aan de westgevel (+11,3).

### Toren B (Gateway B, nummer 6)

- **Romp** van 15,7 × 40,45 m, vijf lagen.
- **Opbouw** (+32,3) van 6,3 × 29,9 m met daarop de **koelerrij** (+35,28) in drie groepen en een kast (+33,7); een laag blok op de noordoosthoek.
- **Portaal** aan de noordgevel (+11,34).

### Hal (Gateway D, nummer 4)

- **Lage daken** op +13,8 en +13,92 tussen de torens, de gevels in het vlak van de torengevels.
- **Twee hoge dakstroken** (+16,12) van 8 m breed met flanken van 56°, die aan beide gevels op een iets lagere kop eindigen (+15,85).
- **Drie ruimtelijke vakwerken** op de lage daken, van gevel tot gevel (39 m): een bovenrand op +16,8 met acht knopen om de 4,9 m, en vanaf elke knoop vier schoren naar het dak, 2,3 m aan weerszijden. Tussen de schoren is het vakwerk open.
- **Entreeblok** aan de zuidkant (+12,93) met een luifel ervoor.
- **Dakunit** op het oostelijke lage dak.

## Geschat en weggelaten

Geschat:

- **Vloerniveaus en vensters**. Vijf lagen van 3,9 m volgen uit de dakhoogte en de vijf vensterrijen op de foto's. De vensters zijn blinde nissen van 0,35 m, 2,4 m breed en 1,8 m hoog, in traveeën van circa 4,05 m.
- **Gevels**. Alleen van de west- en zuidgevel van toren C zijn foto's gevonden (2009, tgooi.info): daarvan komen het aantal vensters, de band op de derde laag, de glazen hoek en de inham met balkons. De noord- en oostgevel van toren C, alle gevels van toren B en de vensterband in de halgevels hebben hetzelfde systeem gekregen. De terugkeer van de glazen hoek op de noordgevel (4,2 m) is aangenomen.
- **Vakwerkstaven**: bovenrand 1,0 m en schoren 0,9 m dik, in het echt buizen van circa 0,3 m. De schoren staan daardoor in bovenaanzicht breder dan in het echt.
- **Balkons** in de inham: platen van 0,9 m dik. **Lichtstrook** onder het verhoogde dak: 0,9 m hoog.
- **Luifel** voor de entree: plaat van 0,9 m dik, bovenkant uit het AHN (10,5 tot 11,2).
- **Dakunit** op het oostelijke lage dak: 1,7 × 4,0 m uit de luchtfoto, hoogte 1,5 m geschat uit de schaduw.
- **Koelerrij**: de tweede spleet is in het AHN 0,2 tot 0,5 m en hier 0,9 m.

Weggelaten:

- **Zonnepanelen** (in de opdracht uitgesloten).
- **Gevelkranen** op beide torendaken: verrijdbaar op rails langs de dakrand, smaller dan 0,9 m.
- **Lager of kleiner dan 0,9 m**: de rails en dakranden, een derde kast op de opbouw van toren C (0,7 m hoog), de pijpjes op de dakstroken, de richel van 0,5 m aan de voet van de strookflanken.
- **Het binnenhof** tussen toren B en Gateway A: terras op maaiveld met een verhoogd vlak van 0,7 m, en twee stalen portalen van dunne buizen langs de noord- en zuidrand (+12,8). De portalen lopen door in het pand van Gateway A en zouden op de pandgrens halverwege ophouden.
- **De verdiepte tuinen** zelf: terrein, geen deel van het gebouw.
- **De witte wand en de buitentrap** in de inham van toren C (smaller dan 0,9 m).

## Printen

De GLB en de STL houden de werkelijke, open vorm: de vakwerken zijn open, de balkons en de luifel kragen uit.

- **In de export van de webshop** vult de overhangopvulling zelf aan (45°): op 1:1000 0,59 % extra volume met methode v2 en 0,66 % met v3. De ruimte onder de luifel raakt voor 86 % gevuld, de inham onder het onderste balkon voor 16 %, tussen de balkons voor 35 tot 43 %. In de strook van het westelijke vakwerk groeit het aandeel materiaal van 36 naar 53 tot 56 %: onder de schoren, die circa 37° hellen, komt een wand. De vensternissen blijven open (5 %).
- **De losse STL** heeft geen eigen vulling en vraagt steun onder de vakwerken, de balkons en de luifel.

## Controle (7 december 2026)

- **Generator**: `NoError`, één deel, genus 94.
- **Test** (`tests/tmp-landmark-mbo-college-media-park-hilversum.test.ts` in de webshop, één test): catalogus, as en vervangen pand; voetafdruk; beide torens met opbouwen, koelers en kasten; inham en balkons; vensternissen, band en glazen hoek; dakstroken met flanken en koppen; de drie vakwerken met bovenrand, voeten en open velden; entreeblok, luifel en dakunit; plaatsing op een uitsnede van 130 × 90 m met drie hoeken op de BAG-hoekpunten; de printcontrole hieronder.
- **Printcheck** op 1:1000 bij 45° (`supportedSolid`): 0,59 % (v2) en 0,66 % (v3) extra volume; de doorsneden groeien alleen ter hoogte van de vakwerken (6 tot 9 %). De sweep van `scripts/overhang-lab` (v3) meldt op 1:1000 geen ongedragen oppervlak en op 1:2000 één plekje van 0,19 mm².
- **AHN**: van bovenaf gerasterd op 0,5 m ligt 81,2 % van de cellen binnen 0,5 m en 85,9 % binnen 1 m van het DSM. Buiten de drie vakwerkstroken (elk 5,6 m breed) is dat 92,7 en 95,0 %: toren C 91,6 en 94,4 %, de hal 96,0 en 97,1 %, toren B 87,6 en 91,6 %. In de vakwerkstroken ziet het AHN door de dunne buizen heen het dak, terwijl de verdikte staven van het model het grootste deel van de strook bedekken. De rest zit in de buitenste cel langs de gevels en de randen van de opbouwen, rond de koelers (een spleet en lager staalwerk in het AHN), in de inham (balkons en glazen leuningen) en bij de dakunit die niet in het AHN staat.
- **PDOK-terrein**: binnen de voetafdruk ligt het terrein overal boven de onderkant van het model (laagste punt 0,4 m erboven, in de westelijke kuil) en hooguit 1,3 m boven het modelmaaiveld (noordwestkant).
- **Vier kanten** naast de reconstructie van de 3D BAG (LoD2.2; die heeft de torens, de opbouwen, de twee dakstroken en het entreeblok al als vlakke blokken):
  - **Noord**: de vakwerken, de flanken van de stroken, de glazen hoek en de vensters; de reconstructie heeft daar gladde wanden met verticale naden.
  - **Oost**: de koelerrij in drie groepen op de opbouw (in de reconstructie één balk) en de vensters van toren B.
  - **Zuid**: de inham met balkons (in de reconstructie een dichte uitsparing), de luifel voor de entree, de koppen van de stroken en de vakwerkeinden boven de halgevel.
  - **West**: de vensterband, de glazen hoek, de lichtstrook onder het verhoogde dak en het aanbouwtje.
- **Niet gecontroleerd**: de kaart en de preview-export (geen browser in deze sessie); de gevels van toren B en de noord- en oostgevel van toren C tegen foto's (niet gevonden).

Controlebeelden staan niet in de repo.

## Bronnen

- PDOK: BAG-pand `0402100001618019` met zijn verblijfsobjecten (Koos Postemalaan 2, 4 en 6, Jos Brinklaan 1), BGT-pand, de luchtfoto's 2016 en 2018 tot en met 2026 en de 3D-terreintegels; 7 december 2026.
- AHN DSM en DTM 0,5 m via de PDOK WCS (`service.pdok.nl/rws/ahn/wcs/v1_0`).
- 3D BAG, pand [0402100001618019](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001618019) (TU Delft/3D geoinformatie, CC BY 4.0): dakniveaus ter controle en de inham in de zuidgevel.
- ROC van Amsterdam: [MBO College Hilversum, Koos Postemalaan 4](https://www.rocva.nl/jongeren/mbo-colleges/mbo-college-hilversum/koos-postemalaan-4) (Gateway D, Media Studies) en [Koos Postemalaan 2](https://www.rocva.nl/jongeren/mbo-colleges/mbo-college-hilversum/koos-postemalaan-2).
- [Media Park](https://www.mediapark.nl/?p=7441): Koos Postemalaan 6 is Gateway B. OpenStreetMap (ODbL), way 52653595: het buurpand op nummer 8 is Gateway A.
- [tgooi.info, Gateway](https://tgooi.info/omroep/gateway.php): Klunder Architecten, 2001; twee foto's uit 2009 van de west- en zuidgevel van toren C, alleen als referentie.
