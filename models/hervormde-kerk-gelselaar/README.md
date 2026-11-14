# Hervormde kerk (Gelselaar)

De Hervormde kerk in Gelselaar (gemeente Berkelland) is een gemeentelijk monument. Ze werd in 1841 gebouwd als waterstaatskerk, op de plaats van een kapel van rond 1440 die na de Reformatie losraakte van de moederkerk in Neede. Het is een kleine eenbeukige zaalkerk van baksteen onder een zadeldak, met een driezijdige sluiting aan de oostkant, lisenen en spitsboogvensters langs de langsgevels en een portaal met fronton aan de zuidkant. Boven de ingang in de westgevel staat een kleine toren met een ingesnoerde naaldspits. Sinds oktober 2023 is de kerk aan de eredienst onttrokken. In de BAG is het geheel één pand, met bouwjaar 1841.

## Bestanden

- `hervormde-kerk-gelselaar.glb`: één node `building:kerk`, meters, Y omhoog.
- `hervormde-kerk-gelselaar.json`: catalogusitem.
- `hervormde-kerk-gelselaar-1-1000.stl` en `hervormde-kerk-gelselaar-1-100.stl`: printbestanden in millimeters, Z omhoog.

## Oorsprong en oriëntatie

De oorsprong ligt op RD 232792,69, 465137,31, midden in het schip, op het maaiveld op NAP +15,36. Volgens het AHN ligt het maaiveld op NAP +15,30 voor de westgevel, +15,36 langs de zuidgevel, +15,37 langs de noordgevel en +15,41 achter de sluiting. De catalogus heeft elf `groundSamplePoints` op 0,7 tot 0,9 m buiten de gevels en `groundOffsetMetres` -0,45. Met -0,3 lag de voet in de controle-export maar 0,40 m onder het PDOK-maaiveld. De onderkant van het model ligt 0,3 m onder de oorsprong.

De X-as loopt langs de nok naar het oosten: -0,1 graden in RD, gelijk aan de BAG-langsgevels (-0,10 en -0,11 graden) en evenwijdig aan de nok in het AHN. +Y wijst naar het noorden.

## Onderdelen

- **Schip en sluiting**: 19,42 bij 9,94 m (BAG). De driezijdige sluiting begint op 16,57 m vanaf de westgevel, met schuine zijden van 2,85 m. Het zadeldak heeft de nok op NAP +27,25 (AHN 27,2 tot 27,3, 3D BAG 27,27 tot 27,31) en een helling van 0,98 (AHN-vlakken 0,99 en 0,97), met de goot op NAP +22,38 en een gootlijst met een overstek van 0,3 m. De nok eindigt op 16,5 m (AHN 16,5 tot 17,0). Vanaf daar ligt op elke zijde van de sluiting een steiler schild (3D BAG 54 tot 58 graden).
- **Westgevel**: de topgevel staat 0,35 m boven het dak en is 0,6 m dik. Op de hoeken staan schouderstukken van 0,8 m die tot 0,6 m boven de goot reiken. In het midden zit een risaliet van 0,25 m diep, zo breed als de toren.
- **Toren**: 3,2 m breed, op de westgevel (AHN: 3,0 m diep). De goot ligt op NAP +29,45 (AHN 29,6 tot 29,9 op de rand met de overstek). De ingesnoerde spits begint met een vierkante voet die 0,3 m overkraagt en naar een achtkant met apothema 0,55 m op NAP +31,0 loopt. Daarboven staat de achtkante naald tot NAP +35,5.
- **Zuidportaal**: 2,75 m breed en 1,73 m diep (BAG). Het zadeldak staat dwars op het schip, met een fronton naar het zuiden, de nok op NAP +19,05 en de goot op NAP +18,2 (AHN 17,9 tot 19,1).
- **Lisenen**: 0,7 m breed en 0,25 m voor de gevel, tot in de gootkraag. Op elke langsgevel staat een paar om elk venster (op 2,4/4,8, 7,25/9,65 en 12,1/14,5 m) en een op de westhoek.
- **Vensters en deuren** (blinde nissen van 0,3 m of dieper):
  - Langsgevels: drie spitsboogvensters van 1,3 m per kant, van 2,0 tot 6,1 m.
  - Sluiting: een spitsboogvenster van 1,6 m op elke schuine zijde en een blind venster van 1,4 m in de oostzijde.
  - Westgevel: twee spitsboogvensters van 1,3 m naast het risaliet. In het risaliet zitten de rondboogdeur van 1,6 m met bovenlicht tot 3,4 m en het oculus van 0,9 m op 8,6 m.
  - Portaal: de deur van 1,3 bij 2,5 m.
  - Toren: galmgaten van 1,0 m (NAP +27,4 tot +28,6) op alle vier zijden.

## Vervangen panden

- `1859100000803134`: schip, sluiting, portaal en toren.

De naaste buurpanden liggen meer dan 11 m van de kerk. In de controle-export blijven ze los van het model.

## Geschat en weggelaten

**Geschat:**

- De posities van vensters en lisenen komen uit de schuine foto RCE 20076881, perspectivisch teruggerekend op de BAG-gevel. De hoogtes van vensters, deuren, portaalgoot, oculus en galmgaten komen uit foto's (Commons 2013, RCE 20076881, Reliwiki) en zijn geschaald op de goot uit het AHN.
- De leien spits staat grotendeels niet in het AHN (DSM-maximum NAP +34,6). De top op NAP +35,5 en de vorm van de voet en de naald komen uit de verhoudingen op de ansichtkaart en de foto's van Reliwiki (3D BAG: 35,82 met het kruis).
- De diepte van het risaliet (0,25 m) en de schouderstukken komen uit de foto's; in de BAG staan ze niet.
- De vensters aan de noordkant staan op geen bruikbare foto. Ze zijn gelijk genomen aan die aan de zuidkant.

**Weggelaten:**

- de windhaan, de ster en het kruis op de spits, het kruis met de haan op de sluiting, het dakkapelletje in de spits, de wijzerplaten, de dakpijp, de trap met leuning voor de westdeur, de regenpijpen en de gevelsteen: dunner dan 0,9 m of minder dan 0,3 m reliëf.

## Controle

- Het model is één gesloten solid (genus 0). De printcontrole op 1:1000 met overhangopvulling van 45 graden blijft onder 3 % extra volume, ook in de doorsneden.
- Een 1:1000-export met en zonder landmarks: het PDOK-pand verdwijnt (19 naar 18 gebouwen).
- De voet van de kerk ligt mediaan 0,55 m onder het PDOK-maaiveld (min 0,47, max 0,58).

## Bronnen

- Wikipedia: <https://nl.wikipedia.org/wiki/Hervormde_kerk_(Gelselaar)>
- Reliwiki: <https://reliwiki.nl/index.php/Gelselaar,_Driessenweg_10_-_Protestantse_Kerk>
- Foto's: <https://commons.wikimedia.org/wiki/File:Gelselaar,_de_Hervormde_kerk_foto3_2013-04-22_10.37.jpg>, <https://commons.wikimedia.org/wiki/File:Kerk,_exterieur_-_Gelselaar_-_20076881_-_RCE.jpg> en <https://commons.wikimedia.org/wiki/File:Kerk_church_Gelselaar.jpg>
- OpenStreetMap: <https://www.openstreetmap.org/way/269272147>
- 3D BAG: <https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000803134>
- BAG-WFS: <https://service.pdok.nl/lv/bag/wfs/v2_0>
- AHN (dsm_05m, dtm_05m): <https://service.pdok.nl/rws/ahn/wcs/v1_0>
