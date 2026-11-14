# Gasthuiskerk (Hattem)

De Gasthuiskerk staat aan de Achterstraat 9 in Hattem, tussen de Achterstraat en de Gasthuissteeg. Ze werd in 1899 in gebruik genomen als de nieuwe, veel grotere Gereformeerde Kerk. Volgens Reliwiki verving ze toen de kerk uit 1839 aan de Achterstraat. Nu is ze in gebruik bij de Nederlandse Gereformeerde Kerken (OSM). Het gebouw heeft geen monumentstatus.

Het is een brede zaalkerk van baksteen onder een steil zadeldak, met de nok haaks op de Achterstraat. Beide kopse kanten hebben een topgevel met een middenrisaliet. Daarin zitten een grote rondboog met twee hoge rondboogvensters en een roosvenster, en een smalle middenpijler die boven de nok uitsteekt. De zijtraveeën hebben elk een hoog rondboogvenster.

- **Aan de Achterstraat** eindigen de zijtraveeën in lage schouders met klauwstukken.
- **Aan de Gasthuissteeg** is de gevel een eenvoudige tuitgevel met pilasters langs het risaliet en een schoorsteenachtige pijler op de top.

Aan de westkant staat een later zalencentrum van twee lagen. Het heeft de ingang met een luifel aan de Achterstraat en een rondom lopend steil dak om een verdiept plat dak. In de BAG is het geheel één pand, met bouwjaar 1899.

## Bestanden

- `gasthuiskerk-hattem.glb`: één node `building:kerk`, meters, Y omhoog.
- `gasthuiskerk-hattem.json`: catalogusitem.
- `gasthuiskerk-hattem-1-1000.stl` en `gasthuiskerk-hattem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 201318,73, 498805,00, op de nok halverwege de kerkzaal, op NAP +5,7. Volgens het AHN ligt het maaiveld op NAP +5,7 tot +6,05 langs de Achterstraat (het laagst aan de oostkant) en op +6,4 tot +6,7 in de Gasthuissteeg. NAP +5,7 is het laagste van de elf `groundSamplePoints`, die 0,6 tot 1,1 m buiten de gevels liggen: langs de Achterstraat, in de Gasthuissteeg en in het steegje ten westen van het zalencentrum. De voet loopt door tot NAP +5,3. `groundOffsetMetres` is -0,3.

De X-as loopt langs de goten naar het oosten: -1,16 graden in RD. Daarmee loopt de nok in het AHN 1,16 graden rechtsom van het noorden; de BAG-zuidgevel staat op -1,2 graden. +Y wijst naar het noorden, langs de nok. De BAG-contour is niet helemaal rechthoekig. Het model volgt die contour, zodat de oostgevel en de westgevel van het zalencentrum een of twee graden van de as afwijken.

## Onderdelen

- **Kerkzaal**: 18,9 bij 19,8 m (BAG). Het zadeldak heeft de nok op NAP +25,62 (AHN 25,5 tot 25,6, 3D BAG 25,60 tot 25,62) en een helling van 1,074, ofwel 47 graden (AHN-vlakken 1,080 en 1,068, 3D BAG 47,0 en 46,9 graden). De goot ligt op NAP +15,5. Er is geen overstek: de oostgoot ligt tegen het platte dak van het buurpand (NAP +16,2).
- **Gevel aan de Achterstraat**:
  - De zijtraveeën lopen als borstwering door tot NAP +17,3, met een klauwstuk van 0,9 m (schuin naar binnen) op de buitenhoek. De hoekpijler aan de oostkant loopt tot NAP +17,6.
  - Het risaliet (9,85 m breed, 0,32 m voor de traveeën; BAG) heeft hoekpilasters tot NAP +21,4 en een gevelrand 0,4 m boven het dak.
  - De middenpijler van 1,8 m loopt tot NAP +25,9, met een puntig dakje tot NAP +26,45 (AHN-piek 26,45).
- **Gevel aan de Gasthuissteeg**: een tuitgevel van 0,5 m die 0,4 m boven het dak uitsteekt. Pilasters van 0,9 m staan 0,3 m voor de gevel langs het risaliet. Op de top staat een pijler van 1,5 m tot NAP +26,17 (AHN-piek 26,0 tot 26,2 over 1,5 m).
- **Zalencentrum**: 12,5 bij 19,8 m (BAG), met muren tot NAP +13,8.
  - Een rondom lopend dak van 60 graden (3D BAG 57 tot 60,5 graden) loopt van de west-, noord- en zuidgevel op tot een nok op NAP +16,45 (AHN 16,3 tot 16,45). Aan de binnenkant daalt het onder 58 graden naar het verdiepte platte dak op NAP +13,88 (AHN 13,85 tot 13,92). De contour van dat platte vlak komt uit de 3D BAG.
  - Aan de oostkant loopt het platte dak door tot de westmuur van de zaal.
  - Boven de ingang aan de Achterstraat zit een luifel van 0,9 m diep, met de bovenkant op NAP +9,7 en een onderkant van 45 graden.
- **Vensters en deuren** (blinde nissen van 0,3 m of dieper):
  - Achterstraat: in het risaliet een rondboog van 6,2 m (0,3 m diep, NAP +6,6 tot +19,2). Daarin zitten twee rondboogvensters van 1,4 m (NAP +7,0 tot +15,6) en een roosvenster van 2,0 m op NAP +17,3. In elke zijtravee zit een rondboogvenster van 1,9 m (NAP +7,2 tot +16,3).
  - Gasthuissteeg: dezelfde indeling, met de vensters vanaf NAP +7,6.
  - Zalencentrum, kant Achterstraat: een band van zeven vensters van 1,1 m op de verdieping (NAP +10,3 tot +12,9) en de ingang van 3,2 m onder de luifel.

## Vervangen panden

- `0244100000006064`: kerkzaal en zalencentrum.

Het buurpand aan de oostkant (`0244100000006165`, plat dak op NAP +16,2) is een ander gebouw en blijft staan. De buurpanden rondom staan in de 3D BAG op hun AHN-hoogte (13,9 tot 17,1 m). In de controle-export steekt geen van die panden boven het model uit.

## Geschat en weggelaten

**Geschat:**

- De maten van de rondboog, de vensters, het roosvenster, de vensterband en de ingang komen uit twee foto's: een schuine foto van de gevel aan de Achterstraat en een verre foto van de gevel aan de Gasthuissteeg. Ze zijn geschaald op de goot en de nok uit het AHN.
- De hoogte van de schouders en klauwstukken aan de Achterstraat komt uit de foto en de AHN-randrij (15 tot 17,6 m boven de traveeën).
- De gevel aan de Gasthuissteeg heeft dezelfde vensterindeling gekregen als die aan de Achterstraat. De luifel is geschat op 0,9 m diep en 5,7 m breed.

**Weggelaten:**

- het smeedijzeren ornament op de noordelijke middenpijler, de dakramen en ventilatiekappen op het zadeldak, de zonnepanelen op het platte dak, de regenpijpen en de vlaggenmast: dunner dan 0,9 m of minder dan 0,3 m hoog.
- vensters in de westgevel van het zalencentrum, in de oostgevel van de zaal (boven het buurpand) en in de zuidgevel van het zalencentrum: daarvan zijn geen foto's gevonden.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- In een 1:1000-export met en zonder landmarks verdwijnt het PDOK-pand (76 naar 75 gebouwen).
- Het PDOK-maaiveld binnen de muren ligt ten opzichte van de voet mediaan 0,83 m hoger (min 0,26, max 1,26). De voet zit dus overal in het terrein; het diepst aan de hogere Gasthuissteeg.

## Bronnen

- OpenStreetMap: <https://www.openstreetmap.org/way/271811361>
- Reliwiki (de voorganger aan de Achterstraat): <https://reliwiki.nl/index.php/Hattem,_Achterstraat_tpv_11_-_Gereformeerde_Kerk_(1839_-_1899)>
- Foto's: <https://commons.wikimedia.org/wiki/File:GasthuiskerkHattem2023-1.jpg> en <https://commons.wikimedia.org/wiki/File:Hattem_Gasthuissteeg_seen_from_the_east.jpg>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000006064>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- Luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
