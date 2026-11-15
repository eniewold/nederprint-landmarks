# Andreaskerk (Westeremden)

Romanogotische kerk op de wierde van Westeremden (gemeente Eemsdelta), rijksmonument 34513. De kerk is gebouwd na een brand in 1238 en in 1259 ingewijd. Ze is het restant van een kruiskerk: het dwarsschip is in de 15e eeuw afgebroken, en in de zuidgevel staat nog de dichtgezette spitsboog ervan. Het eenbeukige schip en het rechtgesloten koor staan onder één zadeldak. De zadeldaktoren van 33 m is in 1808 gesloopt. Daarvoor kwam een dakruiter op de westgevel, en de westgevel is toen opnieuw opgetrokken.

Hoogtes (NAP):
- maaiveld +5,45 m (AHN-DTM: west 5,5 m, zuid 5,6 tot 5,7 m, noord 5,4 tot 5,5 m, oost 5,3 tot 5,4 m);
- muur tot +13,1 m, waar het dakvlak de gevel snijdt (3D BAG-goot 12,85 tot 13,3 m), bakgoot tot +13,3 m;
- nok +20,0 m (AHN 19,96 tot 20,0 m over de hele lengte; 3D BAG 20,0 tot 20,05 m);
- dakruiter: voet tot +21,6 m, kroonlijst tot +21,9 m, klokvormige spitsvoet tot +23,0 m, spits tot +28,6 m (AHN 28,4 m in het raster van 0,5 m), windvaan tot +30,0 m.

- Oorsprong RD 243199,89 / 596053,88, het midden van het BAG-pand (28,6 bij 10,8 m). De X-as wijst langs de nok naar het oosten (`xAxis` [0,975917, 0,218143], 12,6° vanaf oost). Dat komt uit de BAG-langsgevels (12,2° en 13,1°) en de dakvlakken in de 3D BAG (12,5° tot 12,7°). De dakruiter staat naar -X. Het modelmaaiveld ligt op NAP +5,45 m en de voet 0,45 m daaronder.
- De veertien `groundSamplePoints` liggen 0,75 m buiten de langsgevels en 0,75 m voor beide topgevels. Ze liggen op de vlakke top van de wierde, zodat het model niet naar de wierdevoet zakt.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip en koor van 28,6 bij 10,8 m onder één zadeldak van 52° (1,28 per m), met de nok midden boven de gevels;
  - bakgoten langs beide langsgevels, 0,35 m uit de muur, met een onderkant van 45°;
  - topgevels van 0,7 m dik die 0,3 m boven het dak uitsteken;
  - een portaal voor de ingang in de noordgevel: 2,3 m breed, 0,3 m uit de muur, met een kop van 45°;
  - een lisene van 0,9 m in de noordgevel, ten westen van het middelste venster;
  - de dakruiter direct achter de westgevel: een vierkante voet van 3,0 m, een kroonlijst van 3,4 m met een onderkant van 45°, een klokvormige spitsvoet, een vierkante naaldspits en een windvaan als dunne naald.
- Gevelreliëf als blinde nissen van 0,3 tot 0,7 m diep. Rondbogen hebben een punt onder 45°, spitsbogen schouders op 1,5 keer de halve breedte; de plafonds lopen onder 45° de muur in:
  - langsgevels: drie spitsboogvensters per kant, tegenover elkaar, en hooggeplaatste dichtgezette romaanse vensters (één in het zuiden, twee in het noorden);
  - zuidgevel: de dichtgezette dwarsschipboog van 4,0 m breed (0,3 m diep), met het middelste venster en een laag spitsboognisje daarin, en twee hoge blinde panelen bij de oosthoek;
  - noordgevel: twee blinde panelen naast het oostelijke venster en de rondboogdeur in het portaal;
  - westgevel: een rondboogdeur van 1,5 m, twee rondboogvensters van 0,9 m en een galmgat hoog in de top;
  - oostgevel: zes rondboognissen in de onderste rij en zeven getrapte rondboognissen in de top;
  - dakruiter: twee rondboog-galmgaten van 0,55 m aan de zuid-, noord- en oostkant.

Geschat uit foto's en aannames:
- de verhoudingen van de dakruiter: de kroonlijst, de hoogte en breedte van de klokvormige spitsvoet en de galmgaten. Ze komen van foto's vanuit het zuidwesten en zijn geschaald op de AHN-hoogtes. De spitstop is 0,2 m boven het AHN-maximum gezet, en de windvaan staat er als naald tot NAP +30,0 m;
- de wanden staan symmetrisch op v ±5,4 m. Het AHN legt de nok 0,09 m ten noorden van het midden; dat is niet overgenomen;
- de plaats en maten van vensters, deuren en nissen. Ze komen van perspectiefgecorrigeerde foto's van de zuidgevel (RCE), de noordgevel (RCE, vóór de restauratie), de oostgevel (RCE, na de restauratie) en de westgevel. De vensters in de noord- en zuidgevel vallen tot op 0,15 m tegenover elkaar. De dwarsschipboog is een ondiepe nis van 0,3 m; in werkelijkheid ligt het metselwerk vrijwel vlak;
- de nissen in de oostgevel zijn regelmatig verdeeld; in werkelijkheid zijn ze ongelijk breed en hebben ze colonnetten en driehoekige spaarvelden.

Weggelaten:
- de wijzerplaten van het uurwerk, de muurankers, de regenpijpen, de klossen onder de goot en de spaarvelden in de oostgevel (minder dan 0,9 m of minder dan 0,3 m reliëf);
- de schoorsteen op het noorddakvlak: die staat op de foto's van rond 1920, maar niet op recente foto's, en is ook niet in het AHN te zien;
- de grafzerken en hekken rond de kerk (geen gebouw).

- Printbestanden: `andreaskerk-westeremden-1-100.stl` en `andreaskerk-westeremden-1-1000.stl`.
- BAG-pand: 0024100000148019 (schip, koor en dakruiter).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding 1,0000), ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (8 tegen 9 PDOK-gebouwen in de uitsnede). De andere panden staan meer dan 30 m verderop;
  - het PDOK-maaiveld ligt binnen de muren 0,35 tot 0,73 m boven de voet (mediaan 0,46).
- [Controle op de kaart](http://localhost:3000/kaart/53.34359/6.71150/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Andreaskerk_(Westeremden)): bouwgeschiedenis, maten, dakruiter, vensters en de oostgevel;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Andreaskerk,_Westeremden), waaronder de RCE-opnamen van alle vier de kanten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/50984620);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148019);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
