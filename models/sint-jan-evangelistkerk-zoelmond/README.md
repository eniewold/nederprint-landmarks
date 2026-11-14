# Sint-Jan Evangelistkerk (Zoelmond)

De hervormde kerk aan het Plein 1 in Zoelmond (rijksmonument 11455), oorspronkelijk gewijd aan Sint Jan Evangelist, bestaat uit een laatgotische westtoren van drie bakstenen geledingen met een ingesnoerde naaldspits, een gepleisterd pseudobasilicaal schip onder één breed zadeldak en een lager, vijfachtste gesloten koor. De kapel van 1404 werd in 1420 tot kerk verheven en halverwege de vijftiende eeuw voltooid. In 1911 werd de spits na blikseminslag vernieuwd en in 1952-1953 zijn het schip en de oorlogsschade aan de toren hersteld. Het bouwjaar 1780 in de BAG is niet het bouwjaar van de kerk.

## Bestanden

- `sint-jan-evangelistkerk-zoelmond.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `sint-jan-evangelistkerk-zoelmond.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `sint-jan-evangelistkerk-zoelmond-1-1000.stl` en `sint-jan-evangelistkerk-zoelmond-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-sint-jan-evangelistkerk-zoelmond.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (149748; 439335) in het schip, op het maaiveld NAP +5,70 m. Lokale +X loopt langs de nok van het schip naar het koor, 6,9 graden ten zuiden van oost, gemeten langs beide langsgevels en de nok (xAxis 0,992757; -0,120137). +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld. Het model is 33,8 bij 13,3 m en vervangt BAG-pand 0214100000002313. Twaalf maaiveldpunten liggen 0,5 tot 1 m buiten de gevels.

## Onderdelen

- **Schip**: één breed zadeldak over de drie beuken. De nok staat 0,66 m ten zuiden van het midden op NAP +19,7 m. Het zuiddakvlak helt 55 graden tot de goot op NAP +10,85 m, het noorddakvlak 52 graden tot NAP +10,47 m. Beide topgevels zijn opgemetseld en staan 0,5 tot 0,6 m boven het dak. Het model heeft vier rondboogvensters in de zuidgevel en vier smallere in de noordgevel.
- **Koor**: vijfachtste sluiting met de nok in lijn met die van het schip, op NAP +18,26 m. Het zuiddakvlak helt 56 graden en het oostelijke schild 59 graden. Op elk sluitingsvlak zit een spitsboogvenster boven een rechthoekig venster, en in de zuidgevel ook een deur. Er zijn vijf steunberen met twee geledingen en afdekkingen van 45 graden.
- **Sacristie**: aan de noordkant van het koor, onder het doorgetrokken noorddakvlak van 53 graden (goot NAP +8,85 m), met een dubbele deur in de oostgevel.
- **Toren**: voet 6,5 bij 6,75 m met drie geledingen die telkens 0,15 m terugspringen. De muren lopen tot NAP +26,8 m. De onderste geleding heeft een westportaal met een venster erboven, de middelste vier spitsboognissen per gevel en de bovenste twee galmnissen per gevel. Op de hoeken van de bovenste geleding staan steunbeertjes. De spits begint vierkant, gaat via hoekschilden tot NAP +29,4 m over in een achtkante naald en eindigt op NAP +36,9 m.
- **Traptorentje**: achtkant, in de hoek tussen de zuidgevel van de toren en de westgevel van het schip, met een achtkante kap tot NAP +17,3 m.

## Geschat en weggelaten

De contour komt uit de BAG. De dakvlakken komen uit de 3D BAG (LoD2.2) en uit vlakfits op het AHN-DSM (0,5 m); de koornok en de sacristiegoot zijn met de 3D BAG gelijkgetrokken. De goot van de toren komt uit de 3D BAG, de top van de spits uit het AHN. Uit foto's geschat zijn de geledingshoogtes, de hoogte van de hoekschilden in verhouding tot de naald, de plaats en hoogte van het traptorentje, de vensters, nissen en deuren, en de hoogtes van de steunberen. Weggelaten op 1:1000: het overstek aan de voet van de spits, het windvaan, de wijzerplaat, de goten, de lijsten tussen de geledingen en het schoorsteentje op de oostgevel van het schip.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. De voet ligt mediaan 0,63 m onder het PDOK-maaiveld (min 0,37, max 0,95). Kijk op de kaart vooral na of het traptorentje op de goede hoek staat en hoe de ingesnoerde spits eruitziet.

## Bronnen

- [3D BAG pand 0214100000002313](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000002313): contour, maaiveld en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nok-, goot- en torenhoogtes en het maaiveld.
- [Rijksmonument 11455](https://monumentenregister.cultureelerfgoed.nl/monumenten/11455): toren met drie geledingen, ingesnoerde naaldspits, steunbeertjes, traptoren en vijfachtste koor.
- [Wikipedia: Nederlands Hervormde kerk (Zoelmond)](https://nl.wikipedia.org/wiki/Nederlands_Hervormde_kerk_(Zoelmond)): bouwgeschiedenis.
- [Reliwiki: Zoelmond, Plein 1 - Johannes Evangelist](https://reliwiki.nl/index.php/Zoelmond,_Plein_1_-_Johannes_Evangelist).
- Wikimedia Commons: foto's van de toren, de zuidgevel, het koor en de noordoostkant (zie `sources` in de JSON).
