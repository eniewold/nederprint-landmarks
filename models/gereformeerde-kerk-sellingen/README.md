# Gereformeerde Kerk (Sellingen)

Voormalige gereformeerde kerk (PKN) aan de Dorpsstraat 11 in Sellingen (gemeente Westerwolde, Groningen), Reliwiki 01192, geen monumentstatus. De gemeente is in 1838 gesticht; deze zaalkerk zonder toren verving in 1911 de eerste kerk uit 1855 (de BAG noemt 1915). De voorgevel is later gewijzigd: hij is nu wit gepleisterd, met een drielichtvenster in de top en een plat entreeportaal met een crèmekleurige boeiboord. Op 12 december 2021 was de laatste kerkdienst; het gebouw (zaal De Hoeksteen) is te koop gezet en de BAG geeft de status "sloopvergunning verleend", maar op de actuele luchtfoto staat de kerk er nog. Het bakstenen schip staat onder een zadeldak van 45°, met lisenen en vensters met witte lateien. Achter het schip ligt een dwarsvleugel onder een steil zadeldak met topgevels. Aan de oostkant daarvoor staan een lessenaar en een platte aanbouw met de ingang van De Hoeksteen, aan de westkant een platte aanbouw. Alles hoort bij één BAG-pand en staat dus in het model.

Hoogtes (NAP):
- maaiveld +9,15 m (AHN-DTM 9,1 tot 9,25 voor en naast de kerk, 8,7 tot 8,9 erachter, en een verdiept erf van 7,9 tot 8,0 naast de oostelijke topgevel van de dwarsvleugel);
- goot van het schip +13,65 m, nok +18,65 m (AHN-DSM 18,5 tot 18,9, 3D BAG 18,69);
- nok van de dwarsvleugel +17,35 m, goot aan de noordkant +12,65 m;
- platte aanbouw oost +11,95 m, lessenaar tot +13,6 m, platte aanbouw west +11,35 m;
- entreeportaal +12,25 m.

- Oorsprong RD 273281,579 / 552543,004, midden in het schip, 11 m achter de voorgevel. De X-as wijst langs de nok van het schip naar de voorgevel (`xAxis` [0,23599, -0,971755], -76,35° vanaf oost, uit de BAG-zijgevels en de nok in het AHN-DSM). Het modelmaaiveld ligt op NAP +9,15 m. De voet ligt 1,2 m daaronder, zodat de oostelijke topgevel tot op het verdiepte erf reikt. `groundOffsetMetres` is -0,45 omdat het terrein naar achteren afloopt. De elf `groundSamplePoints` liggen 0,6 tot 1 m buiten de voorgevel, het portaal en de zijgevels van het schip (AHN-DTM 9,1 tot 9,25).
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 9,96 bij 22,5 m onder een zadeldak van 45°;
  - op de hoeken van de voorgevel lisenen van 0,7 m, 0,25 m uit beide gevelvlakken, met een afdekking van 45° als schouderstuk op de goot;
  - langs de zijgevels lisenen van 0,7 m in traveeën van 3,13 m, tot NAP +12,9 m met een versnijding van 45° terug in de muur (oost vier, west zes);
  - entreeportaal van 2,83 bij 7,5 m, plat, met een boeiboord van 0,85 m die 0,3 m uitsteekt boven een kraag van 45°;
  - dwarsvleugel van 6,97 bij 16,69 m onder een zadeldak van 50° (zuid) en 51° (noord) met topgevels;
  - platte aanbouw oost met daarachter een lessenaar van 27° tegen de dwarsvleugel;
  - platte aanbouw west achter het schip;
  - schoorsteen van 0,9 m in het vierkant op het oostdakvlak bij de aanbouw.
- Gevelreliëf als blinde nissen; vensters met een rechte latei hebben een bovenkant die onder 45° de muur in loopt:
  - schip: één venster van 1,2 m per travee, vijf in de oostgevel en zeven in de westgevel;
  - voorgevel: drielichtvenster van 2,5 m in de top;
  - portaal: dubbele deur links van het midden en een venster rechts;
  - platte aanbouw oost: verdiepte ingang van De Hoeksteen onder de boeiboord;
  - dwarsvleugel: twee vensters in de oostelijke topgevel.

Geschat uit foto's en aannames:
- de maten van het drielichtvenster, de deur en de vensters in de voorgevel en het portaal (foto's recht van voren, geschaald op de BAG-breedte en de AHN-hoogtes);
- het aantal en de plaats van de vensters en lisenen. De oostgevel komt van de foto's, de westgevel is gelijk aangenomen, doorlopend tot de dwarsvleugel;
- de plaats en hoogte van de schoorsteen;
- de vensters in de oostelijke topgevel van de dwarsvleugel. Van de dwarsvleugel, de westelijke aanbouw en de achterkant zijn geen foto's gevonden.

Weggelaten:
- de witte lateien, de plint en de dakgoten (minder dan 0,3 m reliëf), de ontluchtingspijpen op het dak en de smalle venstertjes in de voorgevel (smaller dan 0,3 m);
- de dakoverstekken van het schip: bij een dak van 45° is een overstek zonder steun dunner dan 0,15 m.

- Printbestanden: `gereformeerde-kerk-sellingen-1-100.stl` en `gereformeerde-kerk-sellingen-1-1000.stl`.
- BAG-pand: 0048100000003891 (schip, portaal, dwarsvleugel en aanbouwen).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (14 tegen 15 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren tot 0,72 m boven het modelmaaiveld (mediaan 0,53). Bij het verdiepte erf aan de oostkant ligt het tot 0,37 m eronder; daar loopt de voet van het model door.
- [Controle op de kaart](http://localhost:3000/kaart/52.94698/7.14709/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Sellingen,_Dorpsstraat_11_-_Gereformeerde_Kerk_(1911_-_2021)) (gegevens, geschiedenis en foto's van de voorkant en de oostgevel);
  - [foto op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:PKN-G-K_Gereformeerde-Kerk_Sellingen.jpg) (voorgevel en oostgevel);
  - [OpenStreetMap](https://www.openstreetmap.org/way/286772230);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0048100000003891);
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
