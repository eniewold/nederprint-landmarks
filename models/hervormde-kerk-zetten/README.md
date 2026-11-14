# Hervormde Kerk (Zetten)

De Hervormde kerk aan de Kerkstraat 11 in Zetten (rijksmonument 36761) bestaat uit een veertiende-eeuwse westtoren met een achtkante leien spits, het vijftiende-eeuwse koor met driezijdige sluiting en de uitbreiding van 1911-1912, die het oude schip verving. Die uitbreiding is een brede zuidvleugel met een eigen nok haaks op het schip, een schild naar het zuiden en twee topgevels in de zuidgevel, plus een lager oostdeel met de ingangsgevel aan de Kerkstraat.

## Bestanden

- `hervormde-kerk-zetten.glb`: gesloten kaartmodel in meters, één node `building:kerk`.
- `hervormde-kerk-zetten.json`: catalogusgegevens, maaiveldpunten en bronnen.
- `hervormde-kerk-zetten-1-1000.stl` en `hervormde-kerk-zetten-1-100.stl`: printmodellen in millimeters.
- Generator: `scripts/generate-hervormde-kerk-zetten.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt op RD (177620; 437900) in het schip, op het maaiveld NAP +9,10 m. Lokale +X loopt langs de nok van het schip naar het koor, 6,6 graden ten noorden van oost, gemeten langs de noordgevel (xAxis 0,993373; 0,114937). +Y wijst naar het noorden. De vlakke modelvoet ligt 0,3 m onder het maaiveld. Het model is 30,5 bij 18,1 m en vervangt BAG-pand 1734101000027725. Twaalf maaiveldpunten liggen 0,5 tot 1 m buiten de gevels.

## Onderdelen

- **Schip en koor**: één zadeldak van 55 graden met de goot op NAP +16,8 m en de nok op NAP +22,9 m. Het koor heeft een driezijdige sluiting met schilden in dezelfde helling.
- **Zuidvleugel (1911)**: een nok haaks op het schip op dezelfde hoogte (NAP +22,9 m) en dakvlakken van 49 graden. Naar het zuiden loopt een schild van 55 graden, met daarvoor twee topgevels van elk 5,3 m breed (top NAP +19,85 m). Het oostdakvlak loopt door over een lager oostdeel tot NAP +13,1 m.
- **Ingangsgevel aan de Kerkstraat**: een dwars zadeldak met de nok op NAP +17,5 m en een spitsboogportaal.
- **Toren**: 6 bij 6 m, muren tot NAP +26,9 m. Daarop staat een vierkante voet die overgaat in een achtkante naald tot NAP +35,9 m. Het model heeft een westportaal, gekoppelde galmgaten op drie zijden en wijzerplaten op vier zijden.
- **Aanbouwen**: een lage aanbouw met schilddak tegen de zuidkant van de toren (goot NAP +11,9 m, nok NAP +15,0 m) en een platte aanbouw aan de noordgevel (NAP +11,65 m).
- **Steunberen**: twee geledingen met afdekkingen van 45 graden, langs de zuidgevel, de noordgevel, het koor en de hoeken van de sluiting.
- **Vensters**: spitsboogvensters als blinde nissen van 0,4 m diep.

## Geschat en weggelaten

De contour komt uit de BAG. De dakvlakken komen uit de 3D BAG (LoD2.2) en zijn gecontroleerd tegen het AHN-DSM (0,5 m). Daarbij zijn ze regelmatig gemaakt: één goothoogte, symmetrische topgevels en een nok in het midden van de vleugel. De spitstop staat op NAP +35,9 m: het DSM meet tot NAP +35,7 m en de verhouding tussen spits en toren is uit foto's gehaald. Vensters, galmgaten, het portaal, de wijzerplaten en de hoogtes van de steunberen zijn uit foto's geschat. Van de noordgevel was geen recente foto te vinden; de vensters daar staan tussen de steunberen, naar het patroon van de zuidkant. Weggelaten op 1:1000: de pinakels op de topgevels, de haan, de dakgoten, de gevellijsten en het maaswerk.

## Controle

De generator controleert dat het model één gesloten manifold met genus 0 is. De catalogustest controleert de positie, de BAG-vervanging en, op 1:1000, het volume en de doorsneden na overhangopvulling (minder dan 3 % toename). Een uitsnede van ±60 m is op 1:1000 geëxporteerd, met en zonder landmark, en vanuit vier hoeken naast de PDOK-reconstructie gelegd. De voet ligt mediaan 0,63 m onder het PDOK-maaiveld. Controleer op de kaart vooral de twee zuidelijke topgevels met het schild ertussen, de ingangsgevel aan de Kerkstraat en de spits.

## Bronnen

- [3D BAG pand 1734101000027725](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000027725): contour, maaiveld en dakvlakken.
- [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0): dsm_05m en dtm_05m voor de nok-, goot- en torenhoogtes en het maaiveld.
- [Rijksmonument 36761](https://monumentenregister.cultureelerfgoed.nl/monumenten/36761).
- [Wikipedia: Hervormde kerk (Zetten)](https://nl.wikipedia.org/wiki/Hervormde_kerk_(Zetten)): bouwgeschiedenis.
- Wikimedia Commons: foto's van de zuidgevel, de oostkant en de toren (zie `sources` in de JSON).
