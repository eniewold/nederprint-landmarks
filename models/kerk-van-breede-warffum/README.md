# Kerk van Breede (Warffum)

Middeleeuwse zaalkerk in Breede bij Warffum (gemeente Het Hogeland), rijksmonument 38271. Sinds 1992 is de kerk van de Stichting Oude Groninger Kerken. Het schip en het rechtgesloten koor zijn in romanogotische stijl gebouwd, ergens tussen 1150 en 1400, en staan onder één zadeldak. In 1849 en 1850 is de kerk gepleisterd en gewit. Een toren is er niet meer: de vrijstaande toren is na 1600 afgebroken. Op de westgevel staat een dakruiter. Die is in 1723 vernieuwd en kreeg in 1803 een uurwerk.

Hoogtes (NAP):
- maaiveld +2,45 m (AHN-DTM: zuid- en westkant 2,4 tot 2,5 m, noordkant 2,6 tot 2,7 m, oostkant 2,3 tot 2,5 m);
- muur tot +7,74 m, bakgoot tot +8,3 m (AHN aan de noordkant 8,33 tot 8,41);
- nok +14,3 m (AHN 14,2 tot 14,3; 3D BAG 14,37);
- dakruiter: voet tot +15,15 m, klokkenkamer tot +16,95 m, koepel tot +18,75 m, makelaar tot +20,3 m (AHN: koepel 17,3 tot 17,6, knop 18,8).

- Oorsprong RD 231505,742 / 600507,152, het midden van het BAG-pand (16,26 bij 8,52 m). De X-as wijst langs de nok naar het oosten (`xAxis` [0,96349, 0,267743], 15,53° vanaf oost, uit de BAG-langsgevels; de nok in de 3D BAG loopt op 15,65°). De dakruiter staat naar -X. Het modelmaaiveld ligt op NAP +2,45 m en de voet 0,45 m daaronder.
- De dertien `groundSamplePoints` liggen 0,75 m buiten de langsgevels (aan de zuidkant naast de steunberen) en 0,75 m voor beide topgevels.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip en koor van 16,26 bij 8,52 m onder één zadeldak van 57°, met de nok midden boven de gevels;
  - bakgoten langs beide langsgevels, 0,35 m uit de muur, met een onderkant van 45°;
  - topgevels die boven het dak uitsteken: de westgevel 0,3 m, boven NAP +14,35 m vlak afgeknot onder de dakruiter, de oostgevel 0,25 m;
  - twee steunberen tegen de zuidgevel, 1,0 m breed, aan de voet 1,3 m diep, met een schuin voorvlak tot onder de goot;
  - dakruiter direct achter de westgevel: een vierkante voet van 2,1 m met een afdekking, een achtkante klokkenkamer van 1,8 m, een kroonlijst van 2,24 m met een onderkant van 41°, een ingesnoerde achtkante koepel en een knop met makelaar als naald.
- Gevelreliëf als blinde nissen van 0,25 tot 0,4 m. Rondbogen hebben een punt onder 45°, spitsbogen schouders op 1,5 keer de halve breedte; de plafonds lopen onder 45° de muur in:
  - langsgevels: drie spitsboogvensters van 1,5 m per kant;
  - noordgevel: de dichtgezette rondboogdeur van 0,9 m (de vroegere vrouweningang);
  - westgevel: de rondboogdeur van 1,4 m, een rondboognis van 1,6 m daarboven en drie spitsboognissen van 0,8 m in de top;
  - oostgevel: zeven klimmende spitsboognissen van 0,5 tot 0,8 m in de top;
  - klokkenkamer: een rondboognis van 0,5 m in elk van de acht vlakken (in werkelijkheid open galmgaten).

Geschat uit foto's en aannames:
- de dakhelling: AHN en 3D BAG geven een iets ongelijk dak (zuid 1,61 tot 1,66, noord 1,42 tot 1,47 per m, nok 0,3 m ten zuiden van het midden). De oostgevel is op de foto recht van voren symmetrisch, dus het dak is symmetrisch met de gemiddelde helling;
- de verhoudingen van de dakruiter (voet, klokkenkamer, kroonlijst, koepel), van foto's vanuit het westen en noordwesten geschaald op de AHN-hoogtes;
- de makelaar: in werkelijkheid een dunne stang met windvaan, hier een naald met een voet van 0,9 m tot NAP +20,3 m;
- de plaats en vorm van de steunberen (AHN en de foto van de zuidgevel), en hun diepte van 1,3 m;
- de plaats en maten van vensters, deuren en nissen (foto's recht van voren op 42 tot 80 px/m). De noordvensters staan gelijk met de zuidvensters. Naast de middelste nis in de oostgevel staan telkens twee smalle nissen; die zijn hier samengenomen tot één nis van 0,8 m.

Weggelaten:
- de windvaan, de wijzerplaten, de bol op de oostgevel, de muurankers en de regenpijpen (minder dan 0,9 m);
- de lisenen en de lijst in de oostgevel (minder dan 0,3 m reliëf), en de luiken in de oostgevel (vlak);
- het gietijzeren hek en de grafzerken rond het kerkhof (geen gebouw).

- Printbestanden: `kerk-van-breede-warffum-1-100.stl` en `kerk-van-breede-warffum-1-1000.stl`.
- BAG-pand: 1651100000003784 (schip en koor).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult vrijwel niets bij (volumeverhouding 1,0001), ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (7 tegen 8 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,45 tot 0,93 m boven de voet (mediaan 0,75).
- [Controle op de kaart](http://localhost:3000/kaart/53.38541/6.53702/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Kerk_van_Breede): bouwgeschiedenis, dakruiter, vensters en ingangen;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Breede), waaronder de RCE-opnamen van de west-, oost-, noord- en zuidgevel;
  - [OpenStreetMap](https://www.openstreetmap.org/way/278037343);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000003784);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
