# Sint-Antoniuskerk (Peazens)

De Sint-Antoniuskerk in Paesens (Peazens, gemeente Noardeast-Fryslân) is rijksmonument 31593. Volgens het register is het een romaans bakstenen kerkje met een halfrond gesloten koor dat vrijwel zonder inspringing in het schip overgaat. Wikipedia dateert de kerk omstreeks 1200; de BAG en het hek van het kerkhof geven 1250. In 1792 is de oude zadeldaktoren afgebroken en de kerk naar het westen verlengd. Sindsdien staat op de nok bij de westgevel een daktorentje.

Het schip loopt taps toe: 8,5 m breed bij de westgevel en 7,2 m bij het koor. Het heeft een pannendak van 53,5 graden, rondboogvensters en aan de zuidkant een deur in een gemetselde omlijsting. Het koor is halfrond en heeft een dak als halve kegel. Het daktorentje is met leien bekleed. Het heeft galmgaten, wijzerplaten en een ingesnoerde naaldspits, en het rust in de westgevel op een gemetselde schacht.

## Bestanden

- `sint-antoniuskerk-peazens.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-antoniuskerk-peazens.json`: catalogusitem.
- `sint-antoniuskerk-peazens-1-1000.stl` en `sint-antoniuskerk-peazens-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 201423,5, 601960,6, op de nok halverwege de kerk, op NAP +2,9. Dat is het maaiveld van het kerkhof op de terp. Het AHN geeft langs de langsgevels 2,8 tot 3,1, voor de westgevel 3,0 tot 3,1 en achter het koor 2,5 tot 2,7.

De X-as loopt langs de nok naar het oosten, op -5,3 graden in RD. Die richting komt uit de nok in het AHN en de dakvlakken in de 3D BAG. +Y wijst naar het noorden. De langsgevels van het BAG-pand staan op -3,15 graden (zuid) en -6,92 graden (noord).

## Onderdelen

- **Schip**: de contour komt uit de BAG. De westgevel, de zuidgevel en de noordgevel lopen tot het koor.
- **Dak**: twee planvergelijkingen, gefit op het AHN-DSM (rmse 0,06 m). Beide hellingen staan op 1,35, dat is 53,5 graden. De vlakken lopen niet evenwijdig aan hun gevels:
  - de nok zakt van NAP +13,1 bij de westgevel naar +12,75 bij het koor (3D BAG: 13,0 en 12,62);
  - de zuidgoot loopt naar het oosten op van NAP +7,3 naar 8,15;
  - de noordgoot loopt op van NAP +7,35 naar 7,6.
- **Goten**: 0,3 m overstek met een dakplaat van 0,35 m op een kraag van 45 graden. Ze volgen de dakvlakken.
- **Koor**: een halve cirkel met straal 3,6 m. Alle BAG-punten van de koorwand liggen op 3,59 tot 3,60 m van het middelpunt. Het dak is een halve kegel met de top op de nok (NAP +12,73) en een helling van 1,4. Het DSM geeft tussen r = 1 en 3 m 11,2 naar 8,4. De dakvoet ligt op r = 3,9 m, met een kraag eronder.
- **Daktoren**:
  - een gemetselde schacht van 2,8 m breed, 0,2 m voor de westgevel, van de grond tot NAP +12,3;
  - daarop een leien torenlichaam van 2,7 m, met per zijde een galmgat en op de zuid- en westzijde een wijzerplaat;
  - een kroonlijst op NAP +15,6 tot 15,85 met 0,2 m overstek;
  - een ingesnoerde spits: vierkante voet, schuine hoekvlakken naar een achtkant met straal 1,0 m op NAP +17,6, en een naald tot NAP +21,9. Het DSM geeft 21,9 op de middelste pixel en 19,7 / 18,6 / 17,8 op r = 0,5 / 0,7 / 1,0 m.
- **Zuidgevel**:
  - een rondboogdeur van 1,0 m in een gemetselde omlijsting van 2,0 m breed en 0,25 m diep, met een klein venster erboven;
  - vijf rondboogvensters van 0,85 m;
  - een klein hoog venster;
  - de oostdeur met bovenlicht.
- **Noordgevel**: vier vensters: een klein rondboogvenster, een smal venster, een middelgroot venster en een groot venster bij het koor.
- **Koor**: een dichtgemetselde rondboog in het zuidoosten en twee kleine rondboogvensters.
- **Westgevel**: een oculus van 0,7 m op de schacht.
- **Nissen**: vensters en deuren zijn blinde nissen van 0,3 tot 0,6 m diep met een top van 45 graden.

## Geschat en weggelaten

**Geschat:**

- de plaatsen en maten van de vensters, deuren en de deuromlijsting. Ze komen uit foto's van de zuid- en noordkant. De noordgevel is het minst zeker: daarvan is alleen een schuine RCE-foto beschikbaar.
- de hoogtes van de schacht (NAP +12,3) en de onderkant van het leien torenlichaam. Ze komen uit de foto uit het zuidwesten, geschaald op de kroonlijst in het DSM.
- de wijzerplaat op de westzijde.
- de verhouding tussen voet en naald van de spits.

**Weggelaten:**

- bol, kruis en windhaan op de spits, en de makelaar op het koordak;
- de kleine dakramen en de ontluchtingspijp in het dak;
- de dichtgemetselde bogen in de zuidgevel, de muurankers en de vensteromlijstingen: minder dan 0,3 m reliëf;
- het houten schuurtje tegen het koor. Dat is een apart BAG-pand (1970100011116151) en blijft als PDOK-gebouw staan;
- de grafstenen, de hagen en het hek rond het kerkhof.

## Controle

Het model is één gesloten solid (genus 0), ook na het inlezen van de GLB. De printcontrole op 1:1000 met 45 graden overhang blijft onder 3 % volumetoename, ook per doorsnede.

In een export op 1:1000 met en zonder landmarkmodellen verdwijnt het PDOK-pand: 43 tegen 44 gebouwen. Het PDOK-maaiveld binnen de muren ligt 0,52 tot 0,94 m boven de voet, mediaan 0,79.

## Bronnen

- [Rijksmonumentenregister 31593](https://monumentenregister.cultureelerfgoed.nl/monumenten/31593)
- [Wikipedia: Sint-Antoniuskerk (Paesens)](https://nl.wikipedia.org/wiki/Sint-Antoniuskerk_(Paesens))
- Foto's op Wikimedia Commons ([Category:Sint-Antoniuskerk (Peazens)](https://commons.wikimedia.org/wiki/Category:Sint-Antoniuskerk_(Peazens))):
  - 2023 Peazens, Sint-Antoniustsjerke.jpg en 2023 Peazens, Antoniustsjerke.jpg
  - Sint-Antoniuskerk Paesens.jpg, Dongeradiel Paezens Tsjerke.JPG, Paesens St. Martinuskerk-23.JPG
  - Paesens-Moddergat. 04-04-2023. (actm.) 11 tot 21
  - Exterieur naar het zuid-westen, Kerk - Paesens - 20181477 - RCE.jpg
  - Exterieur noordzijde, kerk - Paesens - 20181479 - RCE.jpg
  - Oostzijde exterieur - Paesens - 20181480 - RCE.jpg
  - Kerk vanuit het zuiden en vanuit het noorden - Paesens - 20181871 - RCE.jpg
- [OpenStreetMap way 44925362](https://www.openstreetmap.org/way/44925362)
- BAG-pand 0058100000204554 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000204554)
- AHN dsm_05m en dtm_05m en de luchtfoto via PDOK
