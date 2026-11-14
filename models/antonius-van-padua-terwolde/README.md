# Antonius van Padua (Terwolde)

De rooms-katholieke Sint-Antoniuskerk staat aan de Kerkstraat 32 in De Vecht, woonplaats Terwolde, gemeente Voorst. H. Kroes ontwierp haar als driebeukige, kruisvormige pseudobasiliek in late neogotiek. De eerste steen werd op 14 juli 1920 gelegd en de kerk werd in 1921 ingewijd. De BAG noemt 1923 als bouwjaar. De kerk is gemeentelijk monument en is sinds 11 februari 2015 aan de eredienst onttrokken. Rechts naast de voorgevel staat een vierkante toren met een tentdak.

## Bestanden

- `antonius-van-padua-terwolde.glb`: één node `building:kerk`, meters, Y omhoog.
- `antonius-van-padua-terwolde.json`: catalogusitem.
- `antonius-van-padua-terwolde-1-1000.stl` en `antonius-van-padua-terwolde-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op de as van het schip, 14,45 m achter de voorgevel, op RD 199317,5, 474644,0. Hoogtes gelden boven NAP +4,80; volgens het AHN ligt het maaiveld rondom op NAP +4,78 tot +5,12. De voet loopt 0,3 m onder de oorsprong door en `groundOffsetMetres` is -0,3. De twaalf `groundSamplePoints` liggen 0,5 tot 1 m buiten de gevels:

- drie voor de voorgevel;
- drie langs de westkant;
- drie langs de oostkant;
- twee bij de sacristie en het koor;
- één achter de koorsluiting.

De X-as loopt langs de as van het schip: 2 graden rechtsom van RD-noord, de richting van de BAG-gevels en van de nok in het AHN. +X wijst van de voorgevel (zuid) naar het koor (noord), +Y naar het westen.

## Onderdelen

- **Schip**: van de voorgevel tot 12,3 m achter de oorsprong. De muren staan op -4,3 en 4,5 m van de as.
- **Schipdak**: één zadeldak met helling 1,42 (54,8 graden; 3D BAG 53,8 tot 54,8 graden, AHN 1,4 per m). De nok ligt op NAP +18,15 (AHN 18,1, 3D BAG 18,18) en de goot op +11,9.
- **Zijbeuken**: elke zijbeuk heeft drie dwarse zadeldakjes, één per travee. Ze zijn 4 m breed, met de nok op NAP +11,55 en dalen op +8,7 (AHN). De buitenmuur staat op 5,85 m (oost) en 6,0 m (west). De travee naast het dwarsschip springt aan beide kanten uit tot 7,3 m. In elke kopgevel zit een spitsboognis.
- **Dwarsschip**: van 0,5 tot 9,2 m (3D BAG) en 16,75 m lang. De nok ligt op NAP +15,65 en de helling is 1,37 (53,9 graden). In elke kopgevel zit een groot spitsboogvenster als nis.
- **Koor**: versmald tot 7 m breed, met een driezijdige sluiting tot 16,45 m (BAG). De nok ligt op NAP +16,9 (AHN) en de schilden hebben helling 1,45. Op de vier hoeken van de sluiting staan steunberen; in elk sluitingsvlak zit een lancetnis.
- **Toren**: 3,6 bij 3,6 m, rechts naast de voorgevel en daarin opgenomen (AHN). De kroonlijst ligt op NAP +22,1 en steekt 0,2 m uit op een kraag. Het vierzijdige tentdak loopt tot NAP +28,7. In de toren zitten:
  - een hoog smal venster in de voorkant;
  - twee galmgaten per zijde;
  - een ruitvormige wijzerplaat per zijde.
- **Voorgevel**: een portaalnis van 2,4 m breed (BAG: 0,45 m terugliggend) met twee smalle vensters ernaast, en het grote spitsboogvenster met roos.
- **Sacristie**: in de noordoosthoek, 5,7 bij 5,8 m. De goot ligt op NAP +9,25 en het tentdak loopt tot +13,35 (3D BAG). De sacristie is via een platte verbinding op +11,35 aan het dwarsschip gekoppeld.
- **Aanbouwen**:
  - een lage platte aanbouw tegen de oostbeuk tussen toren en dwarsschip, op NAP +7,65 (3D BAG 7,67);
  - een plat portaal in de zuidwesthoek van het dwarsschip, op +7,25;
  - een lessenaarsdak tegen de westkant van het koor, van +11,35 naar +9,75 (3D BAG 29,7 graden).

## Vervangen panden

- `0285100000107400`: de kerk met de toren, de sacristie en de aanbouwen.

De pastorie ernaast (`0285100000107399`) is een eigen pand en blijft als PDOK-reconstructie staan. In de controle-export heeft die een normale hoogte naast het model.

## Geschat en weggelaten

**Geschat:**

- De top van het tentdak (NAP +28,7). Het AHN meet 23,1 m boven het maaiveld op 0,25 m van de top; de top is doorgetrokken met de gemeten helling van ongeveer 3,7 per m. Volgens de foto's is de spits ongeveer 1,8 keer zo hoog als de toren breed is.
- De maten en hoogtes van alle nissen (vensters, portaal, galmgaten en wijzerplaten). Ze komen uit de foto's van Reliwiki en Archimon, geschaald op de gevelbreedte en de goot.
- De steunberen van de koorsluiting. Hun plaats komt uit de BAG-nokjes, hun hoogte is geschat.
- De vensters in de noordelijke vlakken. Daar zijn geen foto's van.

**PDOK:** de PDOK-reconstructie en de 3D BAG hebben geen toren. Het AHN en alle foto's tonen hem wel.

**Weggelaten:**

- het kruis op de toren en het kruisje op de koornok: dunner dan 0,9 m;
- de kleine vensters in de zijbeukmuren: kleiner dan 0,9 m;
- de daklijsten, de waterlijsten en de afdekking van de topgevels: minder dan 0,3 m reliëf;
- de kerkhofmuur en het hek: geen deel van het pand.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (18 naar 17 gebouwen).
- Het PDOK-maaiveld ligt binnen de muren mediaan 0,49 m boven de voet (min 0,33, max 0,61).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Terwolde,_Kerkstraat_32_-_Antonius_van_Padua_(1921_-_2015)>
- Archimon (gemeente Voorst): <https://www.archimon.nl/gelderland/voorst.html>
- OpenStreetMap: <https://www.openstreetmap.org/way/268960037>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000107400>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
