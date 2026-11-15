# Mariakapel (Beek)

Rooms-katholieke Mariakapel (Onze Lieve Vrouw Onbevlekte Ontvangenis) aan de Kapelstraat 14 in Geverik, gemeente Beek (Limburg), rijksmonument 8770. Het is een neogotisch kerkje van L. Lemmens uit 1861-1862, in het register beschreven als "een neo-gotisch kerkgebouwtje, 1861-'62, met toren". Er hangt een kruisweg met gepolychromeerde reliëfs.

Het is een bakstenen zaal van vier traveeën met steunberen en spitsboogvensters, onder een steil leien zadeldak. Aan de oostkant gaat de zaal over in een driezijdige koorsluiting met een schilddak. Tegen de oostgevel staat een lage sacristie onder een dwars zadeldak. Voor de westgevel staat een vierkante toren in drie geledingen: een spitsboogportaal, een hoog venster en een klokkenverdieping met twee galmgaten per zijde. De toren heeft een brede leien voet die overgaat in een achtkante spits.

Hoogtes (NAP):
- maaiveld +100,69 m (3D BAG). Het terrein loopt op van ongeveer +100,9 m voor de toren tot +102,1 m achter de sacristie (AHN-DTM);
- goot van de zaal en de koorsluiting +109,2 m (3D BAG 109,2 tot 109,23);
- nok +114,16 m (3D BAG; AHN 113,9 tot 114,2), dakhelling 50,9°;
- toren: waterlijsten op 5,85 en 11,1 m boven het maaiveld, kroonlijst +115,64 tot +115,94 m, voet van de spits tot +117,54 m (AHN rond de spits 116,9 tot 117,0 m), top van de spits +123,59 m (AHN-maximum);
- sacristie: nok +106,24 m (3D BAG), goten +104,6 tot +104,8 m.

- Oorsprong RD 183104,11 / 326277,23, op de as van de zaal. De X-as wijst langs de nok naar het koor (`xAxis` [0,901077, -0,433659], -25,7° vanaf oost; de BAG-langsgevels lopen op -25,4° en -25,6°). Het modelmaaiveld ligt op NAP +100,69 m en de voet 0,3 m daaronder.
- De twaalf `groundSamplePoints` liggen 0,8 tot 0,9 m buiten de muren: voor de toren, langs beide langsgevels midden in elke travee, voor de schuine koorwanden en achter de sacristie.
- Onderdelen (één gesloten solid, `building:kapel`):
  - zaal volgens de BAG-contour, 16,5 m lang en 8,05 m breed, met een driezijdige koorsluiting onder 45°;
  - zadeldak van 50,9° met de nok midden boven de gevels, in het oosten drie schilden met dezelfde helling vanaf dezelfde goot;
  - toren van 4,02 m in het vierkant, 0,67 m in de zaal, in drie geledingen (4,02, 3,77 en 3,52 m breed) met waterlijsten onder 45°;
  - kroonlijst onder 45° tot 4,12 m breed, brede leien voet van 52° en een achtkante spits van 1,6 m breed op de voet;
  - steunberen van 0,7 m breed en 0,6 m diep met een afzaat van 53°: drie per langsgevel, één naar het westen op elke westhoek en één op de bissectrice van elke hoek tussen zaal en koorsluiting;
  - sacristie van 3,7 bij 3,6 m onder een dwars zadeldak van 40°.
- Gevelreliëf als blinde nissen van 0,3 tot 0,4 m diep, met een spitse top van 50°:
  - zaal: per travee een spitsboogvenster van 1,1 m, 3,2 tot 7,3 m boven het modelmaaiveld; in elke schuine koorwand een venster van 1,0 m;
  - toren: het portaal van 1,6 m in de westgevel, een venster van 1,1 m in de middelste geleding en twee galmgaten van 0,55 m in de klokkenverdieping, op de drie vrije zijden;
  - sacristie: een venster in de oostgevel.

Geschat uit foto's en aannames:
- de breedtes en overgangen van de torengeledingen, het portaal en de vensters: van de RCE-foto recht van voren. De verhoudingen zijn geschaald op de kroonlijst uit het AHN en de 3D BAG. Op de foto's van voren lijkt de toren ongeveer 2,4 keer zo hoog als breed, terwijl BAG en AHN 4 m breed en ruim 15 m hoog geven. De zijfoto en het AHN zijn gevolgd;
- de toren staat op de as van de zaal. De BAG-contour ligt 0,2 m naar het noorden, de top in het AHN 0,25 m naar het zuiden;
- de vorm van de voet van de spits (52°) en de breedte van de spits (1,6 m): van foto's en het AHN-raster van 0,5 m;
- plaats en hoogte van de vensters en steunberen: van de foto's van de zuid- en noordzijde. De oostkant is alleen bekend uit het AHN en de 3D BAG;
- de sacristie heeft een dwars zadeldak volgens de twee dakvlakken in de 3D BAG; de gevels ervan zijn niet op foto's te zien.

Weggelaten:
- de bordestrap en de stoep met hekpijlers voor de toren: die zouden het PDOK-terrein dubbelen;
- de overstekken van de daken (niet printbaar zonder steun), de plint, de lisenen op de torenhoeken, het traceerwerk en de waterlijsten van minder dan 0,3 m reliëf;
- het kruis en de windhaan op de spits (minder dan 0,9 m).

- Printbestanden: `mariakapel-beek-1-1000.stl` en `mariakapel-beek-1-100.stl`.
- BAG-pand: 0888100000003045 (kapel met toren en sacristie); er liggen geen andere panden in de uitsnede.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (13 tegen 14 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,37 tot 1,28 m boven de voet (mediaan 0,90), omdat het terrein van de toren naar de sacristie ruim een meter oploopt.
- [Controle op de kaart](http://localhost:3000/kaart/50.92554/5.78693/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 8770](https://monumentenregister.cultureelerfgoed.nl/monumenten/8770);
  - [Reliwiki](https://reliwiki.nl/index.php/Geverik,_Kapelstraat_14_-_Mariakapel): naam, architect en bouwjaren;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Mariakapel_(Geverik)) (RCE en eigen werk, van voren, zuid en noordwest);
  - [OpenStreetMap](https://www.openstreetmap.org/way/278302929);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000003045);
  - de BAG-WFS, het AHN (PDOK WCS) en de PDOK-luchtfoto.
