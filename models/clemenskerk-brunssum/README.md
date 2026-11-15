# Clemenskerk (Brunssum)

Oude Sint-Clemenskerk aan de Groeneweg 2 in Brunssum, rijksmonument 42088. Het witgepleisterde kerkje staat op een heuvel aan de rand van het kloostercomplex en was tot 1879 de parochiekerk van Merkelbeek. Het eenbeukige schip heeft een 11e-eeuwse kern. Het vijfzijdig gesloten koor is gebouwd tussen 1669 en 1722 (de BAG noemt 1669) en de westtoren dateert van 1746. Tegen de koorsluiting staat een lage sacristie.

Schip en koor hebben samen één pannendak. Aan de koorkant eindigt het dak in een schild per koorzijde. De koorsluiting bestaat uit vijf zijden van een regelmatige tienhoek. De sacristie heeft een zadeldak met een topgevel naar het oosten. De vierkante toren draagt een ingesnoerde achtkante leien spits: een lage voet over het hele vierkant gaat over in een steile naald. Aan de oostzijde staat een dakkapelletje op de voet.

Hoogtes (NAP):
- maaiveld +80,4 m: AHN-DTM op het heuvelplateau rond de kerk 80,3 tot 80,5. De heuvel valt pas 6 tot 8 m buiten de muren af;
- schip en koor:
  - goot +85,2 m;
  - nok +89,0 m (AHN 89,0 tot 89,1);
  - dakvlakken 43,5° (3D BAG 43,3 en 44,5°);
  - koorschilden onder 45° (AHN langs de as: 88,5 op 8 m en 86,3 op 10 m van het hart);
- sacristie: goot +83,3 m en nok +85,05 m, dakvlakken onder 38,7° (3D BAG 40,6 en 40,8°);
- toren:
  - muren tot +89,6 m;
  - goot van de spitsvoet +89,5 m;
  - overgang naar het achtkant +90,2 m;
  - top van de naald +97,3 m (het AHN-maximum van 99,8 m is het kruis).

- Oorsprong RD 195188,000 / 329814,000, midden tussen de langsgevels van het schip. De X-as wijst langs de nok naar het koor (`xAxis` [0,958323, 0,285688], 16,6° vanaf oost; de BAG-langsgevels lopen op 16,7 en 16,5°). Het modelmaaiveld ligt op NAP +80,4 m en de voet 0,45 m daaronder. `groundOffsetMetres` is -0,45.
- De twaalf `groundSamplePoints` liggen 0,6 tot 0,8 m buiten de gevels: voor en naast de toren, langs beide langsgevels, naast en achter de sacristie. Ze liggen allemaal op het heuvelplateau.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip volgens de BAG-contour: 16,5 bij 8,04 m, westgevel tegen de toren;
  - koorsluiting met vijf zijden van een tienhoek met straal 4,02 m, onder 18° en 54° en een oostzijde achter de sacristie;
  - zadeldak met dakschilden van 45° op elke koorzijde. Het dak steekt 0,3 m over, met een onderkant die onder 45° naar de muur terugloopt;
  - sacristie van 4,5 bij 4,3 m met een zadeldak, 0,25 m overstek langs de goten en een topgevel naar het oosten;
  - toren van 4,4 bij 4,6 m. De oostgevel staat 0,9 m in het schip (AHN-rand van de spitsvoet op u -8,3; de BAG toont alleen de vrije delen);
  - spits:
    - een lage voet met 0,3 m overstek en een onderkant onder 45°;
    - een achtkant met een inradius van 1,55 m vanaf +90,2 m, met de schuine zijden als driehoeken naar de torenhoeken;
    - een naald van 7,1 m;
  - dakkapel van 0,9 m breed op de oostzijde van de spitsvoet, met een zadeldakje en een luik.
- Gevelreliëf als blinde nissen van 0,3 tot 0,4 m diep, met een plafond dat onder 45° de muur in loopt:
  - schip: rondboogvensters van 1,2 m breed, 1,9 tot 4,0 m boven het maaiveld. In de zuidgevel staan er drie, in de noordgevel vier, plus één in elke koorzijde onder 18°;
  - toren:
    - westdeur van 1,3 m en noorddeur van 1,1 m naast het schip;
    - een rondboognis boven de noorddeur;
    - in de noord- en zuidgevel de galmgaten als één nis van 1,7 m breed (NAP +87,6 tot +88,8);
  - sacristie: een venster van 0,9 m in de zuid-, noord- en oostgevel.

Geschat uit foto's en aannames:
- de muurhoogte van de toren en de top van de naald: van de Commons-foto's van noord en zuidoost, gecontroleerd tegen het AHN. De naald is donker en steil, dus het DSM heeft daar gaten;
- de oostgevel van de toren op u -8,3: uit de AHN-rand van de spitsvoet;
- de vensters (plaats, breedte, borst- en kruinhoogte), de deuren, de galmgaten en de dakkapel: van schuine foto's. De noordgevel van de sacristie is als spiegelbeeld van de zuidgevel aangenomen;
- de koorsluiting als regelmatige tienhoek, afgeleid uit de BAG-hoekpunten en de beschrijving "vijfzijdig gesloten";
- het overstek van de dakranden (0,3 m) en van de spitsvoet;
- de twee galmgaten per zijde zijn samengenomen tot één nis van 1,7 m. De rondboogvensters hebben in het model een spitse top van 45°, zodat de nissen zonder steun printen.

Weggelaten:
- het kruis met de windhaan op de spits en het kleine luikje hoger in de naald (kleiner dan 0,9 m);
- de muurankers ("1746"), de kroonlijst van de toren, de plint en de natuurstenen strook in de zuidgevel (minder dan 0,1 m reliëf);
- de Lourdesgrot, het praalgraf de Negri, de kerkhofmuur en de heuvel zelf (die zit al in het PDOK-terrein).

- Printbestanden: `clemenskerk-brunssum-1-100.stl` en `clemenskerk-brunssum-1-1000.stl`.
- BAG-pand: 0899100000263131.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 0,1 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (12 tegen 13 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,49 tot 0,65 m boven de voet (mediaan 0,56).
- [Controle op de kaart](http://localhost:3000/kaart/50.95661/5.95917/200/1x1/0).
- Bronnen:
  - [Wikipedia](https://nl.wikipedia.org/wiki/Sint-Clemenskerk_(Brunssum)): geschiedenis en bouwdelen;
  - [Rijksmonumentenregister 42088](https://monumentenregister.cultureelerfgoed.nl/monumenten/42088): schip uit de 11e eeuw, vijfzijdig gesloten koor uit 1669–1722, westtoren uit 1746;
  - foto's op Wikimedia Commons:
    - [zuidzijde 2025](https://commons.wikimedia.org/wiki/File:Clemensdomein-30-nov-2025.jpg);
    - [RCE-foto van noord](https://commons.wikimedia.org/wiki/File:Overzicht_noordgevel_met_kerktoren,_oude_parochiekerk_-_Brunssum_-_20344033_-_RCE.jpg);
    - [RCE-foto van noordwest](https://commons.wikimedia.org/wiki/File:Westgevel_met_kerktoren_van_de_oude_parochiekerk_-_Brunssum_-_20344036_-_RCE.jpg);
    - [RCE-foto van zuidoost](https://commons.wikimedia.org/wiki/File:Zuidoostgevel_oude_parochiekerk_-_Brunssum_-_20344034_-_RCE.jpg);
    - [RCE-foto van noordoost](https://commons.wikimedia.org/wiki/File:Noordoostgevel,_oude_parochiekerk_-_Brunssum_-_20344117_-_RCE.jpg);
    - [zuidoost](https://commons.wikimedia.org/wiki/File:Sint-Clemenskerk_(Brunssum).JPG);
    - [noordwest met toren](https://commons.wikimedia.org/wiki/File:Brunssum-Sint-Clemenskerk_(4).JPG);
  - [OpenStreetMap](https://www.openstreetmap.org/way/277292241);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0899100000263131);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto.
