# Irenekerk (Bierum)

De Irenekerk aan de Hereweg 27 in Bierum is in 1890 gebouwd als Gereformeerde Kerk, door aannemer Scheltens. Nu is het de kerk van de Protestantse Gemeente Bierum, Holwierde en Krewerd. Het is een door lisenen gelede, rechtgesloten zaalkerk met rondboogvensters en een dakruiter. De deels open dakruiter is in 1971 vernieuwd, het interieur in 1987 verbouwd. Tegen de zuidkant staat het zalencentrum "Irene", dat in de BAG bij hetzelfde pand hoort. De kerk is geen monument.

## Bestanden

- `irenekerk-bierum.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `irenekerk-bierum.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `irenekerk-bierum-1-1000.stl` en `irenekerk-bierum-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-irenekerk-bierum.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (253235,96; 600413,96), in het midden van het kerkschip. Lokale +X loopt langs de nok naar de voorgevel aan de Hereweg, 17,2 graden ten noorden van oost (xAxis 0,955278; 0,295708). Die richting is gemeten langs de langsgevels van de BAG-contour en de dakvlakken in de 3D BAG. +Y loopt naar het noorden. z = 0 ligt op het maaiveld NAP +1,55 m; het AHN-maaiveld rond de kerk ligt tussen 1,53 en 1,93 m. De vlakke modelvoet ligt 0,3 m onder z = 0, en het model zakt 0,45 m onder het laagste van de elf maaiveldpunten (`groundOffsetMetres`). Het model is 29,8 bij 33,6 m inclusief het zalencentrum en het portaal. Het vervangt BAG-pand 0010100000018048.

## Onderdelen

- **Kerkschip**: 21,9 bij 11,7 m onder een zadeldak van 39 graden. De goot ligt op NAP +9,12 m, de nok op NAP +13,8 m. Achter (west) zit een schild van 52 graden. Het overstek is 0,4 m, met een kraag eronder. Langs beide zijgevels staan zes lisenen (0,7 m breed, 0,25 m uit de gevel) met daartussen vijf hoge rondboogvensters als nis. Op de nok staat een ventilatiekap tot NAP +14,35 m.
- **Voorgevel**: een topgevel die 0,3 m boven de dakvlakken uitsteekt. Op de hoeken staan pilasters van 1,3 m tot NAP +10,2 m met een pinakel tot NAP +11,1 m. Het middenrisaliet van 3,4 m heeft een roosvenster van 2,2 m en een nisje in de top. Ernaast zitten twee rondboogvensters en twee smalle lichte lisenen als nis.
- **Dakruiter**: een gemetselde voet van 2,6 bij 2,4 m op de gevelspits tot NAP +14,85 m, met een kroonlijst. Daarop staat een lantaarn van 1,8 m tot NAP +16,85 m, met galmgaten aan vier kanten. De achtkante naald gaat tot NAP +19,0 m.
- **Ingangsportaal**: 4,4 bij 5,3 m voor de voorgevel, onder een zadeldak van NAP +4,3 tot +6,35 m. Er zit een dubbele deur boven de stoep in en twee vensters in de zuidzijde.
- **Zalencentrum Irene**: een zaal van 12,3 bij 20,3 m met een scheef zadeldak. De nok ligt op NAP +9,1 m, 2 m uit het midden naar het westen. Beide dakvlakken hellen 33 graden, de westgoot ligt op NAP +6,2 m en de oostgoot op +3,9 m. Aan de zuidkant zit een wolfseind van 43 graden tot NAP +6,4 m, aan de oostkant een ingangsnis. Aan de noordkant staat een dwarsvleugel met dakvlakken van 54 graden en de nok op NAP +9,0 m. De topgevel daarvan kijkt naar het oosten, met een rondboogdeur, vier vensters en twee smalle vensters in de top.
- **Tussenleden**: een plat dak op NAP +4,2 m tussen de dwarsvleugel en de kerk, en een platte aanbouw op NAP +4,0 m ten westen van de kerk.

## Geschat en weggelaten

De contour komt uit de BAG. De nokken, goten en dakhellingen van kerk, zaal, dwarsvleugel en portaal komen uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m). De hoogtes van de dakruiter komen uit de 3D BAG (vlakke delen op NAP +14,84 en +16,8 m) en de AHN-piek van NAP +18,9 m. Uit foto's (Reliwiki, Wikimedia Commons) geschat zijn: de maten van de dakruitervoet en lantaarn, het aantal zijden van de naald, de hoekpilasters en pinakels, het middenrisaliet, en de plaats en maat van de vensters, het roosvenster, de deuren en de lisenen. De zijgevels zijn op foto alleen schuin van de zuidkant te zien. De verdeling in vijf traveeën van 3,75 m en dezelfde vensters in de noordgevel zijn aangenomen. De oostgevel van de zaal staat niet op een foto en heeft geen vensters gekregen. Rondbogen zijn als spitse nis van 51 graden gemodelleerd, zodat ze printbaar blijven. Het roosvenster heeft om dezelfde reden een spitse bovenkant.

Weggelaten op 1:1000: de windvaan op het schild en het kruis op de naald, de getrapte boogfriezen onder de goot en langs de gevelranden, de klossen onder het overstek, de schoorsteen op het zuidvlak (smaller dan 0,9 m), de letters IRENE, de stoep en de gemetselde borstwering voor het portaal, en de garage ten noorden van de kerk (eigen BAG-pand).

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (geen toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. Het PDOK-pand is weg (17 tegen 18 PDOK-gebouwen). De voet ligt mediaan 0,58 m onder het PDOK-maaiveld (min 0,48, max 0,96). Kijk op de kaart vooral na of de dakruiter en de naald de juiste hoogte hebben, en of het zalencentrum op de juiste plek tegen de kerk staat.

## Bronnen

- [3D BAG pand 0010100000018048](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000018048): maaiveld en dakvlakken.
- [BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0): contour en bouwjaar.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nokken, goten, dakruiter en maaiveld.
- [PDOK luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvormen, ventilatiekap en dakruiter.
- [Reliwiki: Bierum, Hereweg 27 - Irenekerk](https://reliwiki.nl/index.php/Bierum,_Hereweg_27_-_Irenekerk): naam, bouwjaar, aannemer, beschrijving en een foto van de voorgevel met de dakruiter.
- [Wikimedia Commons: Gereformeerde kerk van Bierum](https://commons.wikimedia.org/wiki/File:Gereformeerde_kerk_van_Bierum.jpg) (Hardscarf, 2010): zuidgevel en voorgevel.
- [OpenStreetMap way 278809559](https://www.openstreetmap.org/way/278809559).
