# Stephanuskerk (Oldeholtpade)

Protestantse kerk aan de Hoofdweg in Oldeholtpade (gemeente Weststellingwerf), oorspronkelijk gewijd aan Stephanus: een laatgotische eenbeukige kerk uit 1545 (BAG 1546) met steunberen en een driezijdig gesloten koor. De ongelede toren met ingesnoerde spits is in 1608 tegen de westgevel gebouwd (Wikipedia: circa 37 m hoog). Kerk en toren vormen één BAG-pand. BAG, 3D BAG (LoD2.2) en AHN bepalen ligging en hoofdvorm: maaiveld circa NAP +3,1 m (AHN-DTM 2,9 tot 3,3), goot NAP +9,11 m, nok NAP +15,3 m (dakhelling 55°), kroonlijst van de toren NAP +20,9 m, insnoering van de spits NAP +23,0 m, bol rond NAP +35,7 m.

- Oorsprong RD 199710,733 / 545529,406 midden voor de westgevel van de toren, op de as van het schip; X-as oost langs de nok (`xAxis` [0,999523, 0,03089], +1,77° vanaf oost, kleinste-kwadratenlijn door beide BAG-langsgevels tussen de steunberen), voet 0,3 m onder maaiveld. `groundSamplePoints` liggen 0,6 tot 1 m buiten de toren, beide langsgevels en het koor.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 8,5 × 23,2 m onder een zadeldak van 55° en een driezijdig koor waarvan de drie schilden (62 tot 64°, als in de 3D BAG) naar het nokeinde oplopen;
  - gemetselde gevelrand van het schip naast de toren, 0,3 m boven de dakvlakken;
  - bakgoot rondom schip en koor op een kraag van 47° tot 0,3 m buiten de muur;
  - steunberen uit de BAG: zes per langsgevel, diagonaal op de vier koorhoeken en op de noordwesthoek van het schip, elk met een oplopende waterlijst onder de goot;
  - toren van 6,05 × 6,2 m met een kroonlijst op een kraag van 49°, en aan de zuidkant de smalle uitbouw (2,3 m breed, 0,6 m diep) tot 13,2 m met een lessenaarskapje;
  - ingesnoerde spits: een vierkante voet binnen de omgang die insnoert tot een achtkant van 3,5 m, daarboven de achtzijdige naald en een achtzijdige bol van 1,3 m.
- Gevelreliëf als blinde nissen met een top van 50°:
  - langsgevels: zes rondboogvensters per zijde in de traveeën tussen de steunberen, aan de noordkant de ingang in de westelijke travee;
  - koor: het grote venster in de zuidoostzijde en de dichtgezette bogen in de oost- en noordoostzijde;
  - toren: twee galmgaten in elke zijde.

Geschat met foto's en aannames: de maten en hoogtes van vensters, ingang en galmgaten (perspectief teruggerekend op foto's van 1965 en 2023), de hoogte van de uitbouw aan de toren, de kraag van de kroonlijst en de goot, de vorm en breedte van de spitsvoet en de naald (AHN-pixels op 22,3 tot 23,5 m en dicht bij het hart), en de hoogte en maat van de bol (AHN 35,3 tot 36,9 m op 0,5 m van het hart). De naald blijft onder de bol 0,84 m breed, zodat de export de top niet hoeft te verdikken. Weggelaten: het hekwerk van de omgang, de mast met kruis en haan boven de bol, de wijzerplaten, de kleine lichtspleten en het oculus in de toren en de westelijke travee (kleiner dan 0,9 m), de wapensteen, de klossen onder de goot, de dakvensters en de regenpijpen.

- Printbestanden: `stephanuskerk-oldeholtpade-1-100.stl` en `stephanuskerk-oldeholtpade-1-1000.stl`.
- BAG-pand: 0098100000016518 (kerk en toren in één pand); geen monumentstatus in OSM.
- Controle: een 1:1000-export vult niets bij (geen ondersteuning). Het PDOK-pand, een vlak blok tot de kroonlijst van de toren zonder spits, verdwijnt met de landmarkmodellen aan. Het PDOK-maaiveld ligt binnen de muren 0,49 tot 0,72 m boven de voet (mediaan 0,65).
- [Controle op de kaart](http://localhost:3000/kaart/52.89504/6.05183/200/1x1/0).
- Bronnen: [Wikipedia](https://nl.wikipedia.org/wiki/Stephanuskerk_(Oldeholtpade)), foto's op Wikimedia Commons ([2023, zuidzijde](https://commons.wikimedia.org/wiki/File:2023_Aldeholtpea,_Stefanustsjerke_(1).jpg), [zuidgevel](https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Oldeholtpade_-_20172431_-_RCE.jpg), [oostgevel](https://commons.wikimedia.org/wiki/File:Oostgevel_-_Oldeholtpade_-_20172430_-_RCE.jpg)), [OpenStreetMap](https://www.openstreetmap.org/way/282424471), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000016518) en AHN (PDOK WCS).
