# Onze Lieve Vrouwe ten Hemelopnemingkerk (Apeldoorn)

De Onze Lieve Vrouwe ten Hemelopnemingkerk, in Apeldoorn bekend als de Mariakerk, staat aan de Hoofdstraat 18 in Apeldoorn (Gelderland). Het is een neogotische kruisbasiliek in baksteen. Het schip met de zijbeuken is gebouwd in 1896-1898 naar ontwerp van J.W. Boerbooms; dwarsschip en koor volgden in 1901-1902 naar ontwerp van J.Th.J. Cuypers en Jan Stuyt. De ontworpen westtoren van 70 m is wegens geldgebrek nooit gebouwd; op de kruising staat een dakruiter (Reliwiki, Wikipedia, informatiebord bij de kerk). De kerk is rijksmonument 8161. Het geheel, met de sacristie, is één BAG-pand: 0200100000085243 (bouwjaar 1897).

## Bestanden

- `onze-lieve-vrouwe-ten-hemelopnemingkerk-apeldoorn.glb`: één node `building:kerk`, meters, Y omhoog.
- `onze-lieve-vrouwe-ten-hemelopnemingkerk-apeldoorn.json`: catalogusitem.
- `onze-lieve-vrouwe-ten-hemelopnemingkerk-apeldoorn-1-1000.stl` en `onze-lieve-vrouwe-ten-hemelopnemingkerk-apeldoorn-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 194653,66, 469374,37, op de kruising van de nokken onder de dakruiter. z = 0 is NAP +16,0, het laagste maaiveld rond de kerk (AHN-DTM 15,99 aan de koorkant tot 16,42 voor de westgevel, 3D BAG 15,83).

De X-as loopt langs de nok van de westgevel naar het koor, 26,2 graden (oostnoordoost). Dat volgt uit de langsmuren in de BAG en de dakvlakken in de 3D BAG, die in dit stelsel recht staan. +Y wijst naar het noordnoordwesten.

## Onderdelen

- **Middenschip en koor**: één nok op NAP +39,65 (3D BAG 39,45 tot 39,8, AHN-DSM 39,5 tot 39,7) van de westgevel tot de koorsluiting, dakvlakken van 58 graden tot de goten op NAP +30,9 boven de muren op v = ±5,4. Op het schip twee dakkapelletjes per zijde.
- **Zijbeuken van het schip** (BAG v = -10,2 tot 10,23): lessenaarsdaken van 29 graden van NAP +28,2 tot de goot op NAP +25,5; vijf traveeën met een hoog venster per travee en steunberen ertussen, in de lichtbeuk een venster per travee.
- **Westgevel**:
  - topgevel 0,35 m boven de dakvlakken met een groot venster en drie lancetten in de top;
  - hoekpijlers van het middenschip tot NAP +32,6 met pinakels tot NAP +34,6;
  - halve topgevels van de zijbeuken, op de buitenhoeken twee steunberen en een torentje tot NAP +27,4;
  - middenportaal en per zijbeuk een deur met een venster erboven.
- **Dwarsschip** (u = -5,2 tot 5,2, kopgevels op v = ±11,8): zadeldak met dezelfde nok en steile schilden van 68 graden (3D BAG) op de kopgevels, goten op NAP +31,2; groot venster in elke kopgevel, steunberen op de hoeken en een dakkapel op elk schild.
- **Dakruiter** op de kruising: achtkante lantaarn van 2,7 m tot NAP +44,0 met vier wimpergen tot NAP +45,2 en een achtkante spits tot NAP +52,5.
- **Koorzijbeuken** (BAG v = ±11,7): lessenaarsdaken van 28 graden tot de goot op NAP +25,5, met steunberen en hoge vensters.
- **Koorsluiting**: vijf zijden met schilden van 58 graden vanaf de goot op NAP +31,0 tot de nok, een hoog venster per zijde en steunberen op de hoeken.
- **Zijapsissen**: elke koorzijbeuk eindigt in een driezijdige apsis met een eigen spits dak tot NAP +30,8 (AHN 30,7), met vensters en steunberen.
- **Sacristie** (BAG, 15,3 graden gedraaid ten opzichte van de kerk): zadeldak van 59 graden met de nok op NAP +28,3 en de goten op NAP +22,9 (3D BAG), oostkant een topgevel met drie vensters, westkant een schild, twee dakkapellen aan de noordkant.
- **Lage aanbouwen**: platte portalen in de oksels van zijbeuken en dwarsschip tot NAP +19,5, een platte aanbouw aan de zuidkant van het schip tot NAP +20,7 en +19,5, veelhoekige uitbouwen tegen de koorzijbeuken met een schild van NAP +19,2 tot +21,0 en een platte gang naar de sacristie tot NAP +20,4 (3D BAG en AHN-DSM).

## Maaiveld

Twaalf `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de gevels. Het maaiveld loopt van NAP +16,4 voor de westgevel naar +16,0 aan de koorkant. Met `groundOffsetMetres` -0,3 staat de voet 0,44 tot 1,13 m in het PDOK-terrein, mediaan 0,68.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de spits van de dakruiter, uit de verhouding van lantaarn en spits op foto's. Het AHN ziet alleen de lantaarn (NAP +44,46);
- plaats en maten van vensters, deuren, pinakels en dakkapellen, geschaald op foto's van Commons en Reliwiki;
- de hoogte van de steunberen: uit de AHN-pieken langs de zijbeuken en van foto's.

**Weggelaten:**

- de kruisen op de topgevel, de koorsluiting en de dakruiter, en de galmgaten van de lantaarn: dunner dan 0,9 m;
- het maaswerk, de rozetten en het siermetselwerk in de gevels: reliëf onder 0,3 m;
- de goten, hemelwaterafvoeren en lantaarns.

## Controle

- Generator: status `NoError`, genus 0, één onderdeel.
- Tijdelijke vitest: de catalogus leest het item, het model staat op één component, en `supportedSolid` op 45 graden voegt minder dan 3 % volume toe.
- Export op 1:1000: het PDOK-pand is verdwenen (20 naar 19 PDOK-gebouwen in de uitsnede).
- Kijkrichtingen -35, 55, 145 en 235 graden naast de PDOK-reconstructie.

## Bronnen

- Reliwiki, Apeldoorn, Hoofdstraat 18 - O.L. Vrouw ten Hemelopneming: bouwgeschiedenis, architecten, monumentomschrijving en foto's
- Wikipedia, Mariakerk (Apeldoorn)
- Rijksmonumentenregister, monument 8161
- Wikimedia Commons, Category:Mariakerk, Apeldoorn (foto's 2010 tot 2020 en RCE-opnamen)
- OpenStreetMap way 263083723
- BAG-WFS (PDOK), pand 0200100000085243
- 3D BAG (LoD2.2) voor dakvlakken, nokken en goten
- AHN-WCS `dsm_05m` en `dtm_05m` (PDOK)
- PDOK-luchtfoto (Actueel_orthoHR)
