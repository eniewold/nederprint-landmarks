# Sint-Hubertuskerk (Alem)

De Sint-Hubertuskerk staat aan de Sint Odradastraat 7 in Alem (gemeente Maasdriel). Het is een eenbeukige neogotische kruiskerk van architect A. van Veggel, gebouwd van 1872 tot 1875 in de trant van de stucadoorsgotiek. De kerk is een gemeentelijk monument. Na de sluiting in 2017 is ze overgedragen aan de Stichting Het Alems Kerkje en in gebruik als culturele ontmoetingsplek (Reliwiki).

Het schip ligt onder een steil zadeldak. Op de kruising staan korte dwarsarmen met topgevels, een groot maaswerkvenster en pinakels op de hoeken. Het koor is smaller dan het schip en heeft een driezijdige sluiting. Aan de zuidkant van het koor staat een sacristie met een eigen zadeldak en een lage aanbouw. Voor de westgevel staat de toren met vier wimbergen en een achtzijdige naaldspits.

## Bestanden

- `hubertuskerk-alem.glb`: één node `building:kerk`, meters, Y omhoog.
- `hubertuskerk-alem.json`: catalogusitem.
- `hubertuskerk-alem-1-1000.stl` en `hubertuskerk-alem-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 151704,61, 422214,34 in het schip, op het maaiveld op NAP +8,2. Volgens het AHN ligt het maaiveld rond de kerk op NAP +8,0 (oostkant) tot 8,3 (westkant). De catalogus heeft twaalf `groundSamplePoints` op 0,7 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,36.

De X-as loopt langs de nok naar het koor (oost): 5,0 graden in RD. Dat is de richting van de nok in het AHN (vlakfit van beide schipdaken, rms 0,06) en in de 3D BAG (5,3). De BAG-muren staan op 3,9 graden; de rechthoeken van het model volgen de BAG-maten gemiddeld over de lengte. +Y wijst naar het noorden.

## Onderdelen

- **Schip**: 14,9 bij 11,7 m.
  - Zadeldak als planvergelijkingen uit het AHN: helling 51,3 graden (3D BAG 51,2), nok op NAP +27,49, goten op +20,2.
  - Vier traveeën met spitsboogvensters als nissen en lisenen ertussen, aan beide langsgevels (RCE-foto van de noordgevel).
  - Hoekpijlers aan de westgevel met pinakels tot NAP +19,0 (AHN 18,3).
- **Dwarsarmen**: 6,1 m breed, 13 m van gevel tot gevel.
  - Eén dwarsdak van 63,8 graden met de nok op NAP +27,68 en goten op +21,5 (AHN-fit 1,94 tot 2,14 per m; 3D BAG 62,5 tot 65).
  - In elke topgevel een maaswerkvenster van 2,6 m breed en een oculus (als ruit, zodat de nis printbaar blijft).
  - Hoekpijlers op de vier buitenhoeken met pinakels tot NAP +24,0.
- **Koor**: 7,4 m breed, met een driezijdige sluiting tot 8,5 m achter de dwarsarmen.
  - Zadeldak van 63,4 graden met de nok op de hoogte van het schip en goten op NAP +20,05.
  - De sluiting heeft drie schilden van 70 tot 72 graden (3D BAG 69,3 tot 72,2).
  - Twee vensters aan de noordzijde, twee boven de sacristie aan de zuidzijde en één in elk schuin vlak van de sluiting; lisenen tussen de traveeën en op de hoeken.
- **Sacristie**: 6,3 bij 4,0 m tegen de zuidkant van het koor.
  - Zadeldak van 38,7 graden met de nok op NAP +13,6 en goten op +12,0 (3D BAG 35,8 tot 39,9).
  - Twee vensters in de zuidmuur.
  - Een lessenaarsaanbouw aan de oostkant, met het dak van NAP +11,8 aflopend naar +10,6.
- **Westtoren**:
  - een onderbouw van 6 m breed tot NAP +20,5 met hoekpijlers aan de voorkant en pinakels tot +23,5 (AHN 22 tot 25);
  - de romp van 3,3 bij 4,2 m tot de versnijding op +28,0, met een spitsboogvenster op drie zijden;
  - de klokkenverdieping 0,15 m ingesprongen, met galmgaten op vier zijden en de goot van de wimbergen op +31,6;
  - vier wimbergen tot +36,0;
  - een achtzijdige naaldspits tot NAP +44,5.
  - In de voorgevel het portaal en een venster als nissen.

## Vervangen panden

Het model vervangt het BAG-pand `0263100000014781` (bouwjaar 1874): kerk, toren en sacristie liggen samen in dat pand. De buurpanden raken het model niet.

## Geschat en weggelaten

**Geschat:**

- de maten van de toren. De romp is in het AHN breder (4,2 m) dan diep (3,3 m), gemeten aan de rand van de punten boven de nok; de BAG zet de voorgevel van de onderbouw op 0,15 m voor die van de romp. De hoogtes van de versnijding en de wimbergen komen uit de verhoudingen op de foto's van 2010 en 2018, getoetst aan het AHN (goot 30,5 tot 32,8, wimbergen rond 36).
- de spitshoogte: het AHN meet NAP +43,6 op 0,45 m van de top; het model neemt +44,5.
- de vensters, lisenen en pinakels: positie en maat van de RCE-foto van de noordgevel en de foto's van 2010 tot 2018. De vensters aan de zuidzijde zijn aangenomen gelijk aan die aan de noordzijde.
- de nok van het koor: op de hoogte van het schip, zoals op de foto's. Het AHN-profiel ligt daar 0,2 tot 0,6 m lager naar de sluiting toe.

Volgens Reliwiki werd de neogotische geveltoren in 1963 verwijderd en kwam er later een nieuwe gevel. Op de oudere RCE-foto staat een toren met een open lantaarn, op alle foto's van 2010 tot 2018 en in het AHN de huidige toren met wimbergen en naaldspits. Het model volgt de huidige toestand.

**Weggelaten:**

- het kruis op de spits en de uurwerken: dunner dan 0,9 m of minder dan 0,3 m reliëf;
- het maaswerk in de vensters en de rondboogfriezen onder de goten: minder dan 0,3 m reliëf;
- de dakgoten en een overstek van de goot.

## Controle

- Eén gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden voegt minder dan 3 % volume toe, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (24 naar 23 gebouwen). De voet ligt mediaan 0,60 m onder het PDOK-maaiveld (min 0,45, max 0,72).

## Bronnen

- Reliwiki: <https://reliwiki.nl/index.php/Alem,_Sint_Odradastraat_7_-_Hubertus>
- Wikimedia Commons: <https://commons.wikimedia.org/wiki/Category:Sint-Hubertuskerk_(Alem)>
- RCE-foto van de noordgevel: <https://commons.wikimedia.org/wiki/File:Exterieur_-_Alem_-_20005534_-_RCE.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/272026648>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0263100000014781>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
- PDOK-luchtfoto: <https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0>
