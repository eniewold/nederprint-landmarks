# Kerk Solwerd (Appingedam)

De hervormde kerk aan de Pastorielaan 5 in Solwerd (rijksmonument 8256) is een sobere classicistische zaalkerk op de wierde van het dorp. De kerk verving de oude kapel en werd op 29 juni 1783 geopend. Ze staat onder een schilddak, heeft op de hoeken inzwenkende beren en aan de zuidkant een middenpartij met een fronton boven de kroonlijst tussen gekoppelde pilasters. Het ingangsportaal voor de middenpartij is later toegevoegd. De losse houten klokkenstoel staat op het kerkhof ten westen van de kerk.

## Bestanden

- `kerk-solwerd-appingedam.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `kerk-solwerd-appingedam.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `kerk-solwerd-appingedam-1-1000.stl` en `kerk-solwerd-appingedam-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-kerk-solwerd-appingedam.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (253746,3; 594072,27), in het midden van de zaal, op het maaiveld NAP +2,35 m. Dat is de lage zuidoostkant van de wierde. Lokale +X loopt langs de nok naar het oosten, 21,6 graden ten zuiden van oost (xAxis 0,929776; -0,368125). Die richting is gemeten langs beide langsgevels van de BAG-contour en langs de nok in de 3D BAG. +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld. Het model is 19,5 bij 11,1 m inclusief beren en portaal. Het vervangt BAG-pand 0003100000118021 (de kerk) en 0003100000143897 (de aanbouw). Twaalf maaiveldpunten liggen 0,5 tot 1 m buiten de gevels.

## Onderdelen

- **Zaal**: 16,72 bij 7,87 m (BAG) onder een schilddak met vier schilden van 46 graden. De nok ligt op NAP +14,25 m en loopt van -4,4 tot +4,4 m. De goot ligt op de gevellijn op NAP +10,12 m, met 0,35 m overstek en een kroonlijst met een kraag van 45 graden.
- **Middenpartij zuidgevel**: een fronton van 7,8 m breed met de top op NAP +11,85 m en dakjes van 24 graden. Het timpaan is een driehoekige nis binnen een lijst. Daaronder staan twee paar gekoppelde pilasters van 0,5 m breed die 0,3 m uit de gevel steken.
- **Ingangsportaal**: 2,6 bij 1,8 m met een zadeldakje en frontje naar het zuiden (nok NAP +6,3 m). Het heeft een rondboogdeur en in beide zijgevels een rond venstertje.
- **Hoekberen**: vier overhoekse beren van 1,0 m breed. De voet steekt tot 1,8 m hoogte 1,5 m uit de hoek. Daarboven zwenkt de beer hol in en gaat op 6,6 m in de gevel op.
- **Vensters**: hoge rondboogvensters, twee in de zuidgevel buiten de pilasters en drie in de noordgevel. Ze zijn gemodelleerd als nissen van 0,35 m met een spitse top van 45 graden. De kopse gevels zijn blind.
- **Aanbouw**: een plat blok tegen de noordgevel uit 1970, met het dak op NAP +5,35 m (AHN). PDOK trok dit pand op tot de goot van de kerk (circa NAP +10,3 m), daarom staat het in `replacesBuildings`.

## Geschat en weggelaten

De contour komt uit de BAG. Nok, goot, dakhelling en fronton komen uit de 3D BAG (LoD2.2) en het AHN-DSM (0,5 m). De plaats van fronton en portaal is gemiddeld tussen de 3D BAG, het DSM en de foto's: het BAG-portaal ligt 0,85 m westelijker dan de middenpartij. Uit foto's geschat zijn de maten van de beren en de pilasters, de vensters en de deur, de hoogte van de portaalgoot en de lijst van het timpaan. De rondbogen zijn als spitse nis gemodelleerd zodat ze printbaar blijven. Weggelaten op 1:1000: de losse houten klokkenstoel (open vakwerk met staanders van ongeveer 0,3 m, geen BAG-pand), de kapitelen en tandlijst, de schoorsteentjes en het kruis op het dak, de goten en de grafmonumenten.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. De voet ligt mediaan 0,57 m onder het PDOK-maaiveld (min 0,26, max 0,71). Kijk op de kaart vooral na of de hoogte op de wierde klopt en of het fronton boven het portaal staat.

## Bronnen

- [3D BAG pand 0003100000118021](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0003100000118021): contour, maaiveld en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor nok, goot, fronton, aanbouw en maaiveld.
- [Rijksmonument 8256](https://monumentenregister.cultureelerfgoed.nl/monumenten/8256): zaalkerk met schilddak, inzwenkende beren, kroonlijst met timpaan boven een middenpartij met dubbele pilasters, en de klokkenstoel.
- [Wikipedia: Kerk van Solwerd](https://nl.wikipedia.org/wiki/Kerk_van_Solwerd): bouwgeschiedenis.
- Wikimedia Commons: foto's van de zuidgevel, de zuidoost- en noordwestkant, het kerkhof en de noordwestelijke beer (zie `sources` in de JSON).
