# Evangelisch-Lutherse Kerk (Apeldoorn)

Evangelisch-Lutherse Kerk in Apeldoorn, Professor Röntgenstraat 9 (vroeger Parkweg), gemeentelijk monument: een kleine neogotische zaalkerk uit 1896, in gebruik genomen in 1897, met een middentoren in de voorgevel. Naast de toren staan links een veelhoekig traptorentje en rechts een portaaltje. Achter het schip ligt een veelhoekige uitbouw, en daarachter liggen lage platte aanbouwen (zalen) die bij hetzelfde BAG-pand horen (bouwjaar 1896). Maaiveld NAP +17,2 m voor de toren (AHN-DTM 17,1 tot 17,2; langs het schip 17,3 tot 17,5, achter 17,6; 3D BAG 17,07). Hoogtes: goot van het schip NAP +25,25 m, nok NAP +31,2 m, kroonlijst van de toren NAP +33,0 m, top van de spits NAP +39,0 m.

- Oorsprong RD 193880,00 / 470240,37 op de nok bij de voorgevel. De X-as loopt langs de nok naar achteren, van de toren (zuidzuidoost) naar het noordnoordwesten, 117,3° linksom van RD-oost (`xAxis` [-0,45834, 0,88878]). De voorgevel staat dus naar -X. Voet 0,3 m onder het modelmaaiveld, `groundOffsetMetres` -0,3. `groundSamplePoints` liggen 0,6 tot 1 m buiten de muren: voor het portaal, het portaaltje en het traptorentje, langs beide zijgevels en achter de aanbouwen.
- Onderdelen (één gesloten solid, `building:kerk`):
  - schip van 16,7 bij 8,9 m onder een zadeldak van 53,2° (AHN-DSM, beide dakvlakken gefit met een rms van 0,05 m), met een witte gevellijst op de voortopgevel, gootlijsten op een kraag en lisenen op de vier hoeken;
  - toren van 3,7 bij 3,4 m, met een kroonlijst op een kraag van 45° met 0,35 m overstek; daarboven een geknikte spits met een flauwe voet van 46° naar een achtkante naald;
  - een wit omlijst portaal dat 0,2 m voor de torengevel staat, met een wimperg;
  - links van de toren een achtkantig traptorentje met tentdak, rechts een portaaltje met kruisende zadeldaken van 60° en topgevels naar voren en opzij;
  - veelhoekige uitbouw (halve achtkant van 5 m breed) achter het schip, met een schilddak van 50°;
  - platte aanbouwen: de zaal achter het schip (NAP +20,87), een gang met lessenaarsdak langs het buurpand, een kopse aanbouw en de zaal aan de westzijde (NAP +21,75).
- Gevelreliëf als blinde nissen met een spitse top:
  - schip: zes hoge spitsboogvensters per zijde;
  - toren: de deur in het portaal, twee geledingen gekoppelde vensters (één nis per paar) en galmgaten aan de voorzijde, galmgaten aan de zijkanten;
  - een rond venster in de voorgevel boven het traptorentje, als ruit;
  - kleine vensters in het portaaltje en het traptorentje.

Geschat met foto's en aannames:
- de hoogtes van de torenvensters, de galmgaten, het portaal met wimperg, het portaaltje en het traptorentje (foto's, geschaald op de kroonlijsthoogte uit het AHN);
- de top van de spits (AHN-DSM 38,3 m in de hoogste cel van 0,5 m; de naald is op 1,05 m straal gezet);
- de diepte van de toren achter de voorgevel (BAG en de rand van de kroonlijst in het DSM);
- de vorm van de uitbouw achter het schip (AHN-DSM en luchtfoto; geen foto van de achterzijde gevonden).

Weggelaten:
- de windvaan, de jaartalsteen en het maaswerk;
- de witte plint en banden (kleiner dan 0,3 m reliëf);
- de schoorstenen die op foto's uit 1987 tot 1996 op het schip staan: in het AHN zijn ze niet meer te zien, het DSM wijkt nergens meer dan 0,2 m af van de dakvlakken.

- Printbestanden: `evangelisch-lutherse-kerk-apeldoorn-1-100.stl` en `evangelisch-lutherse-kerk-apeldoorn-1-1000.stl`.
- BAG-pand: 0200100000301666 (kerk, toren, uitbouw en aanbouwen in één pand).
- Controle:
  - Een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede.
  - Met de landmarkmodellen aan verdwijnt het PDOK-pand. De PDOK-reconstructie heeft de toren als blok met een plat dak, zonder spits, en geen traptorentje, portaaltje of uitbouw.
  - Het PDOK-maaiveld ligt binnen de muren 0,40 tot 0,95 m boven de voet (mediaan 0,60).
- [Controle op de kaart](http://localhost:3000/kaart/52.21897/5.95602/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Apeldoorn,_Professor_R%C3%B6ntgenstraat_9_-_Evangelisch-Lutherse_Kerk), met foto's van 1987 tot 2001;
  - [OpenStreetMap](https://www.openstreetmap.org/way/262999948);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000301666) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
