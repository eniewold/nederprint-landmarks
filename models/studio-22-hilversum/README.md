# Studio 22 (Hilversum)

Studio 22 op het Media Park in Hilversum (1990), de grootste televisiestudio
van het park: een vrijwel vierkante studiohal met lagere bebouwing eromheen.
Aan de noordkant ligt de techniekstrook aan het expeditiehof, aan de zuidkant
een verdiepte hof met de aansluiting op het Studiocentrum, aan de oostkant
een lage bouw met luchtkanalen op het dak, het kantoorblok aan de Willem
Ruisweg en een strook naar het noorden, die onder de kop van de hoge schijf
van het RTL-gebouw doorloopt.

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `studio-22-hilversum.glb` | Catalogusbron in meters: nodes `building:studio-22`, `building:trappentoren` en `building:gevelstrook-oost` (elk een gesloten solid) |
| `studio-22-hilversum-1-1000.stl` | Het gebouw op 1:1000 met de onderkant (0,5 m onder het expeditiehof) op het printbed (114,0 × 78,0 × 24,0 mm), in drie losse stukken |
| `studio-22-hilversum.json` | Catalogusitem met RD-georeferentie, het vervangen BAG-pand, hoofdmaten en bronnen |

De GLB is in meters met de oorsprong op RD (140220, 472472), in de
studiohal, op het expeditiehof aan de noord- en westkant (NAP +4,8 m), en de
glTF-conventie Y omhoog. +X wijst 15,417 graden noord van oost naar de Willem
Ruisweg, +Y naar het RTL-gebouw. De richting is het lengtegewogen gemiddelde
van alle gevels van meer dan 8 m in de BAG-contour (37 zijden, de lange
tussen 15,34 en 15,59 graden); de dakranden in het AHN-DSM lopen in dat
stelsel recht. Het maaiveld wordt op drie punten op het expeditiehof direct
ten noorden van de techniekstrook bemonsterd (`groundSamplePoints`, AHN-DTM
NAP +4,8 m). Aan de oost- en zuidkant ligt het maaiveld op +8,2 tot +8,3 m;
het model loopt overal door tot NAP +4,3 m en het PDOK-terrein dekt de voet
af waar het maaiveld hoger ligt. `groundHeight` (47,9 m ellipsoïdisch) is een
afgeleide terugval en is niet op het PDOK-terrein gemeten. Vervangt de
PDOK-reconstructie van `NL.IMBAG.Pand.0402100001617966`.

De BAG-contour van dit pand en die van het RTL-gebouw
(`0402100001617965`) overlappen 218 m²: de kop van de hoge RTL-schijf (x 42,43
tot 57,46, y 26,79 tot 41,36, dak +27,5 m) ligt in beide. Die kop hoort bij
het model van het RTL-gebouw (`rtl-gebouw-hilversum`, dat hem tot op het
maaiveld bouwt) en staat hier niet in; de delen ten westen en ten oosten ervan
staan daardoor los en zijn eigen nodes. Met
`node scripts/generate-studio-22-hilversum.mjs --rtl-kop mee` bouwt de
generator de kop wel mee, als één node.

Onderdelen (hoogtes in NAP; dakhoogtes zijn de mediaan per dakvlak in het
AHN-DSM, de plattegrond volgt de BAG-contour waar het DSM die bevestigt):

- De studiohal: 57,25 × 52,8 m, met een flauw zadeldak van twee vlakken. De
  nok loopt oost-west op y = 2,0 (+23,18 m), de vlakken lopen met 0,0208 m
  per meter af naar +22,64 m aan de noord- en de zuidrand (bovenkant van de
  zonnepanelen). Aan de noordrand een borstwering (+23,46 m), langs de oost-
  en de westrand een opstand van 0,25 m. De noord- en de zuidrand liggen in
  het DSM 0,5 m noordelijker dan de BAG-contour.
- De techniekstrook aan het expeditiehof (49,15 × 12,2 m, +15,45 m) met vier
  luchtbehandelingskasten op het dak: twee lange (+16,8 tot +16,95 m) met een
  hogere kop aan de noordkant (+17,75 m), waarvan de oostelijke verspringt,
  twee korte ertussen (+17,0 m) en een kastje (+17,5 m).
- De zuidstrook in de verdiepte hof (NAP +4,8 m) tussen de hal en het
  Studiocentrum: de aanbouw tegen de hal (+13,62 m), het blok tegen de hoge
  strook van het Studiocentrum (+13,8 m), het entreeblok (+8,37 m), twee
  kleine blokken (+8,33 en +11,05 m) en de golfplaatluifels van de overdekte
  gang (+6,5 m, naar het westen oplopend tot +7,2 m bij de ronde hoek van het
  Reportagecentrum). De twee patio's uit de BAG-contour en de open delen van
  de hof zijn leeg gelaten.
- De lage oostbouw (+12,6 m) en het zuidoostblok (+13,25 m) met de
  luchtkanalen op het dak: een stijgstuk langs de halgevel (+14,6 m), twee
  lange kanalen naar het oosten (+14,3 en +14,45 m) met elk twee schuine
  aftakkingen naar de dakrand, en een kast met een kop (+14,4 en +15,05 m)
  op het noordelijke deel. Langs de halgevel een smalle strook (+11,1 m) en
  ten zuiden van de hal een muur in het verlengde van de gevel (+13,7 m).
- De luifel boven de doorgang naar de hal, tussen de zuidstrook en de
  oostbouw (BGT: gebouwinstallatie luifel): een plaat van +11,9 tot +12,8 m,
  eronder open.
- Het kantoorblok aan de Willem Ruisweg (+18,92 m) met de lagere oostkop
  (+15,45 m), de strook naar het noorden (+19,0 m) met het verhoogde
  middendeel (+21,95 m) en drie kastjes (+22,85 m), en de luifel boven de
  entree aan de oostkant (BGT: luifel; plaat van +10,55 tot +11,45 m, eronder
  open).
- Node `building:trappentoren`: de trappentoren op de noordoosthoek (+27,1 m)
  met de opbouw (+28,3 m), het blok ernaast (+19,0 m), de verbinding naar de
  schijf (+26,3 m) en de glazen gevelstrook langs de westkant van de
  RTL-schijf (+27,17 m).
- Node `building:gevelstrook-oost`: de glazen gevelstrook langs de oostkant
  van de schijf (+27,17 m) en het lage deel ernaast (+15,5 m). De twee
  gevelstroken sluiten in buitenrand, hoogte en noordeinde (y = 41,4) aan op
  de stroken in het model van het RTL-gebouw.

Geschat (niet in het AHN te zien):

- De gevels zijn vlak gehouden. Van dit gebouw is op Wikimedia Commons geen
  foto gevonden; de gevelindeling (deuren, laadpoorten, vensters) is niet
  vastgesteld en daarom niet gemodelleerd.
- De dikte van de twee luifels (0,9 m). Dat de doorgang en de entree eronder
  open zijn, volgt uit de BGT (luifel); de hoogte van de luifel boven de
  entree komt uit de 3D BAG (het DSM kijkt door het glas).
- De verbinding tussen de trappentoren en de schijf (+26,3 m) is als dicht
  volume op het blok van +19,0 m gezet; of ze eronder open is, is niet
  vastgesteld.
- De gevelstroken langs de RTL-schijf zijn in het DSM deels doorzichtig (20
  tot 27 m); ze zijn als dichte stroken op hun bovenkant gemodelleerd.
- De breedte van de luchtkanalen (1,2 m; in het DSM 0,5 tot 1 m) en de
  hoogte van de opstand langs de oost- en de westrand van de hal.

Weggelaten:

- De zonnepanelen op de daken (het dakvlak van de hal ligt op hun bovenkant).
- De gevelindeling (zie hierboven).
- De kop van de RTL-schijf in de overlap van de twee panden (hoort bij het
  RTL-model).
- De koelinstallatie op het maaiveld ten oosten van de hal (x 26 tot 30,5,
  y 17,5 tot 23,5, +10,9 m) en de fietsenstalling ten zuiden van het
  kantoorblok: ze staan buiten de pandcontour.
- De dunne leiding op de oostbouw (0,5 m breed), de masten op de gevelstrook
  aan de oostkant, hekken, ladders en dakluiken: kleiner dan 0,9 m.
- Het dek van +8,4 m tussen de luifel van de gang en het Studiocentrum
  (y -35 tot -33): het ligt in geen van beide pandcontouren.

Vergelijking met het AHN-DSM (bovenaanzicht van de STL per cel van 0,5 m in
het gebouwstelsel, cellen op minstens 1 m van een rand): van de 21.426 cellen
ligt 94,7 % binnen 0,5 m en 96,4 % binnen 1 m; de hal 98,9 %, de
techniekstrook 96,7 %, de oostbouw met het zuidoostblok 93,9 %, het
kantoorblok met de strook 92,7 %, de zuidstrook 90,6 % en de noordoosthoek
81,4 % binnen 1 m. De afwijkingen zitten in de luifel boven de entree (glas),
de gevelstroken langs de schijf (deels doorzichtig), de randen van de
kanalen (smaller dan in het model), de bomen in de hof en de dakranden. De
3D BAG (LoD2.2, RMSE 0,27 m) heeft de dakvlakken ook, maar twee van de vier
kasten, geen kanalen, de luifels als dichte blokken en de doorgang niet.

Printen: het model heeft twee ondervlakken, onder de twee luifels. Met de
ondersteuning van de export (v3, 45 graden) op 1:1000 komt er 0,34 % volume
bij in `building:studio-22` (de doorgang raakt voor 79 % gevuld, de ruimte
onder de luifel van de entree voor 59 %, gerekend vanaf NAP +8,3 m); de
twee andere nodes hebben geen ondervlak. Niets blijft ongedragen.

Bronnen: PDOK BAG (contour, bouwjaar en richting van de gevels), PDOK AHN
(dsm en dtm 0,5 m via WCS: dakranden, dakhoogtes, het zadeldak, kasten,
kanalen en maaiveld), de 3D BAG ter controle en voor de luifel boven de
entree, PDOK BGT (de twee luifels) en de PDOK luchtfoto (Actueel_orthoHR en
de jaargangen 2018 tot en met 2025: kasten, kanalen, luifels; het gebouw is
in die jaren niet veranderd, de zonnepanelen liggen er sinds 2022).
