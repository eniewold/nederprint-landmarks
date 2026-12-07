# Studiocentrum en Decorcentrum Media Park (Hilversum)

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `studiocentrum-media-park-hilversum.glb` | Catalogusbron in meters: node `building:studiocomplex` (de hal van het Decorcentrum met het sheddak, de technische gebouwen aan de noordkant, het middenblok, het Studiocentrum met de hoge studiostrook en de oostvleugel, en de koker van de loopbrug op het dak, als één gesloten solid) |
| `studiocentrum-media-park-hilversum-1-1000.stl` | Het complex op 1:1000 met de onderkant (NAP +3,8 m) op het printbed (162,5 × 405,6 × 20,2 mm) |
| `studiocentrum-media-park-hilversum.json` | Catalogusitem met RD-georeferentie, het vervangen BAG-pand, hoofdmaten en bronnen |

De GLB is in meters met de glTF-conventie Y omhoog. De oorsprong ligt op RD
(140288, 472249), midden in het middenblok. Het model staat in het stelsel van
het complex: +X (u) wijst 15,39 graden noord van oost, haaks op de lange
gevels, en +Y (v) langs die gevels naar het noordnoordwesten (`xAxis` in de
JSON). Die richting is het lengtegewogen gemiddelde van alle BAG-gevels van
meer dan 8 m; het noordelijke en het zuidelijke deel hebben dezelfde richting
en de contour loopt in dit stelsel binnen enkele centimeters recht.

Het terrein ligt op twee niveaus: de expeditiestraat langs de westgevel van de
hal en de binnenplaats aan de noordkant op NAP +4,3 m, het plein en de straten
aan de zuid- en oostkant op +7 tot +8,3 m. z = 0 van het model is het lage
niveau: het maaiveld wordt bemonsterd op zes punten op de expeditiestraat en
de binnenplaats, 2 tot 3 m van de gevel (`groundSamplePoints`, AHN NAP +4,29
tot +4,41 m, PDOK-terrein 47,50 tot 47,59 m ellipsoïdisch); `groundHeight`
47,5 is de terugval. Het model loopt overal door tot NAP +3,8 m; waar het
maaiveld hoger ligt dekt het PDOK-terrein de voet af. Vervangt de
PDOK-reconstructie van `NL.IMBAG.Pand.0402100001618010` (bouwjaar 1964,
37.665 m²), in de 3D BAG en de PDOK-tegels één vlak blok tot NAP +18,9 m
(`lod11_fallback`).

Opbouw (hoogtes in NAP):

- **Hal van het Decorcentrum** (129 × 132 m, vlak dak +15,75 m) met het
  **sheddak**: veertien tanden met de nok oost-west en het glas op het noorden,
  als één dwarsprofiel geëxtrudeerd over 114,75 m. Steek 6,00 m, nok +18,95 m,
  goot +16,07 m, het dakvlak onder 33 graden met een afgeronde nok, het
  glasvlak onder 75 graden. In acht blokken langs de nok gecontroleerd in het
  AHN-DSM: de nok ligt overal tussen +18,89 en +18,99 m, de goot tussen +15,97
  en +16,10 m en de steek is constant.
- **Vier dwarsmuren** door het oostelijke deel van het sheddak (hart op hart
  12,0 m, bovenkant +18,95 m), die 0,47 m voor de noordgevel uitsteken. Ze
  verdelen de tanden daar in de korte vakken die op de luchtfoto te zien zijn.
- **Installaties op het vlakke dakdeel**: zes condensors (+19,05 en +19,38 m)
  op twee stalen bordessen, een koelerblok (+17,38 m) en een luchtkanaal langs
  de noordrand; de luifel boven de ingang aan het plein (+11,2 m).
- **Technische gebouwen aan de noordkant**: de hoge strook langs de
  binnenplaats (+13,68 m), de lage L-vormige bebouwing (+8,43 m), het
  koeltorenblok (+15,32 m) en het blok ernaast (+10,91 m) met zes kasten.
- **Middenblok** (+22,21 m) met de lagere strook aan de westkant (+19,83 m),
  het oostdeel (+18,37 m) met drie inspringingen in de gevels, de achtkante
  piramidekap van de lichtkoepel (+21,5 m), het luchtkanaal op het hoge dak
  (+24,0 m, met drie aftakkingen en de bocht naar het zuiden), de
  luchtbehandelingskasten (+21,42 en +23,7 m) en de lage glazen pui aan de
  zuidkant (+11,15 m) onder de schuin weglopende dakrand. Tussen de hal en het
  middenblok ligt een open spleet van 2,3 m breed; de verbinding aan de
  oostkant ligt op +13,67 m.
- **Studiocentrum** (86 × 177 m, +14,72 m) met de hoge studiostrook (43 ×
  153 m, +21,42 m) en zeven dakopbouwen (+22,8 tot +23,6 m), de uitbouw aan de
  westgevel, de patio (+11,26 m), de overdekte doorgang in de zuidgevel (5,8 m
  breed, open tot +12,9 m), het ronde glazen trappenhuis voor de zuidgevel
  (straal 3,0 m) en twee raamstroken in de zuidgevel die 0,35 m terugliggen.
- **Oostvleugel**: vier lichtkappen als zadeldakjes met de nok oost-west
  (steek 12,0 m, nok +17,75 m, 47 graden), die aan de oostgevel uitlopen in een
  driehoekige erker van 3 m diep (BAG).
- **Loopbrug naar station Hilversum Media Park**: een ronde koker van 4,8 m
  breed met de kruin op +19,80 m, op de noordrand van het dak van het
  Studiocentrum, van gevel tot gevel (86 m).

De loopbrug is in de BGT één overbruggingsdeel
(`G0402.46d045a79f214a218aaea15c02bcd0c6`, relatieve hoogteligging 3) van
ruim 170 m. De BAG-contour volgt hem alleen waar hij over het Studiocentrum
loopt: de trappentoren aan de westkant, de 72 m over de weg en het spoor en de
twee perrontorens liggen buiten het pand en staan daarom niet in het model. In
de PDOK-tegels van deze uitsnede is geen brugobject gevonden. Met
`node scripts/generate-studiocentrum-media-park-hilversum.mjs --loopbrug
volledig --out <map>` bouwt het script ook die delen (koker met de onderkant
op +15,7 m, torens tot +20,7 m, het model wordt dan 231,7 m breed).

Vergelijking met het AHN-DSM (0,5 m): binnen de BAG-contour ligt 93,4 % van de
circa 150.000 cellen binnen 0,5 m, 96,6 % binnen 1 m en 98,1 % binnen 2 m
(mediaan 0,0 m). Per deel binnen 0,5 m: het Studiocentrum 96,5 %, het vlakke
dak van de hal 97,0 %, het sheddak 88,2 %, het middenblok 93,6 %, de
technische gebouwen 89,8 % en de loopbrug 77,4 %. De rest zit op de
glasvlakken van het sheddak (een strook van één cel per tand), op de
dwarsmuren (in het model 1,2 m breed, in het echt ruim 0,5 m), op de dakranden
en onder de boomkronen langs de westgevel.

Printbaar op 1:1000 en 1:2000: zonder de doorgang heeft het model geen
ondervlak dat vlakker hangt dan 45 graden; het script controleert dat. De
doorgang van 5,8 m is het enige wat de export aanvult. Met Ondersteuning v3.0
groeit het volume op 1:1000 van 487,7 naar 497,3 cm³: dat is de voet van
0,25 mm die de export onder het model legt (9,5 cm³) plus 0,1 cm³ opvulling,
zonder printbare delen die ongedragen blijven; op 1:2000 van 61,0 naar
63,3 cm³. De dunste delen zijn de dwarsmuren (1,2 m) en het smalle luchtkanaal
op het middenblok (1,2 m).

Geschat: de onderkant van de koker (afgevlakt op +15,7 m, in het DSM niet te
zien) en de sokkel eronder; de breedte van de dwarsmuren (verdikt tot 1,2 m);
de helling van de glasvlakken van het sheddak (op de grens van de resolutie);
de peilen van de raamstroken en de onderkant van de doorgang (van een foto);
het trappenhuis voor de zuidgevel, dat als dichte cilinder tot de grond loopt
(in het echt staat de glazen trommel op kolommen boven de ingang); de
piramidekap (achtkant, top uit het DSM). De zuidgevel en de uitbouw aan de
westgevel volgen de dakrand uit het AHN, 1,05 en 2,4 m buiten de BAG-lijn.

Weggelaten: de loopbrug buiten het pand (zie hierboven); de zonnepanelen; het
stalen vakwerk op het dak van de studiostrook, de ventilatoren op het
koeltorenblok en de schachten langs de oostgevel van de studiostrook (dunner
of lager dan 0,9 m); losse dakunits en kanalen kleiner dan ongeveer 1,5 m; de
opstaande dakrand van de studiostrook (0,3 m); de trappen en hellingbanen op
het maaiveld; het gevelreliëf van de overige gevels (geen bruikbare foto's).

Bronnen: [Wikipedia](https://nl.wikipedia.org/wiki/Media_Park), PDOK BAG (de
contour van het pand), PDOK BGT (het overbruggingsdeel van de loopbrug), PDOK
AHN (DSM en DTM 0,5 m via WCS, op 0,25 m uitgelezen in het gebouwstelsel:
dakranden, dakhoogtes, sheddak, lichtkappen, loopbrug en maaiveld), de PDOK
luchtfoto en foto's op Wikimedia Commons
([overzicht vanuit het zuiden](https://commons.wikimedia.org/wiki/File:Overzicht_Media_Park_te_Hilversum.jpg),
[luchtfoto 2022](https://commons.wikimedia.org/wiki/File:Media_Park,_Hilversum_2022-10-18.jpg),
[loopbrug](https://commons.wikimedia.org/wiki/Category:Footbridge,_Station_Hilversum_Media_Park)).
