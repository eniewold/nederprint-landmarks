# Gereformeerde Kerk (Vlagtwedde)

Gereformeerde kerk aan de Vledderkamp 60 in Vlagtwedde (gemeente Westerwolde), Reliwiki 01310. Het is een zaalkerk uit 1920 met rechthoekige vensters en een kleine toren. De kerk zelf heeft geen monumentstatus; alleen het orgel is rijksmonument (460737). Kerk, toren en aanbouwen vormen samen één BAG-pand.

De voorgevel staat naar het noorden. Midden voor die topgevel staat een vierkante toren met de ingang. Achter de zaal ligt een lagere aanbouw met een dwars zadeldak en een strook met een langskap langs de westkant. Aan de oostkant ligt een platte vleugel.

Hoogtes (NAP):
- maaiveld +3,85 m (AHN-DTM 3,7 tot 4,0 rond de kerk);
- goot van de zaal +8,35 m, nok +13,35 m (AHN-DSM 13,34; 3D BAG 13,35);
- toren: luifel +7,1 tot +8,4 m, onderbouw tot +11,4 m met een afdekking tot +12,1 m, schacht tot +15,0 m, kroonlijst tot +15,3 m, spits tot +18,4 m (AHN-DSM max 18,2);
- aanbouw achter: nok van het dwarse zadeldak +9,20 m, nok van de langskap +9,54 m, plat dak +6,85 m.

- Oorsprong RD 272193,34 / 561100,00, in de top van de voorgevel. De X-as wijst langs de nok naar het noorden (`xAxis` [-0,031585, 0,999501], 91,81° vanaf oost, uit de BAG-langsgevels). De toren staat aan +X. Het modelmaaiveld ligt op NAP +3,85 m en de voet 0,5 m daaronder. De twaalf `groundSamplePoints` liggen 0,7 m buiten de voorgevel, de toren, beide langsgevels, de aanbouw en de achterkant.
- Onderdelen (één gesloten solid, `building:kerk`):
  - zaal van 16,3 bij 10,0 m onder een zadeldak van 45°, voor en achter een topgevel met een verhoogde rand van 0,45 m;
  - bakgoten van 0,3 m langs de langsgevels, met een onderkant van 45°;
  - lisenen van 0,6 m breed en 0,25 m diep op de hoeken en tussen de traveeën (vier traveeën);
  - toren:
    - onderbouw van 3,2 m breed die 1,86 m voor de gevel uitsteekt;
    - luifel van 4,2 m breed en 0,5 m diep rond de voor- en zijkanten, met een onderkant van 45° en een schuin dak;
    - schuine afdekking van de onderbouw;
    - smallere schacht van 2,3 m;
    - kroonlijst van 2,6 m;
    - vierzijdige spits met uitzwenkende voet;
  - aanbouw achter, met de dakvlakken uit het AHN en de 3D BAG:
    - dwars zadeldak van 33° over de volle breedte, met een topgevel aan de oostkant;
    - strook langs de westkant met een langskap van 45° en een topgevel aan de zuidkant;
    - platte vleugel aan de oostkant en achter de zaal.
- Gevelreliëf als blinde nissen van 0,25 tot 0,35 m. De plafonds lopen onder 45° de muur in:
  - voorgevel: twee vensters van 1,9 m beneden en twee van 1,1 m hoger in de topgevel;
  - toren: de deur van 1,6 m, zijvensters onder de luifel, vensters boven de luifel en een galmgat aan drie kanten van de schacht;
  - zaal: grote vensters van 1,8 m, vier in de westgevel en drie in het vrije deel van de oostgevel;
  - westgevel van de aanbouw: vier kleine vensters van 0,85 m.

Geschat uit foto's en aannames:
- de maten en hoogtes van de toren (schachtbreedte, luifel, afdekking, kroonlijst). Ze komen uit een foto recht van voren, geijkt op de gevelbreedte, de goot en het AHN;
- de vensters en deur in de voorgevel en de toren (dezelfde foto);
- de verdeling van de westgevel in vier traveeën en de vensters daar (schuine foto's van de westkant);
- de vensters in de oostgevel: daarvan is geen foto gevonden, ze zijn gespiegeld van de westgevel;
- het aantal zijden van de spits (foto's: vier vlakken met graten op de hoeken) en de vorm van de uitzwenkende voet.

Weggelaten:
- de stenen dekplaten, de kopstukken onder aan de topgevels, de smalle vensters naast de toren en de donkere plint (minder dan 0,3 m reliëf of smaller dan 0,9 m);
- de bol en de windvaan op de spits, de ventilatiepijp op het dak en de lichtkoepel op het platte dak (kleiner dan 0,9 m);
- vensters in de zuid- en oostgevels van de aanbouw: daarvan zijn geen foto's gevonden.

- Printbestanden: `gereformeerde-kerk-vlagtwedde-1-100.stl` en `gereformeerde-kerk-vlagtwedde-1-1000.stl`.
- BAG-pand: 0048100000002317 (zaal, toren en aanbouwen).
- Controle:
  - een 1:1000-export met ondersteuning van 45° vult minder dan 3 % bij, ook per doorsnede;
  - het PDOK-pand verdwijnt met de landmarkmodellen aan (7 tegen 8 PDOK-gebouwen in de uitsnede);
  - het PDOK-maaiveld ligt binnen de muren 0,32 tot 0,57 m boven de voet van het model (mediaan 0,48).
- [Controle op de kaart](http://localhost:3000/kaart/53.02395/7.13398/200/1x1/0).
- Bronnen:
  - [Reliwiki](https://reliwiki.nl/index.php/Vlagtwedde,_Vledderkamp_60_-_Gereformeerde_Kerk): gegevens en foto's van de voorgevel, de westgevel en de aanbouw;
  - [OpenStreetMap](https://www.openstreetmap.org/way/286762104);
  - [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0048100000002317);
  - het AHN (PDOK WCS) en de PDOK-luchtfoto.
