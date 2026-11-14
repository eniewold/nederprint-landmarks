# Sint-Petruskerk (Twijzel)

De Sint-Petruskerk staat aan de Tsjerkebuorren 15 in Twijzel (gemeente Achtkarspelen), op een omheind kerkhof dat iets boven de straat ligt. De kerk is in 1692 herbouwd als vervanging van een middeleeuwse voorganger. De bakstenen toren is van de vroege 13e eeuw, werd in 1787 deels herbouwd en kreeg toen een zadeldak. Ze is rijksmonument 7054 (Wikipedia, Reliwiki met de omschrijving van de Rijksdienst).

Het is een zaalkerk met een driezijdige koorsluiting. De spitsboogvensters staan in diepe spitsboognissen. Op de hoeken tussen schip en koor staan lisenen. Aan de zuidkant zit het ingangsportaal uit 1692: een deuromlijsting met een frontonnetje. De westtoren heeft een zadeldak tussen twee topgevels, met een topstuk op elke gevel, hoekblokken op de goot en rondboogvormige galmgaten.

## Bestanden

- `sint-petruskerk-twijzel.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-petruskerk-twijzel.json`: catalogusitem.
- `sint-petruskerk-twijzel-1-1000.stl` en `sint-petruskerk-twijzel-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 202817,0, 583929,3 in het schip, op het maaiveld op NAP +4,3. Volgens het AHN ligt het maaiveld rond de kerk op NAP +4,1 tot 4,5, bij de toren iets hoger.

De X-as loopt langs de as naar het koor (oost): 5,6 graden in RD. De langsmuren van het BAG-pand lopen op 5,54 en 5,61 graden, de nok in de 3D BAG op 5,85 en de torennok op 5,53. +Y wijst naar het noorden.

## Onderdelen

- **Schip** (BAG): 8,49 m breed. De westmuur loopt scheef tegen de toren aan, het koor sluit met drie zijden van 3,7 tot 4,1 m.
- **Zadeldak** als planvergelijkingen uit de 3D BAG (LoD2.2) en het AHN:
  - nok op NAP +15,8 (3D BAG 15,72 tot 15,82, AHN 15,7 tot 15,8);
  - goot op NAP +10,25 (3D BAG 10,12 tot 10,38), helling 52,6 graden (3D BAG 52,0 en 52,8);
  - drie koorschilden van dezelfde goot naar het nokeind boven de koorhoeken (3D BAG 56 tot 58 graden).
- **Lisenen** op de hoeken tussen schip en koor: 0,6 m breed, 0,2 m vooruit, tot onder de goot.
- **Ingangsportaal** in de zuidmuur: omlijsting van 1,9 m breed en 0,3 m vooruit tot 2,9 m boven het maaiveld, met een fronton tot 3,6 m en de deur als nis van 1,0 m breed.
- **Toren** (BAG, AHN): 4,7 bij 5,17 m. Zadeldak met de nok langs de as op NAP +27,2 (3D BAG 27,18 tot 27,28) en de goten op NAP +23,45, helling 55 graden (3D BAG 55,0 tot 55,6).
- **Topstukken** op de top van beide topgevels: 0,9 bij 1,0 m, tot NAP +28,1 (AHN 27,8 op de oostgevel). **Hoekblokken** op de vier gevelhoeken: 0,9 m in het vierkant, tot NAP +24,9.
- **Vensters en galmgaten als blinde nissen** van 0,4 m diep, met een spitse top van 45 graden:
  - schip: vier vensternissen van 1,5 m per langsmuur, van 2,0 tot 5,3 m boven het maaiveld;
  - koor: een nis in elke zijde (zuidoost en noordoost met glas in lood, oost blind);
  - toren: galmgaten van 1,0 m in alle vier gevels (NAP +19,5 tot 21,4) en een tweede opening in de oostgevel vlak boven de nok van het schip.

## Geschat en weggelaten

**Geschat:**

- de plaats en maten van de vensters, de deur en het portaal, uit een frontale foto van de zuidkant (circa 26 px/m) en schuine foto's;
- de noordmuur is niet goed gefotografeerd en heeft dezelfde vier vensternissen als de zuidmuur gekregen;
- de topstukken, hoekblokken en galmgaten van de toren, uit foto's van de zuid- en westkant; de hoekblokken zijn tot 0,9 m verbreed.

**Weggelaten:**

- de witte bakgoot en de dakoverstekken, de rondboog- en zigzagfriezen onder de torengoten, de muurankers en de waterlijsten: minder dan 0,3 m reliëf;
- de windwijzers op toren en koor: dunner dan 0,9 m;
- de rondboogvormige galmgaten staan als spitse nissen in het model. Een ronde nis zou een overhang geven.

## Controle

Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met 45 graden overhang geeft minder dan 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 13 tegen 14 gebouwen. De buurpanden staan los van de kerk. Het PDOK-maaiveld binnen de muren ligt 0,46 tot 0,87 m boven de voet, mediaan 0,61. `groundOffsetMetres` staat op -0,3. De maaiveldpunten liggen langs beide langsmuren, voor de koorzijden en rond de toren.

## Bronnen

- [Wikipedia: Sint-Petruskerk (Twijzel)](https://nl.wikipedia.org/wiki/Sint-Petruskerk_(Twijzel))
- [Reliwiki: Twijzel, Tsjerkebuorren 15 - Petruskerk](https://reliwiki.nl/index.php/Twijzel,_Tsjerkebuorren_15_-_Petruskerk)
- [Rijksmonumentenregister 7054](https://monumentenregister.cultureelerfgoed.nl/monumenten/7054)
- [Wikimedia Commons: Sint-Petruskerk (Twijzel)](https://commons.wikimedia.org/wiki/Category:Sint-Petruskerk_(Twijzel))
- [OpenStreetMap way 49375333](https://www.openstreetmap.org/way/49375333)
- BAG-pand 0059100000822851 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000822851)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
