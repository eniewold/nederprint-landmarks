# Broederenkerk (Zutphen)

De Broederenkerk aan het Broederenkerkplein 2 in Zutphen (rijksmonument 41172) was de kerk van het dominicanenklooster. Graaf Reinoud I van Gelre begon hier eind dertiende eeuw aan een grote zaal. In 1293 kregen de dominicanen de grond en de onvoltooide zaal, en rond 1310 maakten zij die af als kerk. Het is een gotische, driebeukige basiliek met schoorbogen en een diep, eenbeukig koor met driezijdige sluiting. De houten dakruiter is van 1772 (Teunis Wittenberg) en het classicistische zuidportaal van omstreeks 1826. Tegen de noordbeuk staan resten van de kloostergang. Sinds 1983 zit de openbare bibliotheek in de kerk. Het BAG-bouwjaar 1250 verwijst naar de grafelijke zaal, niet naar de kerk.

## Bestanden

- `broederenkerk-zutphen.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `broederenkerk-zutphen.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `broederenkerk-zutphen-1-1000.stl` en `broederenkerk-zutphen-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-broederenkerk-zutphen.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (210295; 461901,64) op de nok van het schip, op het maaiveld NAP +10,00 m. Lokale +X loopt langs de nok naar het koor, 10,0 graden ten zuiden van oost (xAxis 0,984808; -0,173648). Die richting is gemeten langs de nok in het AHN en langs de langsgevels in de BAG. +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld. Het model is 56,7 bij 25,2 m en vervangt BAG-pand 0301100000005195. Dertien maaiveldpunten liggen 0,6 tot 0,8 m buiten de gevels: aan de straat, voor het portaal, langs het koor, aan de oostkant, in de kloostertuin en aan de westkant.

## Onderdelen

- **Schip en koor**: één doorgaand zadeldak met de nok op NAP +32,95 m. Beide dakvlakken hellen 54 graden, met de goot op NAP +25,5 tot +25,8 m. De driezijdige koorsluiting heeft een schild van 55 graden. Aan elke kant liggen twee kleine dakkapellen.
- **Westgevel**: een topgevel die 0,4 m boven het dak uitkomt, met een pinakel op de top en twee lancetnissen. Daaronder zit het grote spitsboogvenster boven een spitsboogdeur, tussen twee zware steunberen met twee geledingen.
- **Zijbeuken**: de zuidbeuk heeft een lessenaarsdak van 39 graden met de goot op NAP +18,0 m, en één spitsboogvenster per travee. Het dak van de noordbeuk helt 41 graden en loopt door over de kloostergang tot de goot op NAP +13,5 m. In de lage tuinmuur van de kloostergang zitten twaalf spitsbogen.
- **Schoorbogen**: zes aan de noordkant en zeven aan de zuidkant, als muurschijven van 1 m dik over de zijbeukdaken. Ze lopen van NAP +23,6 m bij de lichtbeuk tot ongeveer NAP +20,8 m op de beukpijlers. Aan de zuidkant staan ze op steunberen die 1 m uit de gevel steken.
- **Lichtbeuk en koor**: één spitsboognis per travee boven de zijbeukdaken. Het koor heeft hoge spitsboogvensters in de zuidgevel, in de vrije noordtravee en in de drie sluitingsvlakken. Het heeft twee steunberen aan de zuidkant en vier overhoekse steunberen op de hoeken van de sluiting, allemaal met twee geledingen en afdekkingen van 45 graden.
- **Zuidportaal**: een rusticablok met een hoofdgestel en een fronton (top NAP +19,6 m) voor een vlakke attiek op NAP +20,9 m, met een deur.
- **Dakruiter**: een vierkante, met lei beklede voet en een klokkenverdieping met een galmnis per zijde. Daarboven een kroonlijst op NAP +40,8 m, een achtkante koepel en een naald tot NAP +47,2 m.
- **Strook tegen het kloostergebouw**: een laag lessenaarsdak tussen de noordgevel van het koor en BAG-pand 0301100000005171. Dat pand blijft als PDOK-reconstructie staan.

## Geschat en weggelaten

De contour komt uit de BAG. De nok, de dakhellingen, de goten, de schoorbogen, de attiek en de kroonlijst van de dakruiter komen uit vlakfits op het AHN-DSM (0,5 m). Uit foto's geschat zijn:

- de koepel en de naald van de dakruiter (het AHN ziet alleen de koepel tot NAP +43,6 m);
- de hoogte van het fronton;
- de geledingen en hoogtes van de steunberen;
- de maten en plaatsen van de vensters, nissen en deuren;
- de dakkapellen.

Weggelaten op 1:1000:

- de open bogen onder de schoorbogen (dicht gelaten);
- het maaswerk;
- de balustrades en zuiltjes van de klokkenverdieping;
- de bol en de windvaan;
- de goten en de schoorsteentjes.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert op 1:1000 de positie, de BAG-vervanging, het volume en de doorsneden na de overhangopvulling (minder dan 3 % toename). Een uitsnede van ±62 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. De voet ligt gemiddeld (mediaan) 0,78 m onder het PDOK-maaiveld (min 0,33, max 1,14). Kijk op de kaart vooral na hoe de schoorbogen boven de zijbeukdaken uitkomen en hoe de dakruiter in verhouding tot het dak staat.

## Bronnen

- [BAG-WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG pand 0301100000005195](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000005195): contour.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nok-, goot- en dakruiterhoogtes en het maaiveld.
- [Rijksmonument 41172](https://monumentenregister.cultureelerfgoed.nl/monumenten/41172): driebeukig basilicaal schip met schoorbogen, diep koor met driezijdige sluiting, dakruiter van 1772, zuidportaal met fronton en attiek, kloostergang.
- [Wikipedia: Broederenkerk (Zutphen)](https://nl.wikipedia.org/wiki/Broederenkerk_(Zutphen)): bouwgeschiedenis.
- Wikimedia Commons: foto's van de westgevel, de noordkant met de kloostergang, de koorsluiting, het zuidportaal en de dakruiter (zie `sources` in de JSON).
