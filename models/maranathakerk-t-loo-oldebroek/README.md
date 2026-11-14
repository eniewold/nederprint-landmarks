# Maranathakerk ('t Loo)

De Maranathakerk staat aan de Verlengde Looweg 25 in 't Loo, een buurtschap zo'n zes kilometer ten oosten van Oldebroek (gemeente Oldebroek). Het is een hervormde zaalkerk van 1918: de eerste steen werd op 12 april 1918 gelegd. De kerk heeft geen monumentstatus. Sinds 1995 staat er een klokkenstoel op de voorgevel (Reliwiki).

De kerkzaal ligt onder een zadeldak tussen twee topgevels. De voorgevel is naar de weg gericht en heeft twee rondboogvensters, een ingangsportaal met een eigen zadeldakje en de klokkenstoel met een leien spits op de top. Aan de noordzijde staat een dwarsvleugel met een schild naar het noorden. Daarachter liggen een plat gedekte tussenbouw en een lange westvleugel onder een zadeldak met schilden; dat deel heeft in de BAG bouwjaar 1996.

## Bestanden

- `maranathakerk-t-loo-oldebroek.glb`: één node `building:kerk`, meters, Y omhoog.
- `maranathakerk-t-loo-oldebroek.json`: catalogusitem.
- `maranathakerk-t-loo-oldebroek-1-1000.stl` en `maranathakerk-t-loo-oldebroek-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 192828,84, 495852,96 in de kerkzaal, op het maaiveld op NAP +5,05. Volgens het AHN ligt het maaiveld rond het gebouw op NAP +5,0 (oost- en zuidkant) tot 5,3 (westkant). De catalogus heeft vijftien `groundSamplePoints` op 0,7 m buiten de gevels.

De X-as loopt langs de nok van de kerkzaal naar de voorgevel (oostnoordoost): 31,4 graden in RD. Dat is de hoek van de nok in de 3D BAG (31,3) en van de noord- en westmuren in de BAG (31,4). +Y wijst naar het noordnoordwesten.

## Onderdelen

- **Kerkzaal**: 20,6 bij 8,9 m.
  - De zaal loopt 2,5 m door in het BAG-pand van 1996, want het dak loopt daar ongebroken door.
  - Zadeldak als planvergelijkingen uit het AHN (vlakfit rms 0,04): helling 43,2 graden (3D BAG 42,7), nok op NAP +13,28, goten op +9,1.
  - Topgevels aan beide kopse kanten.
- **Klokkenstoel** (1995) op de top van de voorgevel, gemeten op de frontale foto van 2023:
  - een gemetselde voet van 1,23 m;
  - een stoel van 1,0 m breed en 1,8 m hoog;
  - een lijst van 1,23 m;
  - een vierzijdige spits met een uitlopende voet tot NAP +17,35.
- **Ingangsportaal**: 3,5 m breed, met een zadeldakje van 37 graden (goot 2,4 m, nok 3,77 m boven het maaiveld) en een open voorzijde als nis.
- **Dwarsvleugel** (BAG 6491): 6,3 bij 8,2 m. Zadeldak van 45 graden met de nok op NAP +12,6 en een schild van 56 graden naar het noorden.
- **Tussenbouw** (BAG 6485 en een strook van 6491): plat dak op NAP +8,22.
- **Westvleugel** (BAG 6485): 19,2 bij 9,6 m.
  - Zadeldak van 45 graden met de nok op NAP +13,12 en goten op +8,3.
  - Een schild aan beide uiteinden (AHN 1,70 en 1,61 per meter).
- **Schoorsteen** op de noordmuur bij de westgevel (AHN NAP +13,2) en een **ontluchting** naast de nok (AHN NAP +14,3).
- **Vensters als blinde nissen** met een spitse top van 45 graden, voor de rondboogvensters:
  - voorgevel: twee vensters naast het portaal;
  - noordmuur van de zaal: twee vensters;
  - zuidmuur: zes vensters;
  - dwarsvleugel: één venster in de oostgevel.

## Vervangen panden

Het model vervangt twee BAG-panden:

- `0269100000006491` (1918): de kerk;
- `0269100000006485` (1996): de tussenbouw en de westvleugel.

De BAG-grens tussen die twee loopt dwars door de daken: het dak van de kerkzaal loopt door in 6485 en de oostpunt van de westvleugel ligt in 6491. Met maar één van de twee panden zou de PDOK-reconstructie van het andere door het model heen steken. Het losse bijgebouwtje `0269100000006498` (1993, 13 m²) ten noorden van de zaal blijft staan.

## Geschat en weggelaten

**Geschat:**

- de klokkenstoel en het portaal: uit de frontale Commons-foto van 2023, geschaald op de gevelbreedte. Het AHN ziet de open stoel maar half (hoogste punt NAP +14,9).
- de diepte van het portaal: 1,5 m.
- de vensters in de zuidmuur: aangenomen, zes op een steek van 3 m. Die kant staat achter bomen en er is geen foto van.
- de schilden van de dwarsvleugel en de westvleugel: de vlakfit is daar onrustig, daarom met de goot rondom op dezelfde hoogte.

De frontale foto doet de topgevel flauwer lijken (37 graden) dan het dak in het AHN en de 3D BAG (43 graden). Het model volgt het AHN.

**Weggelaten:**

- de galmgaten van de klokkenstoel: als nis lieten ze op 1:1000 hoekstijlen van 0,2 m over, en die vult de export op;
- het uurwerk, de naamplaat en de windhaan: minder dan 0,3 m reliëf of dunner dan 0,9 m;
- een klein element van 0,6 m op de top van de westgevel (AHN NAP +13,9);
- vensters in de westvleugel en de tussenbouw: er is geen foto van die kanten.

## Controle

- Eén gesloten solid (genus 0); de printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe.
- Een 1:1000-export met en zonder landmarks: de twee PDOK-panden verdwijnen (10 naar 8 gebouwen). De voet ligt mediaan 0,44 m onder het PDOK-maaiveld (min 0,29, max 0,67).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/'t_Loo_-_Verlengde_Looweg_21_-_Maranatha>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/File:Oldebroek_Het_Loo_Kerk_Maranatha.jpg> (HenkvD, 2023)
- OpenStreetMap: <https://www.openstreetmap.org/way/282392083>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000006491>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
