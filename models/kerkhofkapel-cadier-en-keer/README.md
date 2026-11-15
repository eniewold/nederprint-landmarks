# Kerkhofkapel (Cadier en Keer)

Bid- en grafkapel in het kruiswegpark bij het Missiehuis ten noordwesten van Cadier en Keer, gemeente Eijsden-Margraten (Limburg), rijksmonument 491726 (onderdeel van complex 491711). De kapel werd rond 1892 gebouwd (BAG-bouwjaar 1894) en is gewijd aan de piëta. Het register beschrijft een "vrijstaande kapel twee verdiepingen (kapel op grafkelder) met een rechthoekige plattegrond, in een bouwlaag en met een zadeldak met leien in Maasdekking". De bouwmaterialen zijn baksteen en mergel.

Het is een bakstenen zaal met in elke zijgevel drie paren rondboogvensters. Op de hoeken staan mergel hoekblokken en onder de daklijst loopt een mergel lijst met een trappetjesfries. De voorgevel op het zuidoosten heeft een rondboogdeur in een mergel omlijsting. De top loopt uit in een bakstenen klokkengevel met een rondboognis, een afdekplaat en een kruis. De kapel staat op de rand van het Maasdal. Het maaiveld loopt van de voorgevel 3,35 m af naar de achtergevel, zodat de grafkelder achter en opzij boven het maaiveld uitkomt.

Hoogtes (NAP):
- maaiveld voor de voorgevel +108,45 m (AHN-DTM, bestraat bordes), achter de achtergevel +105,10 m (AHN-DTM 105,04 tot 105,20 m);
- goot langs de muren +112,01 m (3D BAG-dakrand 111,88 tot 112,10 m);
- nok +113,72 m (AHN-DSM 113,6 tot 113,74 m langs de hele nok), dakhelling 35,4° (3D BAG 35,3 en 35,6°);
- klokkengevel tot +114,75 m (AHN-DSM 114,72 m boven de voorgevel).

- Oorsprong RD 180891,99 / 316575,15, midden in de BAG-contour. De X-as wijst langs de nok naar de voorgevel (`xAxis` [0,807733, -0,589549], -36,1° vanaf oost; de BAG-langsgevels lopen op -36,1° en de 3D BAG-dakvlakken op -37°). Het modelmaaiveld ligt op NAP +105,10 m, het maaiveld achter de kapel, en de voet 0,3 m daaronder. Aan de voorkant zitten de onderste 3,35 m in het terrein, net als in het echt.
- De elf `groundSamplePoints` liggen 0,8 tot 0,9 m buiten de muren: bij elk vensterpaar langs beide langsgevels, achter de achtergevel en voor de voorgevel. De lader neemt de laagste, en dat is het maaiveld achter de kapel.
- Onderdelen (één gesloten solid, `building:kapel`):
  - zaal volgens de BAG-contour, 8,17 m lang en 4,81 m breed;
  - zadeldak van 35,4° met de nok in het midden;
  - bakgoot met de daklijst langs beide langsgevels: 0,3 m overstek met een kraag van 45°;
  - mergel hoekblokken als hoekpilasters op de vier hoeken: 0,6 m langs elke gevel en 0,3 m uitspringend, tot vlak onder de goot;
  - klokkengevel op de top van de voorgevel: schacht van 1,12 m breed en 0,9 m diep, gelijk met de voorgevel, met een afdekplaat die onder 45° 0,06 m uitkraagt;
  - deuromlijsting van 2,2 m breed en 0,2 m voor de gevel, met een spitse bovenkant tot de goothoogte.
- Gevelreliëf als blinde nissen met een spitse top van 50°:
  - langsgevels: drie paren vensters per gevel (paren op x -2,45, 0 en 2,45), vensters van 0,45 m met een penant van 0,3 m, 1,5 tot 2,95 m boven de vloer op het niveau van de voorgevel, 0,3 m diep;
  - voorgevel: de deur van 1,4 m tot 3,15 m boven de drempel, 0,55 m diep in omlijsting en gevel.

Geschat uit foto's en aannames:
- de klokkengevel, de deur en de omlijsting: uit de foto recht van voren, geschaald op de gevelbreedte van 4,81 m. De top van de klokkengevel komt overeen met het AHN;
- de vensters: plaats en maat van de foto's van het zuidzuidwesten en het noordnoordoosten. De paren staan hier symmetrisch om het midden van de zijgevel;
- de hoekblokken springen in het echt nauwelijks uit; hier 0,3 m, zodat ze op 1:1000 te zien zijn. De omlijsting is om dezelfde reden 0,2 m uitspringend gemaakt;
- de achtergevel staat niet op de beschikbare foto's en is vlak gelaten, met alleen de hoekblokken;
- op de foto recht van voren lijkt de goot ongeveer 0,4 m hoger boven de drempel dan AHN en 3D BAG aangeven; het model volgt het AHN.

Weggelaten:
- de open rondboognis in de klokkengevel (0,37 m breed): als blinde nis laat hij twee stijlen van 0,33 m over die de export onder de afdekplaat tot 0,8 m verdikt, zodat hij toch weer volloopt;
- het kruis op de klokkengevel, het ingemetselde mergel kruis boven de deur, de mergel omlijstingen van de vensters en het trappetjesfries: kleiner dan 0,9 m of minder dan 0,3 m reliëf;
- de Lourdesgrot en de mergel rotsmuren naast de kapel: geen BAG-pand en geen deel van de kapel.

- Printbestanden: `kerkhofkapel-cadier-en-keer-1-1000.stl` en `kerkhofkapel-cadier-en-keer-1-100.stl`.
- BAG-pand: 0936100000005988. Binnen 30 m ligt geen ander BAG-pand.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult niets bij (volumeverhouding onder 1,03);
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (0 tegen 1 PDOK-gebouw in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,42 tot 3,57 m boven de voet (mediaan 1,89). Achter de kapel is dat 0,42 m: de voet staat daar op het maaiveld. Naar de voorgevel loopt het op tot 3,35 m plus de 0,3 m voet, de echte helling waarin de grafkelder zit.
- [Controle op de kaart](http://localhost:3000/kaart/50.83844/5.75475/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 491726](https://monumentenregister.cultureelerfgoed.nl/monumenten/491726) en [Wikipedia](https://nl.wikipedia.org/wiki/Kerkhofkapel_(Cadier_en_Keer)): bouwgeschiedenis en beschrijving;
  - [foto's op Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kerkhofkapel,_Cadier_en_Keer) (RCE en eigen werk): de voorgevel, het zuidzuidwesten en het noordnoordoosten;
  - [Wikidata](https://www.wikidata.org/wiki/Q17456655) en [OpenStreetMap](https://www.openstreetmap.org/way/277126416);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000005988);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
