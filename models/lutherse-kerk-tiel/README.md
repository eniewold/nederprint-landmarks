# Lutherse Kerk (Tiel)

De Sint-Caeciliakapel aan de Kerkstraat 34 (rijksmonument 35577). Het is een laatgotische eenbeukige kapel van het Caeciliaklooster, dat in 1496 werd gesticht. Het schip is uit de 15e eeuw. Het koor is hoger, stamt uit het begin van de 16e eeuw en heeft een driezijdige sluiting met een netgewelf. De kapel is in 1949 gerestaureerd en is sinds de 18e eeuw de kerk van de lutherse gemeente. De BAG geeft 1600 als bouwjaar. Volgens Reliwiki gebruikt een pinkstergemeente het gebouw nu ook.

## Bestanden

- `lutherse-kerk-tiel.glb`: één node `building:kerk`, meters, Y omhoog.
- `lutherse-kerk-tiel.json`: catalogusitem. Het vervangt BAG-pand 0281100000000201 en heeft 11 `groundSamplePoints` op 0,7 tot 1 m buiten de gevels: in de tuin aan de zuidkant, voor het portaal, aan de Kerkstraat, in de steeg aan de noordkant en in de tuin bij de aanbouw.
- `lutherse-kerk-tiel-1-1000.stl` en `lutherse-kerk-tiel-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-lutherse-kerk-tiel.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in RD 158294; 433063, bij de overgang van het schip naar het koor, op maaiveld NAP +7,1 m. De X-as loopt langs de nokken, van de westgevel naar de koorsluiting aan de Kerkstraat (`xAxis` [0,98481; -0,17365], -10,0 graden). Die richting is gemeten aan de nokken in de 3D BAG en de zuidmuur in de BAG. De zuidgevel met het portaal staat aan -Y. `groundOffsetMetres` is -0,3.

## Onderdelen en maten

- **Schip** van 17,6 m lang en 8,5 m breed (BAG). De goot ligt op 7,7 m (NAP 14,8) en de nok op 13,5 m (NAP 20,6). Het zuidelijke dakvlak helt 54,7 graden. Het noordelijke dakvlak helt 52,4 graden en loopt door over de lage aanbouw in de noordwesthoek (5,2 × 3,7 m), tot een goot op 3,0 m. Daardoor is de westgevel scheef, net als op de RCE-foto van vóór 1949.
- **Koor** van 9,1 m lang en 8,25 m breed, met een driezijdige sluiting volgens de BAG. De goot ligt op 9,65 m (NAP 16,75) en de nok op 16,46 m (NAP 23,55). De dakhelling is 58,8 graden. De drie sluitingsvlakken lopen van de goot naar het eind van de nok. De natuurstenen goot steekt 0,3 m uit op een kraag van 45 graden. Langs de goten van het schip loopt een gootlijst.
- **Steunberen**: vier langs de zuidgevel van het schip, tot 6,6 m hoog, en zes rond het koor. Die rond het koor staan op de hoeken van de sluiting in de richting van de bissectrice en zijn 8,6 m hoog. Alle steunberen zijn 0,9 m breed, met een versnijding en een afdekking van 45 graden.
- **Portaal** voor de zuidingang: 3,6 × 2,9 m, met een schilddak van 49 graden (goot 2,75 m, nok 4,8 m, 3D BAG). De deur is een nis.
- **Dakruiter** op de westkant van de koornok: een vierkante voet, een zeshoekige lantaarn, een uitkragende kap en een naald tot 19,4 m (AHN NAP 26,5).
- **Traptoren** in de noordwesthoek van het koor: achtkant met een omgeschreven straal van 1,05 m tot 10,05 m, met een kraag en een achtkante spits tot 14,25 m (AHN NAP 21,2). Er zijn drie galmgaten als nis.
- **Dakkapel** op het oostelijke sluitingsvlak, boven het middelste venster: 1,1 m breed met een schilddakje.
- **Blinde nissen** van 0,35 m diep. In het schip zitten vier spitsboogvensters in de zuidgevel en een oculus boven het portaal. In de zuidmuur van het koor zitten twee vensters, waarvan het westelijke in het echt dichtgezet is. In de sluiting zitten drie vensters van 1,5 m breed, van 3,6 tot 8,6 m hoog.

## Geschat en weggelaten

- Geschat uit foto's (Commons, RCE): de plaats en maat van de vensters en steunberen, de vorm van de dakruiter en de dakkapel, en de dikte van de traptoren. De plaats van de traptoren en de top van de dakruiter komen uit het AHN.
- De noordgevel en de westgevel staan niet op recente foto's: ze liggen achter de tuin van het Agnietenhof en het buurpand. Daarom zijn ze zonder vensters en steunberen gemodelleerd. De schoorsteen op de westgevel staat op de foto van vóór 1949, maar daarna niet meer, en is weggelaten.
- Weggelaten, omdat ze kleiner zijn dan 0,9 m: het traceerwerk, de makelaars en de windvanen, de dakgoten en de lantaarn bij de deur. De lantaarn van de dakruiter is in het echt open, hier is hij dicht.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De overhangsteun bij 45 graden voegt 0,1 mm³ toe. Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's. Het PDOK-pand verdwijnt. De voet zakt in het PDOK-maaiveld met een mediaan van 0,57 m (min 0,36, max 0,85).

Kaart: http://localhost:3000/kaart/51.88611/5.43505/200/1x1/0

## Bronnen

- [Rijksmonumentenregister 35577](https://monumentenregister.cultureelerfgoed.nl/monumenten/35577): het 15e-eeuwse schip, het hogere vroeg-16e-eeuwse koor en de driezijdige sluiting.
- [Reliwiki: Tiel, Kerkstraat 34 - St. Caeciliakapel](https://reliwiki.nl/index.php/Tiel,_Kerkstraat_34_-_St._Caeciliakapel): de geschiedenis, de restauratie van 1949 en het gebruik.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Tiel)): foto's van het koor en de zuidgevel, ook RCE-foto's van voor en na de restauratie.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0281100000000201) (LoD2.2): de dakvlakken van het schip, het koor, de sluiting en het portaal.
- BAG-WFS via PDOK: de contour van pand 0281100000000201 en de buurpanden.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): de nokken, de goten, de dakruiter, de traptoren en het maaiveld.
