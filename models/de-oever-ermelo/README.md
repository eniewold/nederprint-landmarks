# De Oever (Ermelo)

De Oever staat aan de Van Beekweg 15 in Ermelo en is het kerkgebouw van de Nederlands Gereformeerde Kerk Ermelo-Harderwijk-Putten. Het werd in 1900 gebouwd als jeugdgebouw van de Hervormde Gemeente; de gevelsteen 'Jeugdgebouw der Ned. Herv. Gem.' met het jaartal 1900 zit nog in de voorgevel. Na gebruik door de Gereformeerde Gemeente en de Gereformeerde Kerk is het sinds 1983 kerk van de NGK, die het in 1976 kocht. In 2003–2004 is het grondig gerestaureerd: de kerkzaal werd groter en er kwam een vleugel aan de achterkant met een extra uitgang. Het gebouw is geen monument. In de BAG is het geheel één pand, met bouwjaar 1900.

## Bestanden

- `de-oever-ermelo.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-oever-ermelo.json`: catalogusitem.
- `de-oever-ermelo-1-1000.stl` en `de-oever-ermelo-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 171428,13, 479181,88, midden in de zaal, op het maaiveld op NAP +14,75. Volgens het AHN ligt het maaiveld rond de kerk op NAP +14,65 tot 14,8. De catalogus heeft elf `groundSamplePoints` op 0,7 m buiten de gevels en `groundOffsetMetres` -0,3. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de zuidoostgevel naar de voorgevel (noordoost): 26,48 graden in RD, gelijk aan de BAG-gevels en evenwijdig aan de nok in het AHN en de 3D BAG. +Y wijst naar het noordwesten.

## Onderdelen

- **Zaal**: 15,6 m lang en 9,1 m breed, onder een symmetrische gebroken kap (mansardekap) met tuitgevels op beide kopse kanten.
  - Goten op NAP +20,9 (3D BAG 20,8 tot 21,0).
  - Steil ondervlak van 57 graden tot de knik 1,4 m binnen de gevels op NAP +23,05 (3D BAG 23,1, AHN 22,9 tot 23,1).
  - Bovenvlak van 28 graden tot de nok op NAP +24,75 (AHN 24,45 tot 24,65, 3D BAG 24,7).
  - Overkragende gemetselde goten op beide langsgevels, als kraag van 0,25 m onder 45 graden.
- **Voorgevel** (noordoost, aan het pleintje), als blinde nissen:
  - een dubbele deur van 1,8 m met bovenlicht onder een segmentboog, tot 4,8 m;
  - twee kleine vensters van 1,05 m op 2,4 m uit de hoeken;
  - twee zoldervensters van 1,05 m in de gevelspits.
- **Zuidoostgevel van de zaal**: een klein venster bij de voorgevel en drie hoge vensters van 1,2 m (1,2 tot 4,4 m).
- **Platte uitbreiding**: één bouwlaag met het dak op NAP +18,65 (AHN en 3D BAG), achter de zaal en als strook langs de noordwestgevel, binnen de BAG-contour met de schuine erfgrens naar het buurpand van 2024. In de zuidoostgevel zit de ingang van 1,6 m met een bovenlicht.
- **Aanbouwtje** bij de noordhoek van de voorgevel, met een plat dak op NAP +17,3.

## Vervangen panden

- `0233100000014344`: zaal, platte uitbreiding en aanbouwtje.

Het buurpand van 2024 (`0233109900046357`) grenst aan de noordwestkant aan de uitbreiding. In de controle-export staat het los naast het model op zijn eigen hoogte.

## Geschat en weggelaten

**Geschat:**

- de plaats en maat van de deur, vensters en zoldervensters in de voorgevel: uit de frontale foto van 2016, geschaald op de gevelbreedte van 9,1 m.
- de plaats van de vensters in de zuidoostgevel en van de ingang van de uitbreiding: uit schuine foto's van 1983 en 2016.
- de goothoogte: de foto's geven circa 6,4 m boven het maaiveld, de 3D BAG en het AHN 6,1 tot 6,2 m. Gekozen is 6,15 m (NAP +20,9).

**Weggelaten:**

- de luifel boven de ingang van de uitbreiding, de dakrand van de uitbreiding, de muurankers, de speklagen, de gevelsteen, de regenpijpen en de dakraampjes: dunner dan 0,9 m of minder dan 0,3 m reliëf.
- vensters in de noordwestgevel van de zaal: deze gevel staat boven de uitbreiding en is op geen enkele foto te zien.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (44 naar 43 gebouwen).
- De voet van de kerk ligt mediaan 0,56 m onder het PDOK-maaiveld (min 0,34, max 0,90).
- [Controle op de kaart](http://localhost:3000/kaart/52.30035/5.62794/200/1x1/0).

## Bronnen

- Reliwiki: <https://www.reliwiki.nl/index.php/Ermelo,_van_Beekweg_15_-_Jeugdgebouw>
- OpenStreetMap: <https://www.openstreetmap.org/way/285521492>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000014344>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
