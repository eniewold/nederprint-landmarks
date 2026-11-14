# Adventkerk (Arnhem)

De Adventkerk is het kerkgebouw van het Kerkgenootschap der Zevende-dags Adventisten aan de Parkstraat 46 in het Spijkerkwartier van Arnhem (Gelderland). Het is geen gebouwde kerk maar het rechter herenhuis van een halfvrijstaand blok van twee herenhuizen (Parkstraat 46-48), gebouwd tussen 1880 en 1890 in eclectische stijl met neorenaissance-invloeden; het blok is rijksmonument 516917. Het huis heeft een souterrain, een bel-etage, een verdieping en een zolder onder een afgeplat schilddak. Het register noemt voor nr. 46 de ramen met gekleurd glas op de bel-etage en een gewijzigde achtergevel met een moderne aanbouw. Het model omvat alleen nr. 46, BAG-pand 0202100000244539 (bouwjaar 1883); nr. 48 (oost, zelfde blok) en nr. 44 (west) blijven de PDOK-reconstructie.

## Bestanden

- `adventkerk-arnhem.glb`: één node `building:kerk`, meters, Y omhoog.
- `adventkerk-arnhem.json`: catalogusitem.
- `adventkerk-arnhem-1-1000.stl` en `adventkerk-arnhem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 191614,4, 443791,0, in het hoofdhuis. z = 0 is NAP +13,1, het maaiveld rondom (AHN-DTM 13,0 tot 13,3, 3D BAG 12,95).

De X-as loopt langs de voorgevel naar het oostnoordoosten (RD 73,4 graden, uit de BAG-voorgevel). +Y wijst naar de straat (noordnoordwest).

## Onderdelen

- **Hoofdhuis** (BAG u = -3,76 tot 7,15, v = -7,06 tot 5,6), afgeplat schilddak uit AHN-DSM en 3D BAG:
  - voorschild van 52 graden achter de kroonlijst;
  - achterschild van 49 graden vanaf de goot op NAP +23,6;
  - westschild van 54 graden vanaf NAP +23,7 op de scheidingsmuur met nr. 44 (in het DSM een kilgoot tegen het hogere dak van nr. 44);
  - het dak loopt oostwaarts door in dat van nr. 48 en is op de scheidingsmuur recht afgesneden;
  - de afplatting als flauwe piramide naar het midden van het blok, van NAP +26,35 aan de randen tot +26,9.
- **Voorgevel**:
  - lijstgevel tot NAP +25,0 met een kroonlijst die 0,4 m uitkraagt op een schuine kraag;
  - cordonlijst onder de vensters van de verdieping en een gepleisterde plint met waterlijst;
  - risaliet van 2,3 m breed op de tweede as van links, 0,3 m voor de gevel, met de deur, een balkon op consoles en een verdiept fries;
  - bordestrap recht voor de deur, bordes op +2,0 m;
  - vensters van bel-etage en verdieping en drie souterrainvensters als nissen.
- **Dakkapellen**: twee met pilasters en fronton boven de ingangsas en de as ernaast, top op NAP +26,45, met een stolpraam als nis.
- **Schoorstenen**: twee op elke scheidingsmuur, tot NAP +27,4 (west) en +27,7 (oost).
- **Achteraanbouw** (BAG v = -7,06 tot -10,86): plat dak (dakterras) op NAP +19,5, met vensters op twee lagen en een venster in de vrije oostzijde.

## Maaiveld

Tien `groundSamplePoints` liggen 0,6 tot 0,8 m buiten de gevels, in de voortuin naast de trap, de achtertuin en langs de vrije zijden van de aanbouw. Het maaiveld is hier vlak. Met `groundOffsetMetres` -0,3 stond de voet in de export maar 0,40 m (mediaan) in het PDOK-terrein; met -0,5 is dat 0,47 tot 0,74 m, mediaan 0,60.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de kroonlijst (NAP +25,0) en de dakkapellen, geschaald op de foto van de voorgevel en gecontroleerd tegen de DSM-pieken;
- plaats en maten van de vensterassen, deur, balkon en risaliet uit dezelfde foto; de uitsprong van het risaliet;
- de bordestrap: lengte uit het gat in het AHN-DTM voor de deur;
- de vensters in de achtergevel en de aanbouw: er is geen foto van de achterkant;
- de hoogte van de schoorstenen: het 0,5 m-raster vlakt de toppen af.

**Weggelaten:**

- de houten balustrade van het balkon en de smeedijzeren hekwerken van de voortuin: leuningen;
- de speklagen, strekken, diamantkoppen en festoenen in de gevel: reliëf onder 0,3 m;
- een kleine steile dakopbouw achter op het westschild en de inrichting van het dakterras (3D BAG, onder 0,9 m of onduidelijk);
- de hemelwaterafvoeren en de goten.

## Controle

- Generator: status `NoError`, genus 0, één onderdeel.
- Tijdelijke vitest: de catalogus leest het item, het model staat op één component, en `supportedSolid` op 45 graden voegt minder dan 3 % volume toe.
- Export op 1:1000: het PDOK-pand is verdwenen (56 naar 55 PDOK-gebouwen in de uitsnede).
- Kijkrichtingen -35, 55, 145 en 235 graden naast de PDOK-reconstructie.

## Bronnen

- Rijksmonumentenregister, monument 516917 (Parkstraat 46-48): beschrijving van gevel, dak, dakkapellen, trappen en achtergevel
- Wikidata Q17593146
- Wikimedia Commons: Arnhem Rijksmonument 516917 Parkstraat 46.JPG; Overzicht evenzijde - Arnhem - 20025529 en 20025530 - RCE
- OpenStreetMap way 266772518
- BAG-WFS (PDOK), pand 0202100000244539
- 3D BAG (LoD2.2) voor de dakvlakken en goten
- AHN-WCS `dsm_05m` en `dtm_05m` (PDOK)
- PDOK-luchtfoto (Actueel_orthoHR)
