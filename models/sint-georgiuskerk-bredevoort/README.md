# Sint-Georgiuskerk (Bredevoort)

De rooms-katholieke Sint-Georgiuskerk in Bredevoort (gemeente Aalten) is een neogotische kerk van baksteen, ontworpen door Alfred Tepe (1874) en gebouwd in 1875-1876. Ze is in 1876 ingewijd en is een gemeentelijk monument. De kerk staat op de voormalige courtine tussen twee bastions van de vesting en ligt daardoor iets hoger dan de straten eromheen (Wikipedia). Het is een ander gebouw dan de hervormde Sint-Joriskerk in hetzelfde stadje (model `sint-joriskerk-bredevoort`).

De kerk is een kruiskerk. Het eenbeukige schip en het koor met driezijdige sluiting liggen onder één steil zadeldak. Het dwarsschip heeft een even hoge nok en topgevels met schouderstukken en een pinakel. Tegen de zuidkant van het koor staat een lage sacristie. Aan de noordoostkant staat de voortoren met hoeksteunberen, een klokkenverdieping en een achtkante naaldspits.

## Bestanden

- `sint-georgiuskerk-bredevoort.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-georgiuskerk-bredevoort.json`: catalogusitem.
- `sint-georgiuskerk-bredevoort-1-1000.stl` en `sint-georgiuskerk-bredevoort-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 239486,65, 439996,31 in het schip, op het maaiveld op NAP +28,0. Volgens het AHN ligt het maaiveld rond de kerk op NAP +27,8 tot 28,2. De catalogus heeft twaalf `groundSamplePoints` op 0,5 tot 1,0 m buiten de gevels en `groundOffsetMetres` -0,5. De onderkant van het model ligt 1,0 m onder de oorsprong.

De X-as loopt langs de nok van het koor naar de toren (noordoost): 50,6 graden in RD. Dat is de richting van de BAG-gevels (50,1 tot 50,7 graden) en van de nok van het schip in de 3D BAG (50,3 tot 50,8 graden). +Y wijst naar het noordwesten.

## Onderdelen

- **Schip en koor**:
  - Eén zadeldak van 50,7 graden (helling 1,22; 3D BAG 50,4 tot 50,8), met de nok op NAP +41,9 (AHN 41,7 tot 42,0) en de goten op +37,0. Het dak loopt door tot de nok van het dwarsschip, zodat de kruising kilgoten heeft.
  - Het schip is 8,1 m breed en heeft drie traveeën met steunberen en hoge spitsboogvensters. Aan de noordkant loopt het dak naast de toren door tot de voorgevel van de toren (BAG; AHN 37 tot 39 m).
  - Op beide dakvlakken van het schip staat een dakkapel bij het dwarsschip.
  - De topgevel van het schip staat naast de toren 0,45 m boven het dak, met schouderstukken op de hoeken.
  - Het koor heeft een driezijdige sluiting met schilden in de helling van het schip, met steunberen op de hoekpunten en een venster in elk vlak.
- **Dwarsschip**:
  - 5,95 bij 15,1 m, met een zadeldak van 59,5 graden (3D BAG 59,0 tot 60,1). De nok ligt op NAP +42,0 en de goten op +36,9.
  - Topgevels 0,45 m boven het dak, met een schouderstuk op elke hoek, een pinakel op de top en schuine steunberen op de hoeken.
  - In elke kopgevel een groot spitsboogvenster en een smal venster in de top.
- **Sacristie**: 5,5 bij 4,2 m tegen de zuidkant van het koor, met een zadeldak van 48 graden (3D BAG 48 tot 49), de nok op NAP +33,8 en een schild aan de achterkant. Er zitten twee vensters in de zuidoostgevel en een in de achtergevel.
- **Toren**:
  - 4,5 m in het vierkant (BAG-voorgevel en AHN-omhullende).
  - De onderbouw gaat tot NAP +41,4, met twee haakse steunberen op elke voorhoek, de deur, een groot venster en een paar smalle spitsboognissen.
  - De klokkenverdieping is 0,1 m ingesprongen, met twee galmgaten per zijde.
  - Op NAP +46,4 zit een kraag van 0,25 m. Daarop staat een uitgebogen voet tot +48,0 en een achtkante naald tot NAP +62,0 (AHN-top 61,0; foto 62,1 zonder kruis).
- **Aanbouw van 2013**: plat blok op NAP +31,35 (AHN-mediaan binnen de contour 31,33) op de BAG-contour, om de noordwestkop van het dwarsschip heen.

## Vervangen panden

- `0197100000018793` (bouwjaar 1876): de kerk met toren en sacristie.
- `0197100000046358` (bouwjaar 2013): de lage aanbouw aan de noordwestkant. Dit is een eigen pand, maar de PDOK-reconstructie heeft in de hoek van koor en dwarsschip punten van de kerkgoot meegenomen. Daardoor staat daar een pijler tot circa NAP +37,9, terwijl het dak in het AHN op +31,3 ligt. Het model neemt het pand daarom over als eenvoudig blok op de AHN-hoogte.

De andere buurpanden liggen minstens 2 m van het model en meer dan 9 m van de kerk.

## Geschat en weggelaten

**Geschat:**

- de geledingen van de toren (NAP +41,4 en de kraag op +46,4), de voet van de spits en de breedte van de naald. Deze komen uit een zijfoto, geschaald op de goot en nok van het schip, en zijn getoetst aan de AHN-omhullende.
- de vensters, deuren, dakkapellen, schouderstukken, pinakels en steunberen: positie en maat van de foto's.
- het schild van de sacristie: uit het AHN (32,1 tot 32,7 m vlak achter de gevel), want de 3D BAG heeft hier alleen twee dakvlakken.

**Weggelaten:**

- het kruis met windvaan op de spits en de wijzerplaten: dunner dan 0,9 m of minder dan 0,3 m reliëf;
- maaswerk, waterlijsten en friezen: minder dan 0,3 m reliëf;
- de lichtkoepels en randen van de aanbouw van 2013: kleiner dan 0,9 m of niet herkenbaar in het AHN.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt geen meetbaar volume toe, ook niet in de doorsneden.
- Een 1:1000-export met en zonder landmarks: beide PDOK-panden verdwijnen (42 naar 40 gebouwen).
- De voet van de kerk ligt mediaan 0,53 m onder het PDOK-maaiveld (max 0,79 aan de voorkant van de toren). Onder de aanbouw van 2013 ligt het PDOK-terrein tot 0,3 m lager dan de oorsprong, maar het blok loopt tot 1,0 m onder de oorsprong door en zweeft dus niet.

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Sint-Georgiuskerk_(Bredevoort)>
- Wikidata: <https://www.wikidata.org/wiki/Q1997658>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Georgiuskerk,_Bredevoort>
- RCE-foto's: <https://commons.wikimedia.org/wiki/File:Exterieur_-_Bredevoort_-_20041786_-_RCE.jpg> en <https://commons.wikimedia.org/wiki/File:Exterieur_-_Bredevoort_-_20041787_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/44134811>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000018793>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
