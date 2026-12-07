# Wereldomroepgebouw (Hilversum)

Omroepgebouw van Van den Broek en Bakema op het Media Park (Witte Kruislaan
55), in gebruik genomen op 11 oktober 1961 en in 1989 aan de noordkant
verlengd; rijksmonument 532255 ("Omroepgebouw met vijver en groenaanleg").
Van boven heeft het de vorm van een vliegtuig: een lange romp met een
dwarsvleugel en zeshoekige studio's onder en naast de romp.

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `wereldomroepgebouw-hilversum.glb` | Catalogusbron in meters: node `building:omroepgebouw` (alle bouwdelen als één gesloten solid) |
| `wereldomroepgebouw-hilversum-1-1000.stl` | Het gebouw op 1:1000 met de onderkant (NAP +5,4 m) op het printbed (91,9 × 122,4 × 23,6 mm), in één stuk |
| `wereldomroepgebouw-hilversum.json` | Catalogusitem met RD-georeferentie, het vervangen BAG-pand, hoofdmaten en bronnen |

De GLB is in meters met de oorsprong op RD (139973,95, 472882,72), het
kruispunt van de as van de romp en de as van de vleugels, op het maaiveld aan
de zuid- en oostkant (NAP +9,4 m), en de glTF-conventie Y omhoog. +X wijst
14,42 graden noord van oost langs de vleugels, +Y langs de romp naar het
noordnoordwesten. De richting komt uit de lange gevels in de BAG-contour en is
in het AHN-DSM aan de dakranden van de vleugels en de romp gecontroleerd
(afwijking kleiner dan 0,1 graad). Het maaiveld wordt op vier punten direct
naast de romp bemonsterd (`groundSamplePoints`, AHN-DTM NAP +9,4 m), niet in
het verdiepte terrein aan de noord- en noordwestkant (NAP +5,9 m) en niet op
het terras voor de entree (+10,2 m). Omdat het gebouw aan de noordkant tot dat
verdiepte terrein doorloopt, ligt de onderkant van het hele model op NAP
+5,4 m; aan de zuid- en oostkant staat het dus 4 m in het maaiveld. Vervangt
de PDOK-reconstructie van `NL.IMBAG.Pand.0402100001496086`.

Onderdelen (hoogtes in NAP; dakhoogtes zijn de mediaan per dakvlak in het
AHN-DSM, de plattegrond is de BAG-contour in het gebouwstelsel):

- De romp van 1961: drie kantoorlagen van +14,7 tot +25,27 m, 12,0 m breed
  en 75,9 m lang, die aan beide langszijden 1,2 m over de onderbouw kragen.
  Aan de zuidkant hangt de neus 3,6 m vrij boven het dak van de grote studio.
  Per bouwlaag een vensterband die 0,35 m terugligt; boven de vleugel, in de
  kop van de neus en aan het noordeinde van de oostgevel lamellenvelden als
  verticale sleuven.
- De dwarsvleugel: één bouwlaag dwars door de romp, 14,36 m breed en 91,9 m
  lang (west 44,7 m, oost 35,2 m buiten de romp), dak +18,34 m. De onderkant
  loopt van de dragende strook boven de kolommen (+13,95 m) schuin op naar de
  gevels (+14,7 m). Dichte kopwanden die 0,3 m buiten de gevels en boven het
  dak uitsteken; één vensterband per langsgevel.
- Onder de oostvleugel de entreehal tegen de romp, daarna open op vier
  kolommen met een dicht blok aan de noordzijde. Onder de westvleugel een
  dichte onderbouw tussen de kolomlijnen, de aanbouw aan de zuidkant
  (+13,62 m) en de buitentrap ernaast.
- De studio's, lage dichte blokken met schuine zijden: het zeshoekige
  studiocomplex aan weerszijden van de romp (+13,18 m) met lichtkoepels, de
  grote studio onder de neus (+13,14 m) en de studio's van 1989 (+13,29 m)
  met de dakbak op de noordoostelijke (+14,14 m).
- De staart van 1989: dezelfde hoogte als de romp, 13,7 m breed boven de
  studio's, met twee dichte eindtraveeën. Tussen 1961 en 1989 de hals: een
  spleet van 2 m met de kern (+28,23 en +27,49 m) en aan de westkant de
  vluchttrap; aan de oostkant is de spleet open.
- Op de daken: de liftmachinekamer (+28,48 m), de trappentoren op de
  oostvleugel tegen de romp (+28,43 m, kap +28,95 m), de lus van luchtkanalen
  (+26,33 m) om de centrale unit (+27,08 m), het kanaal langs de as, een unit
  op de staart (+26,99 m) en de kanalen op de vleugels (+19,56 en +19,15 m).

Geschat (niet in het AHN te zien, van foto's):

- De onderkant van de romp en van de vleugels. Op foto's van de kruising valt
  het dak van de vleugel samen met de bovenkant van de onderste kantoorlaag en
  ligt de onderkant van de vleugelgevel op de onderkant van de romp; daaruit
  volgt een bouwlaag van 3,5 m en een onderkant op +14,7 m. De kopwand van de
  oostvleugel is op foto's in het midden circa 4,6 m en aan de randen circa
  3,8 m hoog. Onzekerheid circa 0,3 m.
- De terugligging van de onderbouw (1,2 m) en waar die onder de neus begint.
- De kolommen onder de oostvleugel: twee rijen van twee, 7,2 m hart op hart, in het
  model 1,4 m dik (in het echt circa 0,6 bij 0,9 m, en meer in aantal); de
  lengte van de entreehal en de plaats van het dichte blok.
- De onderbouw onder de westvleugel: de aanbouw en de buitentrap staan in het
  AHN, dat het daaronder dicht is tussen de kolomlijnen is aangenomen.
- De indeling van de gevels van de staart (banden tussen dichte
  eindtraveeën, noordgevel dicht) en de hoogte van de vluchttrap in de hals
  (+23,2 m).
- De plaats van de lichtkoepels (luchtfoto), in het model 1,6 m breed.

Weggelaten:

- De zonnepanelen op alle daken (liggen plat, in het AHN niet te zien).
- Dakrandhekken, antennes, schotels en vlaggenmasten: dunner dan 0,9 m.
- De luifel van 0,6 m langs de noordgevel van de oostvleugel, de borstwering
  rond de grote studio en de vensters in de studiowanden: kleiner dan 0,9 m.
- Het terras en de trappen voor de entree (+10,2 m) en de vijver: terrein,
  dat blijft bij PDOK.
- Het bijgebouw ten westen (BAG 0402100001518313, het voormalige
  opleidingscentrum): een eigen pand dat niet in de registeromschrijving van
  het monument staat; het blijft de PDOK-reconstructie.

Vergelijking met het AHN-DSM (bovenaanzicht van de STL per cel van 0,5 m in
het gebouwstelsel): van de 18.203 cellen binnen de voetafdruk ligt 89,7 %
binnen 0,5 m en 92,8 % binnen 1 m. De afwijkingen zitten in de dakranden (het
DSM smeert een gevel van 16 m over één tot twee cellen uit, vooral langs de
oostgevel van de romp), in de hals en langs de randen van de dakopbouwen. De
studio's halen 96 tot 98 % binnen 1 m. De 3D BAG (LoD2.2) heeft hetzelfde
pand met het westelijke studiocomplex op de hoogte van de romp (RMSE 3,6 m)
en alles als massieve blokken tot de grond.

Printen: het model is één gesloten solid. De vleugels, de overstek van de
romp en de neus hangen vrij, zoals in het echt. Met de ondersteuning van de
export (v3, 45 graden) op 1:1000 komt er 2,2 % volume bij (52,4 naar
53,5 cm³): wiggen onder de overstek van de romp en langs de onderbouw van de
vleugels. De kop van de oostvleugel blijft open (15 % gevuld), de travee
tussen de entreehal en de kolommen raakt voor ruim de helft gevuld en de lage
ruimte onder de neus grotendeels; de spleet in de hals blijft open. Boven de
onderkant van de romp verandert niets.

Bronnen: [Wikipedia](https://nl.wikipedia.org/wiki/Wereldomroepgebouw)
(architecten, bouwjaar, de uitbreiding van 1989), het
[Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/532255),
PDOK BAG (contour van het pand), PDOK AHN (dsm en dtm 0,5 m via WCS:
dakhoogtes, dakopbouwen, buitentrap en maaiveld), de 3D BAG ter controle, de
PDOK luchtfoto en foto's op
[Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Wereldomroepgebouw):
de opnamen van 1961 uit het Nationaal Archief (Bestanddeelnr 912-9544 tot en
met 912-9547), de reeks "Radio Nederland Wereldomroep" van 2009 en de foto
van de maquette ("Studio Wereldomroep Hilversum").
