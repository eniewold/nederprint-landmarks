# Juliana Kapel (Oude Pekela)

De Juliana Kapel aan de H. Hindersstraat 20 in Oude Pekela (gemeente Pekela, Groningen) is een kapel uit 1916 en een gemeentelijk monument. Het is een bakstenen zaal onder een zadeldak met in het midden van de voorgevel een geveltoren. Die bestaat uit een vooruitspringende ingangspartij met een spitsboogdeur, een smalle schacht met twee lancetvensters, een rond venster en het jaartal 1916, en daarop een open klokkenstoel onder een breed overstekend vierkant dak met een vierzijdige leien spits. Achter de zaal staat een bredere achterbouw onder een schilddak, waarin de nok van de zaal doorloopt. Aan de achterkant liggen lage aanbouwen met een plat dak.

Hoogtes (NAP):
- maaiveld +1,85 m (AHN-DTM rondom de kapel 1,8 tot 2,05);
- goot van de zaal op de muur +6,07 m, nok +10,75 m (AHN-DSM; 3D BAG 10,97);
- top van het schilddak van de achterbouw +10,85 m (AHN-DSM-piek 10,8);
- platte aanbouwen +4,97 m (3D BAG, AHN);
- dak van de klokkenstoel: goot +12,4 m, aanzet van de spits +12,9 m (vlak in het AHN-DSM op 12,3 tot 12,9);
- top van de spits +15,0 m (geschat, zie hieronder; de windhaan steekt daarboven uit).

- Oorsprong RD 262561,915 / 568932,017, midden in het pand. De X-as wijst langs de langsgevels van de voorgevel (noordwesten) naar achteren (`xAxis` [0,769968, -0,638083], 39,6° onder oost, uit de BAG-langsgevels); de toren staat aan -X. Het modelmaaiveld ligt op NAP +1,85 m, de voet 0,3 m daaronder, met `groundOffsetMetres` -0,5. De elf `groundSamplePoints` liggen 0,7 m buiten de gevels: twee langs elke zaalgevel, twee langs elke zijgevel van de achterbouw en drie voor de voorgevel.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 11,71 bij 7,2 m (BAG-contour) onder een zadeldak van 52°, als twee planvergelijkingen;
  - achterbouw van 9,26 bij 9,5 m (BAG) onder een schilddak: zijvlakken van 51°, schilden van 46° naar een korte dwarsnok; de nok van de zaal loopt erin door;
  - goot rondom zaal en achterbouw: 0,3 m overstek op een kraag van 45°, niet aan de achterkant waar de aanbouwen aansluiten;
  - twee platte aanbouwen (BAG-contour, 3,1 m hoog);
  - geveltoren: ingangspartij van 2,5 m breed en 0,25 m vooruit tot 4 m met een afzaat van 45°, schacht van 1,55 m vierkant tot 9,35 m met een lijst op 8,45 tot 8,7 m;
  - klokkenstoel: kern van 1,2 m met vier hoekposten van 0,3 m, het brede dak van 2,6 m op een kraag van 45° (in plaats van de diepe open overstek), een flauw schilddak en een vierzijdige spits met een voet van 1 m.
- Gevelreliëf als blinde nissen van 0,3 tot 0,35 m met een spitse top van 45°:
  - voorgevel: de spitsboogdeur met bovenlicht in de ingangspartij, twee lancetvensters in de schacht, het ronde venster als ruit, twee grote vensters naast de toren;
  - zaal: vier spitsboogvensters in elke langsgevel;
  - achterbouw: twee grote rondboogvensters in elke zijgevel.

Geschat uit foto's en aannames:
- de maten van ingangspartij, schacht, lijst, klokkenstoel, dak en spits (Commons-foto's van de voorgevel uit 1974 en 2017 en een zijaanzicht uit 2021, geschaald op de gevelbreedte van 7,2 m en gecontroleerd tegen het AHN-DSM); de top van de spits staat niet in het AHN-DSM van 0,5 m;
- de plaats en maten van de vensters; van de achterbouw is alleen één zijgevel deels op foto te zien, de tweede rondboog per zijde en de spiegeling naar de andere kant zijn aangenomen;
- de overstek van de goot (0,3 m).

Weggelaten:
- de open galmopeningen tussen de posten van de klokkenstoel: met nissen wordt de klokkenstoel dunner dan 0,8 m en zou de export hem onder het brede dak toch volzetten;
- de windhaan, de vlaggenmast, het hekwerk en het zinken kastje op het dak achter de toren (kleiner dan 0,9 m);
- de ontlastingsbogen, de letters "JULIANA KAPEL", het jaartal en de ijzeren ankers (minder dan 0,3 m reliëf).

- Printbestanden: `juliana-kapel-oude-pekela-1-1000.stl` en `juliana-kapel-oude-pekela-1-100.stl`.
- BAG-pand: 0765100000002064.
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (20 tegen 21 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,52 tot 0,75 m boven de voet (mediaan 0,61).
- [Controle op de kaart](http://localhost:3000/kaart/53.09640/6.99304/200/1x1/0).
- Bronnen:
  - [OpenStreetMap](https://www.openstreetmap.org/way/285650033);
  - [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Julianakapel_(Oude_Pekela)), met foto's van de voorgevel en een zijaanzicht;
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0765100000002064) en de BAG-WFS;
  - AHN (PDOK WCS) en de PDOK-luchtfoto.
