# Hersteld Hervormde Kerk (Opheusden)

De Dorpskerk, oorspronkelijk gewijd aan Johannes de Doper, staat aan de Hamsestraat 2a in Opheusden, gemeente Neder-Betuwe. Sinds 2007 kerkt hier de Hersteld Hervormde gemeente. Kerk en toren zijn rijksmonument (23660 en 23659).

Het is een laatgotische kerk met een driebeukig, pseudo-basilicaal schip en een dwarspand, gedateerd 1524, en een eenbeukig koor uit de 15e eeuw. In de hoek tussen het koor en de zuidarm staat een sacristie. In 1940 gingen de toren en het westelijk deel van het schip verloren. Bij de restauratie van 1949-1950 is het schip naar het westen verlengd en de toren herbouwd met een balustrade en een achtkante leien spits. Kerk en toren zijn twee BAG-panden.

## Bestanden

- `hersteld-hervormde-kerk-opheusden.glb`: één node `building:kerk`, meters, Y omhoog.
- `hersteld-hervormde-kerk-opheusden.json`: catalogusitem.
- `hersteld-hervormde-kerk-opheusden-1-1000.stl` en `hersteld-hervormde-kerk-opheusden-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt in de kruising op RD 171517,83, 438399,00, op het maaiveld op NAP +8,15. Volgens het AHN ligt het maaiveld rond de kerk vlak op NAP +8,1 tot 8,2. De catalogus heeft dertien `groundSamplePoints` op 0,7 m buiten de gevels en `groundOffsetMetres` -0,3.

De X-as loopt langs het schip van de westgevel naar het oosten: 11,0 graden linksom van RD-oost. Dat is de richting van de nokken van schip en koor in de 3D BAG en het AHN (11,01 en 10,98 graden). +Y wijst naar het noorden.

## Onderdelen

- **Schip**: één zadeldak over middenschip en zijbeuken. De nok ligt op NAP +23,81 (AHN 23,6 tot 23,8), de vlakken lopen onder 49 graden (3D BAG 1,138 en 1,154 per meter).
  - Zijbeuken van 16,4 m breed in totaal, goten op NAP +14,3 tot 14,5.
  - Het westdeel van 1950 is alleen het middenschip (7,65 m breed). De muren lopen daar door tot de goot op NAP +19,4, met een topgevel naar het westen.
  - Steunberen: drie langs de noordbeuk en twee langs de zuidbeuk. Schuine hoekberen staan op de noordwesthoek van de noordbeuk en op beide hoeken van de westgevel (tot NAP +19,0).
- **Dwarspand**: 7,5 m breed en 22,7 m lang, 2,8 graden scheef op het schip (de nok in de 3D BAG).
  - Zadeldak met de nok op NAP +23,72, goten op NAP +18,7 (53 graden).
  - Schilden van 60 graden aan beide koppen.
  - Schuine hoekberen op de noordkop, steunberen op de hoeken van de zuidkop.
- **Koor**: 9,2 m breed, met een driezijdige sluiting.
  - Zadeldak met de nok op NAP +20,45 en goten op NAP +15,0.
  - De sluiting heeft drie schilden van 62 tot 66 graden.
  - Steunberen op de hoeken van de sluiting en tegen de noordmuur.
- **Sacristie** in de hoek tussen koor en zuidarm: schilddak met een korte nok op NAP +17,55, goten op NAP +14,1.
- **Noordelijke aanbouw** tegen het koor: tentdak met de top op NAP +14,9, goten op NAP +11,4.
- **Toren (1950)**: vierkant, 7,86 m, in de zuidwesthoek van het schip.
  - Onderbouw tot een waterlijst op NAP +17,6. Daarboven staat de toren 0,3 m terug tot een fries: een kraag van 45 graden tot NAP +27,55.
  - Balustrade tot NAP +29,9, met een omgang op NAP +28,5 en hoekposten met een piramidedakje.
  - Achtkante leien spits tot NAP +44,5, met de vlakken naar de vier windstreken.
  - Vier wijzerplaatkapellen met een puntdakje op de voet van de spits.
  - Twee galmgaten per zijde en de ingang in de zuidgevel.
- **Vensters, deuren en galmgaten als blinde nissen** met een spitse top van 45 graden:
  - noordbeuk: vier vensters;
  - zuidbeuk: twee vensters, en de ingang met het blinde traceringsveld erboven;
  - westgevel: deur, hoog venster en een venster in de top, plus een hoog venster in de noordmuur van het westdeel;
  - dwarspand: een groot venster in elke kop;
  - koor: vijf vensters;
  - sacristie en aanbouw: deuren en vensters.

## Vervangen panden

Het model vervangt twee BAG-panden: `1740100000005709` (de kerk) en `1740100000005710` (de toren), beide met bouwjaar 1616 in de BAG. De buurpanden liggen minstens 2 m van de gevels en raken het model niet:

- `1740100000005762` ten oosten van het koor;
- `1740100000005696` ten noordwesten van de westgevel.

## Geschat en weggelaten

**Geschat:**

- de hoogte van de spitspunt (NAP +44,5): het AHN ziet NAP +43,95 op één pixel van 0,5 m;
- de wijzerplaatkapellen: aangenomen op alle vier de zijden, naar foto's van de zuid- en oostzijde;
- de terugsprong van de toren boven de waterlijst en de maten van de fries: uit de foto's;
- de vensters en de deur van de westgevel en de vensters van de noordbeuk: aangenomen, want er is geen foto van de west- en noordkant;
- de steunberen op de zuidkop van het dwarspand: uit de foto's;
- de plaats en maten van de overige vensters, deuren en galmgaten: afgemeten op de foto's van de zuid- en oostzijde.

**Weggelaten:**

- de openingen in de balustrade, het tracering in de vensters, de bollen op de hoekposten, de windhaan en het kruis op het koor: kleiner dan 0,9 m;
- de waterlijsten en afzaten van de steunberen: minder dan 0,3 m reliëf;
- de goten en de dakafdekkingen.

## Controle

- Eén gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook per doorsnede.
- Een 1:1000-export met en zonder landmarks: beide PDOK-panden verdwijnen (26 naar 24 gebouwen). De voet ligt mediaan 0,47 m onder het PDOK-maaiveld (min 0,35, max 0,55).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Dorpskerk_(Opheusden)>
- Reliwiki: <https://reliwiki.nl/index.php/Opheusden,_Hamsestraat_2a_-_Dorpskerk>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Opheusden>
- Rijksmonumentenregister: <https://monumentenregister.cultureelerfgoed.nl/monumenten/23660> en <https://monumentenregister.cultureelerfgoed.nl/monumenten/23659>
- Wikidata: <https://www.wikidata.org/wiki/Q2328790>
- OpenStreetMap: <https://www.openstreetmap.org/way/297901812>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000005709> en <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000005710>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
