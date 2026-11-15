# Sint-Gertrudiskerk (Jabeek)

Rooms-katholieke kerk van Jabeek (gemeente Beekdaelen, Dorpstraat 34, Limburg), rijksmonument 364064, op een kerkheuvel in het oudste deel van het dorp. De bakstenen westtoren is uit de tweede helft van de XVe eeuw. In 1858-1859 verving P.J.H. Cuypers de oude kerk door een neogotische driebeukige kerk, een van zijn vroegste werken in Limburg, en verhoogde hij de toren met een klokkenverdieping en een nieuwe, ingesnoerde naaldspits.

Hoogtes (NAP):
- maaiveld +61,0 tot +61,5 m langs de muren (kerkheuvel; ten oosten zakt het terrein tot +58,7 m); modelmaaiveld +61,35 m;
- schip en koor: nok +76,7 m, goot +71,9 m, dakhelling 47°; zijbeuken van +70,2 m tegen de lichtbeuk tot +68,4 m op de muren (31°);
- dwarse kappen: nok +72,65 m (51,5°); portalen: top +66,5 m;
- aanbouwen naast de koortravee: van +66,75 m tegen het koor tot +65,0 m;
- toren: lijsten op +67,2, +71,3 en +75,9 m, kroonlijst +83,0 m, insnoering tot +84,4 m, top van de spits +102,8 m (zonder kruis; hoogste AHN-pixel 103,2).

- Oorsprong RD 193934,40 / 332606,20, op de as van het schip midden tussen de dwarse kappen. De X-as wijst langs de nok van de toren naar het koor (`xAxis` [0,999945, 0,010472], azimut 89,4°; uit de BAG-langsmuren en de nok in het AHN), Y naar het noorden. Het modelmaaiveld ligt op NAP +61,35 m, de vlakke onderkant 0,4 m daaronder.
- `groundOffsetMetres` -0,3 en twaalf `groundSamplePoints` 0,6 tot 1 m buiten de toren, de zijbeuken, de portalen, de zuidaanbouw, de koorsluiting en de noordaanbouw, zodat de kaart niet op de lagere voet van de kerkheuvel bemonstert.
- Onderdelen (één gesloten solid, `building:kerk`, genus 0):
  - schip en koortravee van 20,9 m lang en 9 m breed onder een zadeldak met kroonlijsten op een kraag van 45°;
  - driezijdig gesloten koor onder een schilddak, met steunberen op de vier hoeken;
  - zijbeuken onder lessenaarsdaken, met een lichtbeuk erboven; op de westhoeken een ruitvormige hoekbeer met pinakel;
  - in het midden van beide zijbeuken een dwarse kap met topgevel, geflankeerd door steunberen, en een portaal met zadeldak eronder;
  - lage aanbouwen (sacristieën) onder lessenaarsdaken naast de koortravee: aan de zuidkant tot de koorsluiting, aan de noordkant korter;
  - toren van 6,4 bij 7,0 m aan de voet in vier geledingen die bij elke lijst iets terugspringen, tot 6,1 bij 6,1 m onder de kroonlijst;
  - ingesnoerde spits: een vierkante voet die naar een achtkant insnoert, daarboven een achtkante naald.
- Gevelreliëf als blinde nissen van 0,3 tot 0,45 m diep (plafond onder 45°):
  - toren: spitsboogportaal en oculus in de westgevel, een spitsboogvenster in de derde geleding op de west-, zuid- en noordzijde, twee galmgaten en een wijzerplaat op elke zijde van de klokkenverdieping;
  - zijbeuken: een spitsboogvenster per travee en een in elke westgevel; lichtbeuk: twee oculi per travee;
  - dwarse kappen: roosvenster in de topgevel, spitsboogdeur in het portaal;
  - koortravee: een hoog tweelichtvenster aan beide kanten; aanbouwen: een venster;
  - koorsluiting: drie hoge spitsboogvensters.

Geschat uit foto's en aannames:
- de hoogtes van de torenlijsten, vensters en galmgaten: uit een frontale foto van het westen, met het perspectief gefit op het maaiveld, de kroonlijst en de top van de spits in het AHN; de vorm van de insnoering uit foto's en het radiale profiel in het AHN-DSM;
- het aantal oculi in de lichtbeuk (twee per travee aan beide kanten) en de vensters aan de noordkant: van foto's van het zuiden en noordoosten, symmetrisch aangevuld;
- de portalen: zadeldak op de AHN-hoogtes en foto's (de 3D BAG geeft een lessenaarsdak);
- de steunberen en hoekpinakels: plaats uit de BAG-hoeken, hoogte uit foto's.

Weggelaten:
- de kruisen, windvaan, wijzerplaten zelf, kleine pinakels op de topgevels, het maaswerk in het roosvenster en de vensters, de omlijstingen en de regenpijpen (kleiner dan 0,9 m of minder dan 0,3 m reliëf);
- het kleine pand ten zuidoosten van het koor (BAG 0881100000601293, los gebouw aan de kerkhofmuur) en de schoorsteen van de noordaanbouw (kleiner dan 0,9 m);
- de kerkhofmuur, de grafkruisen en de kerkheuvel zelf (terrein).

- Printbestanden: `sint-gertrudiskerk-jabeek-1-1000.stl` en `sint-gertrudiskerk-jabeek-1-100.stl`.
- BAG-pand: 0881100000604612 (toren, kerk en aanbouwen in één pand).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult boven de onderkant minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (24 tegen 25 PDOK-gebouwen in de uitsnede); de PDOK-reconstructie had de toren als blok zonder spits en schip en zijbeuken als losse blokken, zonder koorsluiting, dwarse kappen of portalen;
  - het PDOK-maaiveld ligt binnen de muren in de mediaan 0,66 m boven de voet (min 0,41, max 0,80);
  - geen buurpand raakt het model (de boerderij ten noorden, 0881100000613871, ligt 3,3 m van het noordportaal).
- [Controle op de kaart](http://localhost:3000/kaart/50.98180/5.94163/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Gertrudiskerk_(Jabeek)): bouwgeschiedenis en opbouw;
  - [Reliwiki](https://www.reliwiki.nl/index.php/Jabeek,_Dorpsstraat_34_-_Gertrudis): architect, bouwgeschiedenis en monumentomschrijving;
  - [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/364064);
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint-Gertrudiskerk_(Jabeek)), van het westen, zuiden, zuidwesten, noorden en oosten;
  - [OpenStreetMap](https://www.openstreetmap.org/way/274364393);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0881100000604612): dakvlakken, hellingen en nokken;
  - de BAG-WFS, het AHN (PDOK WCS, dsm_05m en dtm_05m) en de PDOK-luchtfoto.
