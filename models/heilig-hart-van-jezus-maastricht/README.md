# Heilig Hart van Jezuskerk Oud-Caberg (Maastricht)

Rooms-katholieke parochiekerk van Oud-Caberg (Maastricht), Van Akenweg 63. J. Kayser bouwde in 1876-1877 een kleine eenbeukige neogotische kerk, waarvan het schip over is. Rond 1900 kwam er een toren van W. Sprenger in plaats van de dakruiter, en in 1936-1937 verving A.J.N. Boosten het koor door een groot, breed oostdeel in gele baksteen. De kerk is geen rijksmonument. Dit is niet de Koepelkerk (ook Heilig Hart van Jezuskerk) in Maastricht-Oost.

Hoogtes (NAP):
- maaiveld rond de kerk +63,9 tot +64,3 m (AHN-DTM, vlak); modelmaaiveld +64,0 m;
- toren: goot +83,0 m, top van de spits +91,3 m (zonder kruis);
- voorbouw naast de toren: goten +71,2 en +71,3 m, lessenaarsdaken van 46 tot 47° tegen de toren;
- oud schip: goten +73,2 en +73,4 m, nok +78,9 m (48,6 en 49,5°);
- oostdeel: nok +80,6 m, middendeel 48°, zijbeuken 34° met goten +70,0 en +69,7 m;
- dwarsdak aan de noordwestkant: goten +70,2 m, nok +75,0 m (60°);
- lage aanbouwen: zuidwest +68,0 tot +70,0 m, okselaanbouwen +67,3 tot +69,0 m.

- Oorsprong RD 174748,70 / 319483,03, op de nok waar het oude schip tegen het oostdeel stoot. De X-as wijst langs de nok van de toren (noordoost) naar de zuidwestgevel (`xAxis` [-0,629386, -0,777093], -129° ten opzichte van de RD-x-as; de nokken van schip en oostdeel liggen in de 3D BAG en het AHN-DSM op één lijn), Y naar het zuidoosten. Het modelmaaiveld ligt op NAP +64,0 m.
- `groundOffsetMetres` -0,3 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de voorgevel, beide langsgevels, het dwarsdak en de zuidwestgevel.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - toren van 5,3 bij 4,7 m die 0,6 m voor de voorgevel uitspringt, met steunberen op de voorhoeken, een kroonlijst onder de goot en een achtzijdige spits op een uitlopende voet;
  - lage voorbouw over de breedte van het schip aan weerszijden van de toren onder lessenaarsdaken (samen de brede topgevel van de voorgevel), met hoeksteunberen;
  - oud schip van 9,8 m breed met vier traveeën, steunberen, kroonlijsten en een dakkapelletje aan elke kant van de eerste travee;
  - oostdeel van 21,8 m breed: hoog middendeel onder een zadeldak van 48° dat knikt naar lage zijbeuken van 34°, met kroonlijsten;
  - steil dwarsdak aan de noordwestkant boven drie hoge vensters, met een steunbeer op de hoek met de zijbeuk;
  - lage aanbouw met een flauw lessenaarsdak aan de zuidoostkant van het oostdeel;
  - portaal (noordwest) en berging (zuidoost) met lessenaarsdaken in de oksels tussen schip en oostdeel.
- Gevelreliëf als blinde nissen van 0,3 tot 0,45 m diep (plafond onder 45°):
  - toren: spitsboogportaal, beeldnis, roosvenster en een lancet in de voorgevel, twee galmgaten op elke zijde, lancetten in de zijgevels;
  - voorbouw: een laag en een hoog lancetvenster aan elke kant van de toren en één in elke zijgevel;
  - oud schip: per travee een hoog spitsboogvenster;
  - oostdeel: vijf spitsboogvensters in elke zijbeukmuur, drie hoge in de dwarsgevel, drie in de zuidwestgevel, een oculus in de kopgevels van de zijbeuken, rechte vensters in de aanbouw en een spitsboogdeur in het portaal.

Geschat uit foto's en aannames:
- de top van de spits: uit het AHN-DSM (+90,4 op een halve meter van de top); de vorm (achtzijdig op een uitlopende vierkante voet) van foto's;
- de vensters, nissen, deuren en steunberen: van foto's van het noordoosten, noordwesten en westen, geschaald op de AHN-hoogtes;
- de dakkapelletjes: van foto's, niet in het AHN;
- de vensters in de zuidwestgevel en de zuidoostgevel van het oostdeel: geen goede foto, aangenomen naar de noordwestkant.

Weggelaten:
- het kruis op de spits, de wijzerplaat en het boogfries onder de torengoot, de pinakels op de hoeken van de voorgevel, de traptreden voor de kerk en het maaswerk (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de pastorie naast de toren (eigen BAG-pand, blijft als PDOK-pand staan).

- Printbestanden: `heilig-hart-van-jezus-maastricht-1-1000.stl` en `heilig-hart-van-jezus-maastricht-1-100.stl`.
- BAG-pand: 0935100000009660 (de hele kerk in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant niets bij (minder dan 3 % in volume en doorsneden);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (10 tegen 11 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had het hoofdvolume met een dunne torenspits, maar geen lessenaarsdaken naast de toren, kroonlijst, spits op een voet, steunberen, dakkapellen, geknikt dak van het oostdeel, steil dwarsdak of gevelreliëf;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,56 m boven de voet (min 0,34, max 0,93).
- [Controle op de kaart](http://localhost:3000/kaart/50.86482/5.66769/200/1x1/0).
- Bronnen:
  - [archimon.nl](https://archimon.nl/limburg/maastricht2.html): bouwjaren, architecten en bouwgeschiedenis;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Heilig_Hart_van_Jezuskerk_(Maastricht)), van het noordoosten, noordwesten en westen, en een RCE-opname van het zuidoosten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/275792652);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000009660): dakvlakken, hellingen, nokken en goten;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
