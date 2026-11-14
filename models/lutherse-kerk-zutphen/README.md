# Lutherse Kerk (Zutphen)

De Evangelisch-Lutherse Kerk aan de Beukerstraat 10 (rijksmonument 414320, beschermd vanwege het Lohman-orgel van 1831). Het is een kleine zaalkerk uit 1693, ingebouwd tussen de huizen van de Beukerstraat. De neogotische voorgevel is van 1850 en in 1904 verbouwd. De BAG geeft 1478 als bouwjaar; dat is het standaardjaar voor de oude binnenstad, niet het bouwjaar van de kerk.

## Bestanden

- `lutherse-kerk-zutphen.glb`: één node `building:kerk`, meters, Y omhoog.
- `lutherse-kerk-zutphen.json`: catalogusitem. Het vervangt BAG-pand 0301100000005059 en heeft 11 `groundSamplePoints`: drie op 0,7 m voor de gevel in de Beukerstraat en acht op het maaiveld onder de buurpanden langs de zijmuren en achter de achtergevel.
- `lutherse-kerk-zutphen-1-1000.stl` en `lutherse-kerk-zutphen-1-100.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-lutherse-kerk-zutphen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt in RD 210389,3; 461853,4, midden op de nok, op maaiveld NAP +10,0 m. De X-as loopt langs de nok, van de achtergevel naar de voorgevel aan de Beukerstraat (`xAxis` [0,97245; 0,23309], 13,48 graden). Die richting komt uit de nok in de 3D BAG. `groundOffsetMetres` is -0,3.

## Onderdelen en maten

- **Kerkzaal** volgens de BAG-contour: 16,7 m diep, 7,3 m breed aan de straat en 6,3 m aan de achterkant. Eén zadeldak met een helling van 52,4 graden (AHN; de 3D BAG geeft 53 tot 54 graden). De nok ligt op 12,45 m (NAP 22,45). Omdat de plattegrond taps toeloopt, ligt de goot aan de straat op 7,6 tot 7,85 m en aan de achterkant op 8,7 m (3D BAG: NAP 17,5 tot 18,6).
- **Topgevel aan de straat**: windveren als strook van 0,9 m over de geveltop, 0,35 m boven het dak en 0,3 m voor de gevel op een kraag van 45 graden.
- **Schoorsteenpinakel** op de geveltop: 0,9 × 0,9 m tot 1,25 m boven de nok, met een piramidekap tot 1,7 m boven de nok (NAP 24,15).
- **Hoekpilasters** van 0,7 m breed en 0,3 m diep tot 7,4 m, met een leien kapje van 45 graden.
- **Lijst** boven de benedenverdieping op 6,45 tot 6,9 m, 0,2 m uit de gevel op een kraag van 45 graden.
- **Blinde nissen** van 0,35 m diep (de deur 0,45 m). Beneden zitten een spitsboogvenster van 1,7 m breed, de deur met een venster erboven en een smaller spitsboogvenster van 1,1 m. In de top zitten twee spitsboogvensters van 1,5 m breed, van 7,2 tot 9,6 m, en een rozetvenster met een middellijn van 1,1 m op 10,45 m.

## Geschat en weggelaten

- Geschat uit foto's (Commons, RCE 1964): de indeling en maten van de vensters, de deur en het rozetvenster, de pilasters, de lijst, de windveren en de pinakel. De hoogtes komen uit een schuine foto van onderaf en zijn tot op een halve meter onzeker.
- De zijmuren en de achtergevel zijn ingebouwd of niet te zien op foto's. De achtergevel steekt boven het platte dak van het buurpand uit en is zonder vensters gemodelleerd.
- Weggelaten, omdat ze kleiner zijn dan 0,9 m of plat in het dak liggen: het traceerwerk, de gevelsteen met de zwaan, de plint, de dakramen, de windvaan en de kroon op de pinakel, en de goten.

## Controle

Het model is één gesloten solid (genus 0) en is op 1:1000 zonder steun printbaar. De overhangsteun bij 45 graden voegt minder dan 3 % toe, ook per doorsnede. Een export op 1:1000 met en zonder landmarks is van vier kanten vergeleken met de PDOK-reconstructie en met foto's. Het PDOK-pand verdwijnt. De voet zakt in het PDOK-maaiveld met een mediaan van 0,53 m (min 0,32, max 0,69).

Kaart: http://localhost:3000/kaart/52.14209/6.19636/200/1x1/0

## Bronnen

- [Reliwiki: Zutphen, Beukerstraat 10 - Evangelisch-Lutherse Kerk](https://reliwiki.nl/index.php/Zutphen,_Beukerstraat_10_-_Evangelisch-Lutherse_Kerk): het bouwjaar 1693, de voorgevel van 1850, de verbouwing van 1904 en het orgel.
- [Rijksmonumentenregister 414320](https://monumentenregister.cultureelerfgoed.nl/monumenten/414320): de bescherming vanwege het orgel en de orgelkas.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Evangelisch_Lutherse_Kerk_(Zutphen)): foto's van de voorgevel, ook RCE-foto's van de Beukerstraat.
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000005059) (LoD2.2): de twee dakvlakken en de nok.
- BAG-WFS via PDOK: de contour van pand 0301100000005059 en de buurpanden.
- [AHN via PDOK](https://service.pdok.nl/rws/ahn/wcs/v1_0) (dsm_05m, dtm_05m): de nok, de dakhelling en het maaiveld.
