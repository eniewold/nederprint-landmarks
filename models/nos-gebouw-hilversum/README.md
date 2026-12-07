# NOS-gebouw (Hilversum)

Het gebouw van de NOS op het Media Park (Journaalplein 1), in 1980 in gebruik
genomen als Videocentrum: een getrapt betonnen kantoor- en studiogebouw met
doorlopende borstweringsbanden, een techniekverdieping met hogere dakblokken
en terrassen vol schotelantennes aan de west- en zuidkant. De entree ligt een
bouwlaag boven het maaiveld aan het Journaalplein, op het dek van de
parkeergarage; aan de zuidkant loopt een glazen verbinding naar het
NPO-gebouw.

Bestanden:

| Bestand | Inhoud |
| --- | --- |
| `nos-gebouw-hilversum.glb` | Catalogusbron in meters: node `building:nos-gebouw` (alle bouwdelen als één gesloten solid) |
| `nos-gebouw-hilversum-1-1000.stl` | Het gebouw op 1:1000 met de onderkant (1 m onder het maaiveld) op het printbed (84,9 × 111,3 × 26,2 mm), in één stuk |
| `nos-gebouw-hilversum.json` | Catalogusitem met RD-georeferentie, het vervangen BAG-pand, hoofdmaten en bronnen |

De GLB is in meters met de oorsprong op RD (140080, 472415), midden in het
hoofdblok, op het maaiveld aan de west-, zuid- en oostkant (NAP +4,4 m), en de
glTF-conventie Y omhoog. +X wijst 15,417 graden noord van oost langs de
zuidgevel, +Y naar het Journaalplein. De richting is het lengtegewogen
gemiddelde van alle gevels in de BAG-contour (29 zijden langer dan 3 m, alle
tussen 15,31 en 15,58 graden) en is in het AHN-DSM aan de dakranden
gecontroleerd. Het maaiveld wordt op vijf punten direct naast de west-, zuid-
en oostgevel bemonsterd (`groundSamplePoints`, AHN-DTM NAP +4,3 tot +4,5 m),
niet op het plein aan de noordkant (+8,25 m). De onderkant van het model ligt
1 m onder het maaiveld. Vervangt de PDOK-reconstructie van
`NL.IMBAG.Pand.0402100001618024`.

Onderdelen (hoogtes in NAP; dakhoogtes zijn de mediaan per dakvlak in het
AHN-DSM, de plattegrond volgt de dakranden in het DSM):

- Het hoofdblok: vijf bouwlagen, dakrand +24,65 m, van de zuidgevel
  (y = -50,15) tot de noordgevel (y = 25,35) 75,5 m. Het zuidoostelijke deel
  loopt door tot de pandgrens met het NPO-gebouw. Aan de noordgevel een
  opstaande dakrand (+25,2 m), langs de oostgevel een onderbouw van drie lagen
  (+16,9 m) die 0,8 m voor de gevel staat.
- De westvleugel: vier bouwlagen, dak +20,86 m, 23,4 tot 41,5 m breed en
  49,8 m lang; aan de noordkant steekt hij 5,45 m voor de noordgevel van het
  hoofdblok uit.
- Vensterbanden per bouwlaag (4,05 m: borstwering 1,75 m, glas 2,3 m), in het
  model 0,6 m terugliggend met een schuine bovenkant; de begane grond ligt
  rondom terug. Aan de zuidgevels van hoofdblok en vleugel ligt de bovenste
  bouwlaag 0,7 tot 0,8 m terug achter de borstwering van de galerij.
- De techniekverdieping op het hoofdblok (+27,94 m) met vier dakblokken: het
  noordelijke met het NOS-logo, deels boven de westvleugel (+28,94 m), het
  middelste en het zuidelijke (+28,95 m) en het oostelijke (+29,16 m). Daarop
  en daarnaast twee luchtbehandelingskasten (+29,3 m), een installatie op het
  zuidelijke terras (+28,0 m) en twee rijen koelers op het noordelijke dak
  (+26,58 m).
- De lage strook met de entree aan het plein (+12,73 m) met de pui onder de
  band en de luifel met het NOS-bord op twee penanten; daarvoor het pleindek
  (+8,25 m, het westelijke deel +8,47 m) tot de pandgrens met de
  parkeergarage.
- De oostkant: de smalle strook langs de straat (+20,85 m, 2,3 m diep), op de
  noordoosthoek een schijf (+16,92 m) en een laag blok (+12,61 m), het
  oostblok van drie bouwlagen (+16,93 m), het lage blok daar ten zuiden van en
  de plint langs de straat (+8,41 m).
- De glazen verbinding naar het NPO-gebouw: het dak loopt van de gevel
  (+15,65 m) af naar +14,8 m, de westwand staat schuin, met een lichtstraat
  (+15,45 m) tegen de pandgrens en een trappenhuis (+21,26 m) tegen het
  hoofdblok.
- Twaalf schotelantennes op de terrassen (+24,69 m): vijf van 3,0 tot 3,1 m
  en één van 3,9 m aan de westkant, vijf van 2,7 tot 3,1 m en één van 4,8 m
  aan de zuidkant. Ze kijken naar het zuidzuidoosten (-Y, azimut 164,6
  graden) op 28 graden elevatie. Elke schotel is de omhullende van de schijf
  en zijn voet: een massieve vorm zonder overhang.

Geschat (niet in het AHN te zien, van foto's):

- De gevelindeling: de hoogte van borstwering en glas (verhoudingen op de foto
  van de noordgevel, geteld vanaf de dakrand) en dat de banden op alle vrije
  gevels van hoofdblok, vleugel, entreestrook en oostblok doorlopen. Foto's
  zijn er alleen van de noord-, west- en zuidkant; de banden op het oostblok
  en op de oostgevel van het hoofdblok zijn aangenomen. De strook langs de
  straat is dicht gehouden.
- De diepte van de vensterbanden (0,6 m; de dakranden liggen in het DSM 0,8
  tot 0,9 m buiten de BAG-contour).
- De plaats en de maten van de luifel bij de entree (x = 0,5 tot 7,5); in het
  DSM steekt hij niet voor de band uit, in het model 0,3 m.
- De elevatie van de schotels en de vorm van hun voet. Plaats en doorsnee
  komen uit de luchtfoto. In het DSM steken ze 2 tot 5 m boven het terras
  uit; de grote schotel aan de zuidrand haalt daar +29,9 m, in het model
  +29,6 m.
- De plint langs de straat aan de oostkant (+8,41 m in het DSM, 1,5 m buiten
  de BAG-contour) is als massief blok gemodelleerd; of het een dichte
  onderbouw of een luifel is, is niet vastgesteld.

Weggelaten:

- De zonnepanelen op de daken.
- De schotels kleiner dan circa 2,7 m (ongeveer tien, vooral op het
  westelijke terras), de mast op het zuidelijke terras, hekken, leuningen en
  de lage kasten op de daken: te klein voor 1:1000.
- De twee grote schotels in de tuin aan de zuidwestkant (circa 8 en 4 m): ze
  staan buiten het pand op het terrein.
- De uitbouw van 1,9 m aan de westgevel van de vleugel in de BAG-contour
  (y = 2,6 tot 15,6; in het DSM niet hoger dan 1,6 m) en de lage rand langs
  de zuidgevel van de vleugel (in het DSM 2 tot 3,5 m hoog, 0,9 m diep).
- Het deel van de glazen verbinding ten zuiden van de pandgrens: dat hoort
  bij het NPO-gebouw.
- Het uitgebouwde volume op de noordoosthoek en het glazen entreeportaal op
  een oudere foto ("NOS, Media Park.jpg"): in het AHN en op de luchtfoto
  staan ze er niet; de foto van 2021 toont de huidige entree. Of de
  noordoosthoek sindsdien is verbouwd, is niet in een bron nagezocht.

Vergelijking met het AHN-DSM (bovenaanzicht van de STL per cel van 0,5 m in
het gebouwstelsel): van de 27.585 cellen binnen de voetafdruk ligt 92,8 %
binnen 0,5 m en 95,6 % binnen 1 m. De afwijkingen zitten in de dakranden (één
cel breed, vooral de galerijen aan de zuidgevels en de onderbouw aan de
oostgevel), bij de schotels (het DSM ziet de dunne schijven maar deels) en bij
de niet gemodelleerde kleine schotels. De 3D BAG (LoD2.2) heeft de
dakvlakken ook (RMSE 0,61 m) maar geen gevelindeling, entree of schotels.

Printen: het model is één gesloten solid zonder vrije overhang: de
vensterbanden hebben een bovenkant onder 50 graden en de schotels zijn
massief tot op het terras. Met de ondersteuning van de export (v3, 45
graden) op 1:1000 komt er minder dan 0,01 % volume bij: alleen onder de
luifel van de entree groeit een wig (het portaal raakt voor 30 % gevuld); de
vensterbanden blijven open.

Bronnen: PDOK BAG (contour, bouwjaar en richting van de gevels), PDOK AHN
(dsm en dtm 0,5 m via WCS: dakranden, dakhoogtes, dakopbouwen, schotels en
maaiveld), de 3D BAG ter controle, de PDOK luchtfoto (Actueel_orthoHR:
schotels, verbinding, dakopbouwen) en foto's op
[Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Journaalplein_1,_Hilversum):
"NOSgebouw, Hilversum 2021" (noordgevel en entree), "NOS, Media Park"
(noordgevel vanaf de parkeergarage, oudere toestand) en de twee opnamen van
het hoogste punt op 16 juni 1978 uit het Nationaal Archief (Bestanddeelnr
931-1481 en 931-1482: de zuid- en westkant in aanbouw).
