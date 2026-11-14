# Evangelisch-Lutherse Kerk (Culemborg)

Neoclassicistische zaalkerk op de hoek van de Achterstraat en de Goilberdingerstraat (rijksmonument 11525). De kerk is in 1839 gebouwd op de plaats van de kapel van het Sint-Pietersgasthuis. Dat gasthuis wordt in 1386 al vermeld, en de BAG neemt dat jaar over als bouwjaar. De kapel werd in 1676-1677 de lutherse hofkapel van de graven van Waldeck. De kerk heeft een schilddak met het schild aan de straatgevel en daarboven een zeshoekig houten koepeltorentje. De vensters zijn spitsbogen tussen lisenen. De ingang in de voorgevel heeft een eenvoudige empire-omlijsting. Aan de west- en de noordkant staat de kerk tegen buurpanden, en die blijven PDOK-reconstructie.

## Bestanden

- `evangelisch-lutherse-kerk-culemborg.glb`: één node `building:kerk`, meters, Y omhoog.
- `evangelisch-lutherse-kerk-culemborg.json`: catalogusitem. Het vervangt BAG-pand 0216100000005021 en heeft 9 `groundSamplePoints` op 0,7 tot 0,9 m buiten de vrije gevels: de Goilberdingerstraat, de Achterstraat en de binnenplaats.
- `evangelisch-lutherse-kerk-culemborg-1-1000.stl` en `evangelisch-lutherse-kerk-culemborg-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-evangelisch-lutherse-kerk-culemborg.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt midden in de zaal (RD 143713,2; 441101,43), op maaiveld NAP +5,25 m. De X-as loopt langs de nok, van de westgevel naar de straatgevel aan de Achterstraat (`xAxis` [0,8805; 0,4741], 28,3 graden, gemeten aan de gevels in de BAG en de nok in het AHN). De voorgevel met de ingang staat aan +X, en de lange zijgevel aan de Goilberdingerstraat aan -Y. `groundOffsetMetres` is -0,4.

## Onderdelen en maten

- Zaal van 20,15 × 9,3 m (BAG). De westgevel loopt 0,73 m scheef, net als in de BAG. De goot ligt op 6,75 m en de nok op 12,0 m (NAP 12,0 en 17,25). De dakhelling is 1,13 (48,5 graden) en het schild aan de voorgevel heeft dezelfde helling. Aan de westkant loopt het dak recht door tot het hogere buurpand.
- Kroonlijst rondom, niet tegen het westelijke buurpand: 0,35 m uit de gevel op een kraag van 45 graden.
- Lisenen van 0,56 m breed en 0,3 m diep. Op de zuidgevel staan ze om de 3,3 m en verdelen ze de gevel in zes traveeën. De travee aan de voorgevel heeft geen venster. Op de noordgevel staan er twee bij de binnenplaats, en de voorgevel heeft brede hoeklisenen.
- Ingangsomlijsting van 2,4 m breed met een kroonlijstje op 4,2 m. De ingang zelf is een nis van 1,4 m.
- Aanbouw achter de noordwesthoek: 4 × 8,5 m volgens de BAG, met een lessenaarsdak dat naar het oosten afloopt van 4,1 naar 2,5 m (AHN NAP 9,2 en 7,9).
- Koepeltorentje boven de top van het schild. Het heeft een vierkante voet van 1,8 m tot 12,6 m, met een kraag tot 12,95 m. Daarop staan een zeshoekige lantaarn (omgeschreven straal 0,95 m) tot 14,55 m, een hoofdgestel tot 14,95 m, een zeshoekige koepel tot 15,75 m (NAP 21,0) en een makelaar tot 16,8 m. Het AHN meet 21,16 m in een cel van 0,5 m.
- Blinde nissen van 0,35 m diep: vijf spitsboogvensters in de zuidgevel, twee in de noordgevel bij de binnenplaats en twee in de voorgevel. Verder het oculus in de voorgevel, met een spitse bovenkant van 45 graden zodat het zonder steun print, en zes galmbogen in de lantaarn.

## Geschat en weggelaten

- Geschat uit foto's (Commons, RCE): de verdeling en maat van de vensters en lisenen, de kroonlijst, de ingangsomlijsting, het oculus en de verhoudingen van het torentje. De vensters in de noordgevel zijn aangenomen, want van die kant zijn geen foto's. De lantaarn is in het echt open met zes zuiltjes. Hier is ze dicht, met nissen.
- Weggelaten, omdat ze kleiner zijn dan 0,9 m: de windvaan met de zwaan, de plint, het fronton boven de deur en de goten. De buurpanden aan de west- en noordkant (0216100000002505 en 0216100000005022) blijven PDOK. Hun hoogte in de 3D BAG klopt met het AHN.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De volumetoename door overhangsteun bij 45 graden is minder dan 0,1 %. Alleen de dunne makelaar wordt verdikt (0,2 mm³). Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's. Het PDOK-pand verdwijnt en de voet zakt een mediaan van 0,61 m in het PDOK-maaiveld (min 0,46, max 0,75).

Kaart: http://localhost:3000/kaart/51.95823/5.22297/200/1x1/0

## Bronnen

- [Rijksmonumentenregister 11525](https://monumentenregister.cultureelerfgoed.nl/monumenten/11525): herbouw in 1839, schilddak met zeshoekig koepeltorentje aan de voorzijde, spitsboogvensters en een ingang in empire-omlijsting.
- [Wikipedia: Lutherse kerk (Culemborg)](https://nl.wikipedia.org/wiki/Lutherse_kerk_(Culemborg)): geschiedenis van het gasthuis en de kapel.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Evangelische_Lutherse_Kerk,_Culemborg): foto's van de voorgevel en de zijgevel aan de straat, ook historische foto's van de RCE.
- BAG-WFS via PDOK: de contour van pand 0216100000005021 en de buurpanden.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): de goot, de nok, het schild, het torentje, de aanbouw en het maaiveld.
