# Waterstaatskerk in Hengelo

De Waterstaatskerk aan Deldenerstraat 18 is een neoclassicistische zaalkerk, in 1839 gebouwd voor de Nederlands Hervormde gemeente. Het gebouw is rijksmonument 511468. De BAG-contour van de historische kerk, pand `0164100000018505`, beslaat 415,64 m². De nieuwbouw die tijdens de modernisering van 1990–1991 aan de noordzijde is toegevoegd, blijft op de kaart zichtbaar als afzonderlijk pand `0164100000293579`. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/511468), [3D BAG-kerk](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0164100000018505), [3D BAG-achteruitbreiding](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0164100000293579).

De RD-oorsprong is [250708, 476322]. De lokale x-as volgt de nok van west naar oost, onder −6,80° ten opzichte van RD-oost. Het mediane maaiveld langs de buitengevels ligt op 17,64 m NAP. De nok van het schilddak ligt op 30,95 m NAP en de bovenrand van de vierkante houten toren op circa 32,49 m NAP. De hoogste terugkeer boven de lantaarn in AHN6 ligt op 39,42 m NAP. In AHN4 liggen de hoogste gemeten punten daar rond 37,82 m NAP. Het helmdak reikt in het model tot 38,17 m NAP. [AHN](https://www.ahn.nl/), [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De vier Ionische zuilen dragen het hoofdgestel van de portiek aan de zuidelijke langsgevel. Boven het kleine schilddak van de portiek staan de vierkante houten toren met galmgaten, de achtkantige lantaarn en het helmdak. De beide kopgevels hebben een vooruitspringende middenpartij met fronton. Vier schuine modelaanzichten zijn vergeleken met de PDOK-gebouwgeometrie uit de kaart, de PDOK-luchtfoto en historische en recente schuine gevelbeelden. Het zuilenfront en de geleding van de toren zijn in de bronfoto’s beter afleesbaar dan in de PDOK-gebouwgeometrie. [Zuidwestgevel met portiek, RCE 20351288](https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_ionische_zuilen_en_dakruiter_-_Hengelo_-_20351288_-_RCE.jpg), [RCE-beeldarchief](https://commons.wikimedia.org/wiki/Category:Waterstaatskerk,_Hengelo), [Recent straatbeeld](https://www.1twente.nl/artikel/5798342/de-mollerwerf-slaat-vleugels-uit-naar-waterstaatskerk).

De hoogte van het leien helmdak onder het metalen bekroningswerk is geschat op basis van AHN en fotoverhoudingen. Ook de profielen van de kapitelen en lijsten, de diepte van de gevelopeningen en enkele vensterposities zijn geschat. Voor een steunvrije afdruk vormen de zuilen en de blinde portiekvakken samen één constructie. Galmgaten en openingen van de lantaarn zijn uitgewerkt als nissen. Fijne balustrades, roeden, windvaan en metalen bol vervallen op deze schaal.

De STL op 1:1000 meet 31,0 × 18,9 × 21,3 mm en begint met een vlakke basis op Z = 0 mm. De generator controleert dat de mesh één gesloten volume zonder tunnels vormt en dat er buiten de bodemplaat geen steunvereisende vlakken voorkomen.

```powershell
node scripts/generate-waterstaatskerk-hengelo.mjs
```

[Controle op de kaart](http://localhost:3000/kaart/52.26659/6.78931/200/1x1/0).

## Kaart en export

De controlekaart toont het landmark op de BAG-positie. De 3MF-preview op 1:1000 bevat het hele model in een uitsnede van 100 × 100 mm. De standaardexport voegt geen ondersteuning aan het kerkmodel toe.
