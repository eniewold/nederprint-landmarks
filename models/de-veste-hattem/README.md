# De Veste (Hattem)

De Veste aan de Korte Kerkstraat 8 in Hattem is de kerk van de Christelijke Gereformeerde Kerk. De gemeente kerkt hier sinds 1960, in de voormalige Heemstraschool. De straat heette vroeger de Zaksteeg. Het gebouw werd in 1996 verbouwd en uitgebreid; een gedenksteen in de hal draagt die datum. In de BAG is het geheel één pand, met bouwjaar 1860. Het heeft geen monumentstatus.

Het gebouw bestaat uit drie delen:

- de lange, eenlaagse schoolzaal met een pannen zadeldak langs de Korte Kerkstraat;
- een lagere zuidvleugel met een zadeldak dwars daarop, langs het Van Allerhof;
- platte aanbouwen rond een binnenhofje met een grote boom.

## Bestanden

- `de-veste-hattem.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-veste-hattem.json`: catalogusitem.
- `de-veste-hattem-1-1000.stl` en `de-veste-hattem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt midden in de zaal, op RD 201436,82, 498675,89, op NAP +4,55. Het maaiveld langs de Korte Kerkstraat loopt af van NAP +4,9 bij de westgevel naar +4,5 bij de oostburen. Het hofje en het Van Allerhof liggen hoger, op NAP +4,95 tot +5,4 (AHN). De vlakke voet ligt 0,3 m onder de oorsprong en zit aan de zuidkant tot 0,9 m in het maaiveld. De catalogus heeft dertien `groundSamplePoints` op 0,6 tot 1,0 m buiten de gevels, en `groundOffsetMetres` -0,3.

De X-as loopt langs de nok naar het oosten: -10,74 graden in RD. Dat is de richting van de noordgevel in de BAG. De nokken in het AHN en de 3D BAG lopen er evenwijdig aan. +Y wijst naar het noorden.

## Onderdelen

- **Schoolzaal**: 21,65 m lang en 6,72 m breed (BAG). De oostgevel staat iets scheef, als brandmuur tegen de lagere buren.
  - Het zadeldak heeft de nok op NAP +13,4 (AHN 13,3 tot 13,4; 3D BAG 13,36 tot 13,46) en een helling van 1,06 (46,7 graden; 3D BAG 46,3 en 47,2 graden). De goot ligt daardoor op NAP +9,84.
  - Langs beide goten steekt het dak 0,3 m over, met een kraag van 45 graden eronder. De westgevel is een kale topgevel zonder overstek.
- **Noordgevel**: verdeeld in drie traveeën.
  - Op de noordwesthoek staat een hoekpijler van 0,9 m, die ook 0,3 m voor de westgevel uitsteekt. Tussen de traveeën staan twee lisenen van 0,8 m, en tegen de oostburen een eindpijler. Alle hebben 0,3 m reliëf.
  - Travee 1 heeft de dubbele deur met bovenlicht (1,8 m breed, tot NAP +7,75) en een hoog rechthoekig venster van 0,9 m.
  - Traveeën 2 en 3 hebben elk twee rondboogvensters van 1,0 m (NAP +5,8 tot +8,3) met een penant van 0,5 m ertussen.
- **Westgevel**: één rechthoekig venster van 0,8 m, net noordelijk van het midden en vlak onder de goothoogte.
- **Zuidvleugel**: 5,89 bij 8,92 m (BAG), langs het Van Allerhof en 0,7 m terug ten opzichte van de westgevel van de zaal.
  - Het zadeldak staat dwars op de zaal, met de nok op NAP +12,0 (AHN 11,9 tot 12,0; 3D BAG 11,97) en een helling van 1,2 (50 graden).
  - De goten liggen op NAP +8,64 (west) en +8,28 (oost), elk met 0,3 m overstek.
  - De vleugel heeft topgevels aan het zuideinde en boven de platte strook langs de zaal.
- **Platte aanbouwen** (1996): plat dak op NAP +8,1 (AHN 8,1; 3D BAG 7,95 tot 8,22). Ze bestaan uit:
  - de strook tussen zaal en zuidvleugel en langs de noordkant van het hofje;
  - het stuk oostelijk van de vleugel;
  - de oostvleugel tussen het hofje en de tuinen van de buren.

## Vervangen panden

- `0244100000006499`: zaal, zuidvleugel en platte aanbouwen.

In de controle-export verdwijnt het PDOK-pand (61 naar 60 gebouwen). De oostburen (Korte Kerkstraat 4 en 6) sluiten met een lagere nok aan op de oostgevel en blijven staan.

## Geschat en weggelaten

**Geschat:**

- Posities en maten van deur, vensters, lisenen en hoekpijler komen uit foto's van de noordgevel en de westgevel (Reliwiki, circa 2005 tot 2014). Ze zijn geschaald op de goot en de nok uit het AHN. De drie traveeën zijn even breed gemaakt.
- De hoogte van het platte dak van de oostvleugel komt uit de 3D BAG. Het AHN ziet daar vooral de kruin van de boom in het hofje.
- Van de zuidvleugel en de platte aanbouwen aan de hofzijde zijn geen foto's gevonden. Die gevels zijn daarom zonder vensters gemodelleerd.

**Weggelaten:**

- de plint van natuursteen, de muurankers, de dakgoten en regenpijpen, de windveren, het ventilatiekanaal op de platte strook, de dakrand van de platte daken en de boom in het hofje: dunner dan 0,9 m, minder dan 0,3 m reliëf, of geen bouwdeel.

## Controle

- Het model is één gesloten solid (genus 0).
- De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt.
- De voet ligt mediaan 0,55 m onder het PDOK-maaiveld (min 0,28, max 0,88). Het verschil komt doordat het hofje hoger ligt dan de straat.

## Bronnen

- Reliwiki (geschiedenis en foto's): <https://reliwiki.nl/index.php/Hattem,_Korte_Kerkstraat_8_-_De_Veste>
- OpenStreetMap: <https://www.openstreetmap.org/way/271811417>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000006499>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
