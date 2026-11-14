# Sint-Hippolytuskerk (Middelstum)

De Sint-Hippolytuskerk van Middelstum (rijksmonument 29894) is een laatgotische bakstenen kruiskerk uit de 15e eeuw, mogelijk gebouwd in opdracht van Onno van Ewsum. In 1523 liet zijn zoon Wigbold van Ewsum de kerk tot kruiskerk vergroten; de sacristie aan de noordkant kwam waarschijnlijk in de 16e eeuw. De westtoren heeft drie geledingen met spitsboogvormige spaarvelden en een tentdak met een open lantaarn en koepeltje, waarin het carillon van François Hemony (1662) hangt. De kerk is sinds 2014 van de Stichting Oude Groninger Kerken. De BAG noemt 1870 als bouwjaar; dat is niet het bouwjaar van de kerk.

## Bestanden

- `st-hippolytuskerk-middelstum.glb`: kaartmodel in meters met één gesloten node, `building:kerk`.
- `st-hippolytuskerk-middelstum.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `st-hippolytuskerk-middelstum-1-1000.stl` en `st-hippolytuskerk-middelstum-1-100.stl`: printmodellen in millimeters, één deel.
- Generator: `scripts/generate-st-hippolytuskerk-middelstum.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (238516,2; 596438,0), midden in de viering, op NAP +2,95 m (AHN-DTM: oost 2,94, langs schip, dwarsarmen en koor 3,0 tot 3,25, west van de toren 2,55).

- Lokale +X loopt langs de as naar het oosten, 4,11 graden ten noorden van oost (xAxis 0,997428; 0,071672). Die richting komt uit de nokken van schip en koor in het AHN-DSM en de langsgevels van de BAG.
- Lokale +Y wijst naar het noorden. De toren staat op -X, de sacristie op +X en +Y.
- De voet ligt op -0,6 m. De twaalf maaiveldpunten liggen 0,8 m buiten de langsgevels van schip en koor, voor beide dwarsarmen en voor de oostkant; het lagere maaiveld west van de toren valt erbuiten, zodat de kerk niet wegzakt.
- `groundOffsetMetres` is -0,55. Het PDOK-terrein onder de kerk ligt ongeveer 0,5 m lager dan op de maaiveldpunten (de 3D BAG geeft maaiveld 2,5); met offset 0 zweefde de voet tot 0,22 m.

Het model vervangt BAG-pand 0024100000148756: kerk, toren en sacristie zijn samen één pand. Er raken geen andere panden het model.

## Onderdelen

- **Schip**: drie traveeën van 5,4 m, 10,94 m breed (BAG), van de toren (u -21,25) tot de viering (u -5,0).
- **Koor**: twee traveeën tot u 15,5, met een driezijdige sluiting tot u 18,69.
- **Daken**: zadeldak van schip en koor met de nok op NAP +21,4 m en 1,52 m per m (56,7 graden), goten op NAP +13,1 m. De sluiting heeft drie vlakken van 2,14 m per m (65 graden) vanaf dezelfde goot.
- **Dwarsschip**: armen van u -5,0 tot 5,3 en v -12,2 tot 12,37, zadeldak met de nok op NAP +21,2 m en 1,57 m per m, goten ook op NAP +13,1 m. Kilgoten waar de daken elkaar snijden.
- **Topgevels** van de dwarsarmen: 0,6 m dik, 0,35 m boven de dakvlakken.
- **Goten**: overstek van 0,3 m rondom schip, koor, sluiting en dwarsarmen, met de onderkant als kraag van 45 graden.
- **Sacristie**: u 5,3 tot 11,8 en v 5,47 tot 12,1 tegen het noorderdwarsarm en het koor. Lessenaarsdak naar het oosten van NAP +12,6 tot 7,3 m (39 graden), met een goot aan de oostkant.
- **Steunberen**: op de travee-grenzen van schip en koor, diagonaal op de hoeken van de sluiting en aan de kopgevels van de dwarsarmen. Ze zijn 1,0 m breed en 0,8 m diep, tot NAP +10,4 m met een afzaat van 45 graden.
- **Dakkapellen**: twee kleine kapellen van 1,0 m op de zuidvlakken van schip en koor.
- **Toren**: 10,05 bij 9,51 m (BAG). De zuidgevel ligt in het verlengde van de zuidmuur van het schip.
  - Drie geledingen tot NAP +12,4, 21,8 en 31,3 m, elk 0,2 m terugliggend.
  - Tentdak met vier vlakken van 2,1 m per m (65 graden) vanaf de goot op NAP +31,3 m, 0,3 m overstek met een kraag van 45 graden.
  - Achtkante omloop (balustrade) tot NAP +39,2 m, open lantaarn tot 41,8 m met een rondboog per zijde, kroonlijst tot 42,1 m.
  - Ingezwenkt koepeltje en naald tot NAP +45,8 m.
- **Vensters en nissen**: een spitsboogvenster per travee in schip en koor (2,0 m breed), drie in de sluiting, een groot venster en een blind spitsboogveld met twee kleine nissen in elke kopgevel van het dwarsschip, vensters in de zijgevels van de dwarsarmen, drie rondboogvensters in de noordgevel van de sacristie. De toren heeft drie hoge spitsboognissen per gevel in de tweede en derde geleding (in de tweede niet aan de oostkant, achter het schip) en een spitsboogdeur met twee smalle nissen en een venster in de westgevel.

## Geschat en weggelaten

De contouren komen uit de BAG. Uit het AHN-DSM (0,5 m) en de 3D BAG (LoD2.2) zijn bepaald:

- de nokken, goten en hellingen van schip, koor, sluiting en dwarsschip (vlakfits);
- het lessenaarsdak van de sacristie;
- de goot en de hellingen van het tentdak van de toren;
- de hoogte van de kroonlijst van de lantaarn (DSM-plateau 41,7 tot 42,2 m) en de top (DSM-maximum 45,6 m).

Het maaiveld komt uit het AHN-DTM.

Uit foto's geschat zijn:

- de hoogtes van de banden tussen de torengeledingen en de terugsprongen van 0,2 m;
- de verhoudingen van omloop, lantaarn, koepeltje en naald;
- de plaats en maten van vensters, deuren, nissen en steunberen, en de plaats van de dakkapellen (ook uit de ortho).

Weggelaten op 1:1000:

- de pinakels op de topgevels en de windvaan (dunner dan 0,9 m);
- de wijzerplaten en de kleine dakkapellen op het tentdak;
- de opengewerkte balustrade en de open bogen van de lantaarn; die zijn een dichte omloop en nissen in een dichte lantaarn;
- de plint en de waterlijsten, dakgoten en regenpijpen;
- het hekwerk en de toegangspijlers van het kerkhof.

Alle bogen zijn als nis van 0,35 m diep gemodelleerd (de lantaarn 0,3 m), de spitsbogen met een top van 50 graden.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert:

- de positie en de BAG-vervanging;
- op 1:1000 het volume en de doorsneden na overhangopvulling (minder dan 3 % toename; gemeten 0,01 %).

Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Met het model staan er 11 PDOK-gebouwen in de uitsnede, zonder 12.

De voet ligt mediaan 0,72 m onder het PDOK-maaiveld (min 0,33, max 0,83).

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148756): de dakvlakken (LoD2.2).
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de dakvlakken, de toren en het maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): de plattegrond en de dakkapellen.
- [Rijksmonument 29894](https://monumentenregister.cultureelerfgoed.nl/monumenten/29894).
- [Wikipedia: Sint-Hippolytuskerk (Middelstum)](https://nl.wikipedia.org/wiki/Sint-Hippolytuskerk_(Middelstum)): de bouwgeschiedenis.
- [Reliwiki: Middelstum, Concordiaplein 1 - Hippolytuskerk](https://reliwiki.nl/index.php/Middelstum,_Concordiaplein_1_-_Hippolytuskerk): de toren en het carillon.
- [Wikimedia Commons: Sint Hippolytuskerk, Middelstum](https://commons.wikimedia.org/wiki/Category:Sint_Hippolytuskerk,_Middelstum): de plattegrond en foto's van alle kanten.
