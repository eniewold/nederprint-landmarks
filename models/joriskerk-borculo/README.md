# Joriskerk (Borculo)

Hervormde Sint-Joriskerk aan het Muraltplein 51 in Borculo, gemeente Berkelland (rijksmonument 9881). Een eenvoudige laatgotische tweebeukige kerk uit de zestiende eeuw: Borculo werd in 1509 een eigen parochie, en het koor en een deel van de zijbeuk zijn het oudst. Het schip telt drie traveeën en heeft een driezijdig gesloten koor en een smalle noordbeuk. Na een brand in 1590 kwam er een zware, gedeeltelijk ingebouwde westtoren. De cycloon van augustus 1925 rukte het dak weg en nam de bovenbouw van de toren mee. H. Onnes herstelde de kerk in 1927-1928 en zette op de oude onderbouw een smallere bovenbouw met tentdak. Maaiveld NAP +17,25 m (AHN-DTM rondom 17,15 tot 17,5). Hoogtes:
- goot van de noordbeuk NAP +23,8 m, top van de lage aanbouw NAP +23,0 m;
- goot van schip en koor NAP +28,2 m, knik boven de scheiding met de noordbeuk NAP +28,66 m, nok NAP +36,6 m;
- onderbouw van de toren tot NAP +28,2 m, goot van de bovenbouw NAP +39,6 m, top van het tentdak NAP +46,9 m;
- top van de traptoren NAP +33,0 m.

- Oorsprong RD 232823 / 459143,5 op de nok halverwege het schip. De X-as loopt langs de nok naar het oosten, 2,9° linksom van RD-oost (`xAxis` [0,99872, 0,05059]): de richting van de nok in het AHN-DSM en de 3D BAG; de BAG-gevels lopen 2,8 tot 3,7°. De voet ligt 0,3 m onder het modelmaaiveld, `groundOffsetMetres` -0,3. `groundSamplePoints` liggen 0,7 tot 0,9 m buiten de muren: voor de westgevel, tussen de steunberen langs de zuidgevel en de noordbeuk, voor het koor en voor de aanbouw.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip en koor onder één steile kap:
    - het zuidvlak heeft een helling van 59,7°;
    - het noordvlak heeft 58,3° tot de knik boven de scheiding met de noordbeuk en loopt daarna met 49,5° door tot de goot van de beuk;
  - het driezijdige koor met drie schilden door het nokeinde (oostschild 64°);
  - de noordbeuk met halve topgevels aan de west- en de oostkant;
  - de lage aanbouw met driezijdige sluiting tegen de oostgevel van de noordbeuk, met schilden;
  - steunberen met een versnijding en een schuine afdekking:
    - vier langs de zuidgevel en drie rond het koor;
    - vier langs de noordbeuk, en schuine hoekberen aan de noordbeuk en aan de zuidwest- en noordwesthoek van de toren;
  - de westtoren:
    - een onderbouw zo breed als het schip;
    - een betegelde versnijding naar de smallere bovenbouw (aan de zuidkant 0,95 m terug);
    - een kraag met 0,35 m overstek;
    - een tentdak met vier vlakken;
  - de achtkante traptoren in de noordwesthoek van de toren, met een kraag en een achtzijdige spits.
- Gevelreliëf als blinde spitsboognissen:
  - vier vensters in de zuidgevel van het schip en een venster of blinde boog in elke koorzijde;
  - vijf vensters en twee deuren in de noordbeuk;
  - de westdeur met een hoge nis erboven en een hoog venster in de zuidgevel van de torenonderbouw;
  - galmgaten in de west-, zuid- en noordgevel van de bovenbouw.

Geschat met foto's en aannames:
- de hoogte van de versnijding van de toren: die komt uit foto's en is gelijk gelegd met de goot van het schip;
- de breedte van de bovenbouw: die komt uit de goten van het tentdak in het AHN-DSM met een overstek van 0,35 m;
- de traptoren: de plaats komt uit de BAG en de 3D BAG, de goothoogte en de spits uit één foto vanuit het noordwesten;
- de vensters, deuren en galmgaten: maten en plaatsen komen uit foto's van de noord- en westkant (1928 en 2010). Van de zuidgevel van het schip is alleen een schuine foto gevonden, dus zijn de vier vensters per travee aangenomen;
- de steunberen: hoogtes en versnijdingen komen uit de foto's, de breedtes zijn tot 0,9 m verbreed.

Weggelaten:
- de uurwerkplaten, de windvaan en het kruis op de torenspits;
- de waterlijsten, de plint en de kleine schoorsteen op het dak, die alle kleiner zijn dan 0,9 m;
- een galmgat in de oostgevel van de bovenbouw, die nauwelijks boven de nok uitkomt;
- de spleetvensters van de traptoren en het maaswerk.

- Printbestanden: `joriskerk-borculo-1-100.stl` en `joriskerk-borculo-1-1000.stl`.
- BAG-pand: 1859100000779334 (kerk, toren, traptoren en aanbouw in één pand).
- Controle:
  - Een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede.
  - Met de landmarkmodellen aan verdwijnt het PDOK-pand.
  - Het PDOK-maaiveld ligt binnen de muren 0,29 tot 0,72 m boven de voet (mediaan 0,45).
- [Controle op de kaart](http://localhost:3000/kaart/52.11503/6.52342/200/1x1/0).
- Bronnen:
  - [Rijksmonumentenregister 9881](https://monumentenregister.cultureelerfgoed.nl/monumenten/9881);
  - [Archimon](https://archimon.nl/gelderland/borculoherv.html), voor de bouwgeschiedenis;
  - de foto's in [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint_Joris,_Borculo) (Rijksdienst voor het Cultureel Erfgoed, 1925-1928 en later, en eigen foto's van 2010 en 2015);
  - [OpenStreetMap](https://www.openstreetmap.org/way/53420635);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000779334) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
