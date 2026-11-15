# Sint-Pancratiuskerk (Mesch, Eijsden)

Rooms-katholieke parochiekerk aan het Kerkplein 5 in Mesch (BAG-woonplaats Eijsden, gemeente Eijsden-Margraten, Limburg), rijksmonument 15509. Eenbeukig romaans schip van breuksteen, deels uit de 9e eeuw met visgraatverband onderin de noordmuur, en een gotisch mergelstenen koor van circa 1400 met driezijdige sluiting. Bij de restauratie door Johannes Kayser in 1888–1889 is het schip één travee naar het westen verlengd en tot de hoogte van het koor opgemetseld, en kwam er een neoromaanse westtoren. Schip en koor liggen sindsdien onder één leien dak. De BAG noemt 1900 als bouwjaar; dat is een standaardwaarde.

Hoogtes (NAP):
- maaiveld +67,7 m langs de noordgevel, +67,9 m aan de zuidkant en +68,2 m achter het koor; modelmaaiveld +67,7 m;
- schip en koor: goot aan de muur +74,86 m (AHN-goot 74,9–75,0), nok +79,5 m (AHN 79,4–79,6, 3D BAG 79,54), helling 1,22 (51°, 3D BAG);
- toren: kroonlijst +87,9 m (AHN-dakrand 88,0–88,3), piramidedak tot +94,7 m (3D BAG 94,68–94,78; AHN 94,3 op 0,5 m);
- traptorentje: muren tot +71,3 m, dakje tot +74,5 m (AHN 74,0, 3D BAG 74,05–74,85);
- sacristie: nok +75,57 m (3D BAG, AHN 75,4–75,7); lessenaarsdak +72,65 tot +71,52 m (3D BAG); platte aanbouw +70,6 m (AHN 70,5–70,9).

- Oorsprong RD 179312,431 / 308218,057, in de nok van het schip. De X-as wijst langs de nok van de toren (west) naar het koor (`xAxis` [0,880477, 0,474088], 28,3° vanaf oost, uit de 3D BAG-dakvlakken van schip en torendak), Y naar het noorden. De vlakke onderkant ligt 0,3 m onder het modelmaaiveld.
- `groundOffsetMetres` -0,3 en elf `groundSamplePoints` 0,7 m buiten de noord- en zuidgevel van het schip, voor de toren, voor de sacristie en achter de aanbouw.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip en koor als één plattegrond van 7,6 m breed, met de driezijdige koorsluiting en een schilddak over de drie zijden van de sluiting, een overstek van 0,3 m op een gootlijst van 45°, en een dakkapelletje op beide schilden;
  - toren van 5,6 bij 5,6 m in drie geledingen die op 11,5 en 16,0 m 0,1 m terugspringen, met waterlijsten op een kraag van 45°, een kroonlijst op een kraag van 45° en een piramidedak met een opgewipte voet (54° naar een knik, dan 68°);
  - halfachtkant traptorentje tegen de zuidkant van de toren, met een lijst onder 45° en een achtzijdig dakje;
  - sacristie aan de zuidkant van het koor met een zadeldak dwars op de as, een gecoupeerde zuidtopgevel 0,3 m boven het dak met schouderstukken, en een schoorsteen op het westschild;
  - lessenaarsdak ten oosten van de sacristie, en een plat gedekte aanbouw die om de koorsluiting heen loopt tot de pastorie, met de schoorsteen tegen de koorsluiting.
- Gevelreliëf als blinde nissen van 0,35 m diep (spitse top van 50°):
  - schip: vier vensters aan de noord- en vier aan de zuidkant;
  - koor: maaswerkvensters in de noordelijke rechte travee, de noordoost-, oost- en zuidoostzijde;
  - toren: ingang in de noordzijde, een venster in de middengeleding en een tweelingvenster als galmgat op elke zijde;
  - traptorentje: drie vensters; sacristie: spitsboogvenster in de topgevel.

Geschat uit foto's en aannames:
- de hoogtes van de waterlijsten van de toren, de knik van het torendak, de plaats en maat van de vensters, de ingang en de dakkapelletjes: geschaald op foto's van de noord-, noordoost- en zuidwestkant (Commons, RCE);
- de koorsluiting: symmetrisch aangenomen met een oostzijde van 3,8 m, uit de BAG-noordoosthoek, de AHN-goot en de 3D BAG-dakvlakken;
- de vensters van de zuidgevel en de zuidoostzijde van het koor: er is geen recente foto van de zuidkant; de oude foto van de zuidgevel (RCE) is perspectivisch geschaald;
- de rondboogvensters zijn als spitse nissen gemodelleerd zodat ze steunvrij printen.

Weggelaten:
- de kruisen op de nok van het koor, de torenspits en het traptorentje, de wijzerplaten, regenpijpen en de plint van het koor (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- de glazen verbinding tussen de aanbouw en de pastorie (geen deel van het BAG-pand) en de kerkhofmuren.

- Printbestanden: `sint-pancratiuskerk-eijsden-1-1000.stl` en `sint-pancratiuskerk-eijsden-1-100.stl`.
- BAG-pand: 0905100000011274 (schip, koor, toren, traptorentje, sacristie en aanbouw in één pand). De pastorie ten oosten (0905100000011272) sluit aan op de aanbouw en blijft als PDOK-pand staan.
- Controle:
  - de printcontrole op 1:1000 met ondersteuning van 45° (`supportedSolid`) voegt minder dan 3 % volume toe, ook per doorsnede;
  - in een export op 1:1000 verdwijnt het PDOK-pand met de landmarkmodellen aan (49 tegen 50 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had een toren als blok met een korte spits en een zadeldak zonder koorsluiting, traptorentje en sacristie;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,53 m boven de voet (min 0,39, max 0,96).
- [Controle op de kaart](http://localhost:3000/kaart/50.76339/5.73179/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Pancratiuskerk_(Mesch)): bouwgeschiedenis, architect van de toren;
  - [Rijksmonumentenregister 15509](https://monumentenregister.cultureelerfgoed.nl/monumenten/15509): romaans schip uitgebreid 1888, koor 15e eeuw, toren 1888;
  - foto's op [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Pancratiuskerk_(Mesch)) (onder meer Sint-Pancratiuskerk (Mesch) 12-11-2022, Mesch-Pancratiuskerk, MeschKerk1 en de RCE-foto's 20153487–20153491);
  - [OpenStreetMap](https://www.openstreetmap.org/way/274675888);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011274): dakvlakken, hellingen en de as;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
