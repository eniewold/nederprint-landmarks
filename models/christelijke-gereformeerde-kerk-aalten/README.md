# Christelijke Gereformeerde Kerk (Aalten)

De Christelijke Gereformeerde Kerk staat aan de Berkenhovestraat 9 in Aalten (Gelderland). Het is een kleine zaalkerk uit 1924, ontworpen door B.H. Kolenbrander, met een dakruiter op de voorgevel (Reliwiki, Sonneveld-index 10822). In 1998 is de kerk flink uitgebreid met twee smallere vleugels onder een zadeldak aan de westkant en met een plat foyer met een gebogen glazen gevel en een bakstenen trommel aan de zuidkant. Het geheel is één BAG-pand, 0197100000028243 (bouwjaar 1924). De kerk is geen monument.

## Bestanden

- `christelijke-gereformeerde-kerk-aalten.glb`: één node `building:kerk`, meters, Y omhoog.
- `christelijke-gereformeerde-kerk-aalten.json`: catalogusitem.
- `christelijke-gereformeerde-kerk-aalten-1-1000.stl` en `christelijke-gereformeerde-kerk-aalten-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 237012,1, 438552,6, in het midden van de oude kerk. z = 0 is NAP +36,85, het maaiveld rondom de kerk (AHN-DTM 36,83 tot 36,95, 3D BAG 36,80).

De X-as loopt langs de nok naar de voorgevel van 1924, 12,5 graden oost van noord. Dat volgt uit de nokken en langsmuren in de BAG en de 3D BAG, die in dit stelsel recht op elkaar staan. +Y wijst naar het westnoordwesten.

## Onderdelen

- **Kerk van 1924** (BAG: u = -8,18 tot 8,13, v = -5,42 tot 5,27; 10,7 bij 16,3 m):
  - zadeldak van 44,4 graden, nok op NAP +47,63 (3D BAG 47,62 tot 47,65), goten op NAP +42,40;
  - topgevels zonder overstek;
  - voorgevel met de deur onder een waaiervenster, twee hoge vensters, drie vensters in de gevel en een venstertje onder de dakruiter;
  - vijf hoge rondboogvensters in de oostgevel;
  - een rond venster in de achtergevel boven het foyer, als druppelvorm zodat de nis zonder steun print.
- **Dakruiter** op de voorgevel:
  - bakstenen schacht van 1,35 m tot NAP +48,35;
  - achtkante lantaarn tot NAP +49,6 (AHN-DSM 48,5 tot 49,2);
  - achtkante spits tot NAP +51,25 (AHN-DSM 50,7, op 0,4 m van de as).
- **Tussenstrook** tussen kerk en noordvleugel (1,5 m breed): plat op NAP +42,4, aan de voorkant 0,63 m terug.
- **Noordvleugel** (1998, BAG u = -8,18 tot 8,12, v = 6,77 tot 13,47):
  - zadeldak van 43 graden, nok op NAP +45,67;
  - vensters op twee verdiepingen in de voorgevel en de westgevel, en een gevelvenster;
  - een schoorsteen op het oostelijke dakvlak (luchtfoto, AHN-piek).
- **Zuidvleugel** (1998, BAG u = -29,79 tot -12,2, v = 6,84 tot 13,48):
  - zadeldak van 43 graden, nok op NAP +45,70;
  - een smalle hoge sleuf in de zuidgevel;
  - bovenlichten boven het foyerdak aan de oostkant.
- **Lage schakel** tussen beide vleugels: plat op NAP +40,9.
- **Foyer** (1998):
  - plat dak op NAP +40,8;
  - de gebogen gevel ligt op een cirkel door de BAG-punten (straal 38,95 m, afwijking onder 1 mm);
  - de glazen gevel ligt 0,4 m terug onder een daklijst van 0,8 m, met een kraag van 45 graden.
- **Trommel** van baksteen op de zuidoosthoek van de zuidvleugel (BAG: straal 1,6 m), tot NAP +41,0.

## Maaiveld

`groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels. Het PDOK-maaiveld is hier vlak. `groundOffsetMetres` is -0,5, zodat de voet 0,53 tot 0,60 m in het PDOK-terrein staat.

## Geschat en weggelaten

**Geschat:**

- de maten van de dakruiter, geschaald op de foto van de voorgevel tussen maaiveld en nok;
- plaats en maten van deuren en vensters, uit de foto's op Reliwiki (2010, 2019);
- de hoogte van de schoorsteen en van de trommel. De trommel staat in het AHN op de hoogte van het foyerdak en is op foto's iets hoger.

**Weggelaten:**

- het trapfries langs de topgevels van de oude kerk en het lichtere metselpatroon in de zuidgevel van de zuidvleugel: reliëf onder 0,3 m;
- de windvaan op de spits en de zonnepanelen op het foyer;
- de kozijnen en stijlen van de glazen gevel.

## Controle

- Generator: status `NoError`, genus 0, één onderdeel.
- Tijdelijke vitest: de catalogus leest het item, het model staat op één component, en `supportedSolid` op 45 graden voegt minder dan 3 % volume toe.
- Export op 1:1000: het PDOK-pand is verdwenen (52 naar 51 PDOK-gebouwen in de uitsnede).
- Kijkrichtingen -35, 55, 145 en 235 graden naast de PDOK-reconstructie.

## Bronnen

- Reliwiki, Aalten, Berkenhovestraat 9 - Christelijke Gereformeerde Kerk: bouwjaar, architect, uitbreiding van 1998 en foto's
- OpenStreetMap way 44125802
- BAG-WFS (PDOK), pand 0197100000028243
- 3D BAG (LoD2.2) voor dakvlakken, nokken en goten
- AHN-WCS `dsm_05m` en `dtm_05m` (PDOK)
- PDOK-luchtfoto (Actueel_orthoHR)
