# Immanuëlkerk (Ermelo)

De Immanuëlkerk staat aan de Stationsstraat 137 in Ermelo. Ze werd gebouwd als gereformeerde kerk naar een ontwerp van E. Knevel: de eerste steen werd op 19 augustus 1898 gelegd en de kerk is sinds 1899 in gebruik. In 1921–1922 kwam er een uitbreiding met onder meer de hoge toren; de eerste steen daarvan werd op 26 juli 1921 gelegd. Het is een gemeentelijk monument en nu een kerk van de PKN.

In de BAG is de kerk één pand (bouwjaar 1921), samen met de platte uitbreidingen en de oude pastorie aan de oostkant.

## Bestanden

- `immanuelkerk-ermelo.glb`: één node `building:kerk`, meters, Y omhoog.
- `immanuelkerk-ermelo.json`: catalogusitem.
- `immanuelkerk-ermelo-1-1000.stl` en `immanuelkerk-ermelo-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 170635,95, 479128,21. Dat is waar de nokken van schip en dwarsschip elkaar kruisen, op het maaiveld op NAP +13,25.

- Volgens het AHN ligt het maaiveld rond de kerk op NAP +13,2 tot 13,35, en bij de pastorie op 13,55 tot 13,65.
- De catalogus heeft twaalf `groundSamplePoints` op 0,7 m buiten de gevels, en `groundOffsetMetres` -0,3.
- De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de zuidgevel naar het oosten, op -15,2 graden in RD. Dat komt overeen met de BAG-gevels (-14,7 tot -15,7) en met de nokken in het AHN. +Y wijst naar het noorden, naar de Stationsstraat.

## Onderdelen

Hoogtes in NAP. Hellingen en nokken komen uit de 3D BAG-dakvlakken en zijn gecontroleerd in het AHN.

### Kerk

- **Schip** (14,6 m breed): zadeldak van 40 graden.
  - Goten op +20,36, nok op +26,55 (AHN 26,5 tot 26,65).
  - Aan de zuidkant een wolfseind: de topgevel loopt tot +23,74, daarboven zit een schild van 41,5 graden.
- **Oostbeuk** (6,4 m breed): lager zadeldak van 49 graden.
  - Nok op +24,32.
  - Topgevel aan de zuidkant.
- **Dwarsschip** (26,4 m lang en 12 m breed): zadeldak van 45 graden met topgevels.
  - Nok op +26,55.
  - De oostgevel aan de straat heeft het grote maaswerkvenster van 3,0 m, twee spitsboogvensters opzij en twee rechthoekige vensters eronder.
  - De noordgevel heeft zes hoge spitsboogvensters en een deur.
- **Noordarm** (8,9 m breed): steiler zadeldak van 54 graden, met een groot spitsboogvenster in de topgevel.
- **Pijlers met pinakels** op vijf gevelhoeken.
- **Portaal** in de hoek van schip en dwarsschip, met een schilddak en de deur in de schuine hoek.
- **Overige vensters**: spitsboogvensters als blinde nissen in de westgevels van schip en dwarsschip en in de zuidgevels.

### Toren (4,7 m)

- Onderbouw tot +22,3, met een versnijding van 0,25 m onder 45 graden.
- Kroonlijst met een kraag op +33,45 tot 34,05.
- Ingesnoerde voet van het vierkant naar een achtkant op +35,55.
- Achtkante naaldspits tot +50,6 (AHN 49,74 op 0,22 m van de as).
- Westgevel:
  - een rondboogportaal van 2,0 m;
  - twee lancetten;
  - een balkon op 13 m boven het maaiveld, met een kraag onder 45 graden.
- Galmgaten op alle vier zijden.
- Wijzerplaten van 1,6 m als ronde nissen.
- Kleine vensters in de zijgevels.
- Twee lage portaaltjes aan de torenvoet, met een afgeschuinde buitenkant en een schild.

### Uitbreidingen en pastorie

- **Platte uitbreidingen** ten oosten en zuidoosten van de kerk, met daken op +20,85, 19,72, 16,93, 16,85 en 16,48 (3D BAG en AHN).
- **Pastorie**: twee bouwlagen onder een zadeldak van 35 graden.
  - Nok op +25,32, schild aan de westkant.
  - Een dwarsvleugel met een steil zadeldak (53 graden) en een topgevel naar de straat, met een plat portaal ervoor.
  - Een erker met lessenaarsdak aan de oostkant en een lage erker aan de westkant.
  - Vensters van beide bouwlagen als nissen.

## Vervangen panden

- `0233100000009908`: kerk, toren, platte uitbreidingen en pastorie.

Het schuurtje van 1956 ten zuiden van het schip (`0233100000009931`) is een eigen pand. Het blijft als PDOK-gebouw staan.

## Geschat en weggelaten

**Geschat:**

- **Toren**:
  - de hoogte van de kroonlijst en de voet van de spits: uit de verhouding romp/spits op foto's (circa 0,58) en de AHN-punten rond de spits;
  - de top van de naald: geëxtrapoleerd uit het AHN;
  - de hoogte van balkon, lancetten, galmgaten en wijzerplaten: uit foto's van 2010 en 2014.
- **Vensters en deuren**: plaats en maat geschat uit foto's van Reliwiki (2010, 2014) en Commons (2008). Dat geldt ook voor het maaswerkvenster.
- **Zuidgevels van schip en oostbeuk**: staan op geen enkele foto. De vensters zijn geschat naar de oostgevel.
- **Pastorie**: de vensters zijn geschat; de dakvormen komen uit de 3D BAG en het AHN.
- **Portaaltjes aan de torenvoet**: de hoogte (circa 3,5 m) is geschat uit foto's.

**Weggelaten:**

- de witte banden, de spekbanden en het maaswerk zelf; de wijzers;
- de windvaan met bol en kruis op de spits;
- de bollen op de pinakels, de dakgoten, de regenpijpen en de dakranden van de platte daken;
- de zonnepanelen en de lichtkoepels.

Al deze onderdelen zijn dunner dan 0,9 m of hebben minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe (verhouding 1,0000), ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (29 naar 28 gebouwen).
- De voet van het model ligt mediaan 0,66 m onder het PDOK-maaiveld (min 0,34, max 0,84).
- [Controle op de kaart](http://localhost:3000/kaart/52.29981/5.61661/200/1x1/0).

## Bronnen

- Reliwiki: <https://www.reliwiki.nl/index.php/Ermelo,_Stationsstraat_137_-_Immanu%C3%ABlkerk>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Ermelo-stationsstraat-185770.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/285527441>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000009908>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
