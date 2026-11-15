# Nieuwe Sint-Salviuskerk (Limbricht)

Rooms-katholieke parochiekerk van Limbricht (gemeente Sittard-Geleen, Limburg), Burgemeester Connenplein 2. Gebouwd in 1922-1923 naar ontwerp van Jos. Cuypers en Pierre Cuypers jr. als vervanger van de oude Sint-Salviuskerk, die bleef staan. Een neoromaanse driebeukige basiliek in onregelmatige blokken Nivelsteiner zandsteen, met een vierkante toren onder een tentdak naast de voorgevel, een negenzijdige apsis en een achtzijdige doopkapel. Geen rijksmonument.

Hoogtes (NAP):
- maaiveld rond de kerk +44,3 tot +44,7 m (AHN-DTM, vlak); modelmaaiveld +44,5 m;
- toren: goot +71,2 m, top van het tentdak +79,2 m (zonder bol en haan);
- schip: goten +55,82 m, nok +62,96 m, dakhelling 50,6°;
- zijbeuken: goten +50,6 m, nokken van de dwarse zadeldaken +52,75 m (34°);
- voorbouw +49,4 m aan de voorgevel tot +51,8 m tegen het schip; ingangsportaal: goten +49,4 m, nok +52,7 m;
- doopkapel: goot +48,3 m, top +51,75 m;
- apsis: goot +54,0 m, top +60,6 m; klokkentorentje: goot +64,3 m, nok +66,1 m; schoorsteen +61,5 m;
- sacristieën: plat dak +49,05 m.

- Oorsprong RD 186711,6 / 335976,63, onder de nok van het schip. De X-as wijst langs de nok van de toren naar de apsis (`xAxis` [0,71325, -0,700909], -44,5° ten opzichte van de RD-x-as; uit de 3D BAG-dakvlakken van het schip en de BAG-gevels), Y naar het noordoosten. Het modelmaaiveld ligt op NAP +44,5 m.
- `groundOffsetMetres` -0,2 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de toren, het portaal, de doopkapel, beide zijbeuken, de apsis en de sacristieën.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - toren van 6,0 bij 6,56 m met een kroonlijst onder de goot, een baksteenband onder de klokkenverdieping en een tentdak;
  - lage voorbouw over de breedte van schip en noordbeuk onder een lessenaarsdak, met een steil ingangsportaal onder een zadeldak;
  - achtzijdige doopkapel in de noordhoek van de voorgevel onder een achtzijdig spits dak met lijst;
  - schip van 11,7 m breed met lichtbeuk onder een zadeldak met kroonlijsten op een kraag van 45°;
  - zijbeuken met zes traveeën van 6,25 m, elk onder een dwars zadeldak (een rij topgevels aan beide kanten), steunberen op de traveegrenzen; de eerste travee aan de zuidwestkant heeft een lessenaarsdak dat tegen de toren oploopt;
  - stenen klokkentorentje met zadeldak op de oostgevel en een schoorsteen aan de zuidwestkant daarvan;
  - negenzijdige apsis (negen zijden van een dertienhoek, straal 4,5 m) met lijst en spits dak;
  - twee sacristieën met plat dak en dakrandlijst aan beide kanten van de apsis.
- Gevelreliëf als blinde nissen van 0,25 tot 0,45 m diep (plafond onder 45°):
  - zijbeuken: twee rondboogvensters per travee; lichtbeuk: drie rondboogvensters per travee aan beide kanten;
  - westgevel van het schip: drie hoge rondboogvensters en twee kleine vensters in de top;
  - portaal: grote rondboogdeur; voorbouw: een venster aan elke kant;
  - toren: rondboogdeur in de westgevel, vier galmgaten op elke zijde, smalle vensters in de west- en zuidgevel;
  - apsis: zeven rondboogvensters; klokkentorentje: galmgaten; doopkapel: drie smalle vensters; sacristieën: rechthoekige vensters.

Geschat uit foto's en aannames:
- de hoogte van de baksteenband en de galmgaten van de toren, de vensters en deuren: van foto's van het westen, zuidwesten en zuidoosten, geschaald op de AHN-hoogtes;
- de top van het tentdak: uit de AHN-DSM (+78,5 op een halve meter van de top) en de hellingen in de 3D BAG;
- de vorm van de doopkapel (achtzijdig volgens de beschrijving, rond in de BAG) en de apsis (dertienhoek op de BAG-hoekpunten);
- maat en plaats van het klokkentorentje en de schoorsteen: uit pieken in de AHN-DSM en foto's.

Weggelaten:
- bol, haan en kruizen, de wijzerplaten, het kruis op de westgevel, het kleine portaaltje in de eerste zuidwestelijke travee (0,35 m uitsprong) en de kleine vensters in de topgevels van de zijbeuken (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- het Heilig Hartbeeld met Mariakapel en de keermuurtjes van het plein (geen deel van het gebouw).

- Printbestanden: `nieuwe-sint-salviuskerk-limbricht-1-1000.stl` en `nieuwe-sint-salviuskerk-limbricht-1-100.stl`.
- BAG-pand: 1883100000024888 (de hele kerk in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (32 tegen 33 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had wel de topgevels van de zijbeuken, maar geen tentdak met kroonlijst op de toren, geen spits apsisdak, klokkentorentje, doopkapel, portaal, steunberen of gevelreliëf;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,80 m boven de voet (min 0,49, max 1,13).
- [Controle op de kaart](http://localhost:3000/kaart/51.01252/5.83907/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Nieuwe_Sint-Salviuskerk): bouwjaar, architecten, materiaal en opbouw;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Salviuskerk_(Limbricht)), van het westen, zuidwesten en zuidoosten, en de RCE-opnamen;
  - [OpenStreetMap](https://www.openstreetmap.org/way/282449190);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000024888): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
