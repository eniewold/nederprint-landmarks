# Gebouw voor Kunsten en Wetenschappen (Utrecht)

De ligging aan de Mariaplaats, de vrijstaande bouwvorm en de combinatie van
bijeenkomst en onderwijs in de BAG wijzen op het Gebouw voor Kunsten en
Wetenschappen. De naam en de keuze voor de categorie `podium` berusten op
deze herkenning. De aangeleverde gegevens bevatten geen gebouwnaam.
Alleen `NL.IMBAG.Pand.0344100000051161` wordt vervangen.

## Bestanden

- [GLB voor de kaart](pand-0344100000051161.glb) in meters, Y omhoog, met één node `building:K&W`.
- [Catalogusitem](pand-0344100000051161.json) met RD-plaatsing, hoogtes en bron-URL's.
- [Binaire STL op 1:1000](pand-0344100000051161-1-1000.stl) in millimeters, Z omhoog. Print met de vlakke voet op het bed.
- [Generator](../../scripts/generate-pand-0344100000051161.mjs) met alle maten en de BAG-ring als constanten.

## Plaats en maten

De oorsprong op RD (136496,3435 m, 455748,8175 m) ligt halverwege de
zuidwestelijke en noordoostelijke hoek van de BAG-ring. De lokale X-as
loopt langs de lange nokken naar de pleinzijde, 20,45° ten noorden van
RD-oost. De Y-as staat daar haaks naar links op. Hieronder verwijzen de
windrichtingen naar deze lokale assen.

De voet volgt alle 35 punten van de BAG-buitenring en meet inclusief
risalieten 38,68 × 36,53 m. De vier uitsprongen zijn circa 0,23 tot 0,34 m
diep. Het maaiveld van 3,61 m NAP volgt uit 3DBAG en ligt aan de lage kant
van de omliggende DTM-metingen. Aan de pleinzijde ligt het straatpeil
plaatselijk ruim 0,4 m hoger. Acht bemonsteringspunten buiten de muren
vermijden de gaten in het DTM direct langs de noordgevel. De voet loopt
0,24 m onder het lokale nulpunt door. De kaart gebruikt geen extra verlaging.

## Dak en gevels

De twee buitenste schildkappen hebben nokken op y = −12,33 en +12,28 m.
Ze sluiten op x = 13,28 m aan op de dwarskap langs het plein. De nokken
liggen op 23,78 m NAP, 20,17 m boven het referentiepeil. De kortere
middenkap eindigt al bij x = 1,01 m en heeft een nok op 23,75 m NAP.
De binnenste dakstroken lopen van 21,31 naar 21,66 m NAP en eindigen
aan de westzijde in een schild. De kroonlijst ligt op 20,42 m NAP.
Alle hellingen zijn rechte vlakken tussen gemeten hoogtelijnen.

| Zijde | Waarneming en uitwerking |
| --- | --- |
| Oost, plein | Middenvak van 12,04 m en zeven dakramen. De entree is uitgewerkt als drie diepe boognissen tussen vier pijlers met aangehechte halfzuilen. |
| West, tuin | Middenvak van circa 12 m onder het eindschild van de zaal. Hier zijn vlakke pilasters en hoge boogramen gebruikt. |
| Zuid | Middenvak van 19,20 m, vier ongelijk over de daklengte verdeelde dakramen, twee afvoeren en twee luchtkasten aan de binnenzijde. |
| Noord | Middenvak van 19,19 m, doorlopend buitenste dakvlak zonder zichtbare dakramen en twee verspringende luchtkasten op het binnenvlak. |

## Geschat en weggelaten

De luchtfoto toont vooral het dak. Schuine gevelfoto's ontbreken in het
bronpakket. De aantallen traveeën, verdiepingshoogtes, halfzuilen en vorm
van de kozijnen zijn daarom een ontwerpinterpretatie van de gevelsprongen,
de dakraamafstanden en de symmetrie. Het model heeft negen vensterassen op
de kopgevels en elf op de lange zijden. De zaalvensters hebben een
verdiepte sponning, een dwarsregel en een afzonderlijk booglicht. De deuren
zijn blinde nissen. De gegevens geven geen aanwijzing voor een open
doorgang of toren.

De donkere strook langs de middennok is vertaald naar vijf daklichten.
De verdeling is geschat. De vorm van de ventilatiekappen en de twee kleine
opstanden in de oostelijke kil is vereenvoudigd. De hoogste afvoer reikt
tot circa 24,10 m NAP. De nokken hebben voor de print een vlakke bovenkant
van 0,94 m breed. Lijsten en kozijnen vormen ondiep reliëf in de massieve
gevel. Losse roeden, smalle goten, leidingen en fijn ornament zouden op
deze schaal te dun worden. Interieur, bestrating, bomen, voertuigen en
aangrenzende panden vallen buiten het gebouwmodel.

## Controle

- De vier schuine GLB-aanzichten op −35°, 55°, 145° en 235° zijn naast de
  lokale LoD2.2-reconstructie bekeken. De nokken en de voet zijn ook over
  de luchtfoto gelegd. De noordwaartse beeldverschuiving van het dak is
  alleen bij de beeldvergelijking gecompenseerd.
- Na terugrekening naar RD is de afstand tussen voet en BAG-ring kleiner
  dan 0,001 m. Voor 4.896 DSM-celcentra binnen |x| ≤ 18 m en |y| ≤ 17 m
  bedraagt het mediane absolute hoogteverschil met de GLB 0,042 m.
  De grootste verschillen liggen bij de luchtkasten en de kilgoten.
- De GLB en STL bevatten dezelfde 16.024 driehoeken na as- en
  hoogtecorrectie. De STL meet 40,15 × 37,77 × 20,73 mm inclusief lijsten
  en voet. Eén gesloten volume van 25,46 cm³, status `NoError`, genus 0.
  Elke rand komt tweemaal voor met tegengestelde richting.
- De grootste overhang buiten de vlakke voet is 38,49° uit het lood.
  Bij digitaal snijden van de STL met manifold-3d op 0,10 mm zijn alle
  207 doorsneden ondersteund door de voorgaande laag of het bed.
  Elk afzonderlijk deel per doorsnede houdt bij een binnenwaartse offset
  van 0,449 mm een kern over. Er is geen fysieke proefprint gemaakt.

Beide opdrachten zijn vanuit de werkmap uitgevoerd. GLB, JSON en STL in
`models/` en `reproduce/` zijn per bestand byte voor byte gelijk.

```sh
node scripts/generate-pand-0344100000051161.mjs
node scripts/generate-pand-0344100000051161.mjs --out reproduce
```

## Bronnen

Alleen de vijf meegeleverde bestanden uit `bronnen.json` zijn gebruikt.
De volledige aanvragen staan in [de URL-lijst van de catalogus](pand-0344100000051161.json).

- PDOK BAG WFS, `bag.json` voor de pandidentificatie, buitenring en gebruiksdoelen.
- PDOK AHN WCS, `dtm.tif` en `dsm.tif` op 0,5 m voor maaiveld, dakprofielen en opstanden.
- PDOK Luchtfoto Actueel Ortho HR, `luchtfoto.png` op 0,16 m per pixel als beeldreferentie voor dakvorm, dakramen en installaties.
- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000051161) voor dakvlakken, nokken en referentiehoogte. Dakmaten afgeleid van © 3DBAG by tudelft3d and 3DGI, CC BY 4.0.
