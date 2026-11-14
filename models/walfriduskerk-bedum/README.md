# Walfriduskerk (Bedum)

Hervormde kerk aan het Plantsoen 2 in Bedum (rijksmonument 8728). Een romaanse tufstenen kruiskerk uit de 11e eeuw, rond 1484 verbreed tot een tweebeukige gotische hallenkerk; het koor met omgang uit het begin van de 16e eeuw is rond 1600 gesloopt en de noordelijke zijbeuk is verlaagd. De romaanse westtoren helt 2,61 m op 35,7 m (4,18 graden, meting 2008) en is daarmee de scheefste toren van Nederland; het ruitdak met een lage spits is aangebracht bij de restauratie van 1953-1958.

## Bestanden

- `walfriduskerk-bedum.glb`: één node `building:kerk`, meters, Y omhoog.
- `walfriduskerk-bedum.json`: catalogusitem.
- `walfriduskerk-bedum-1-100.stl` en `walfriduskerk-bedum-1-1000.stl`: printbestanden in mm, Z omhoog.
- Generator: `scripts/generate-walfriduskerk-bedum.mjs`.

## Oorsprong en oriëntatie

De oorsprong ligt midden in het schip (RD 236080, 591246). +X loopt langs de nokken naar het oosten, 3,05 graden linksom vanaf RD-oost, gemeten langs de langsgevels van de BAG-contour; +Y wijst naar het noorden. z = 0 ligt op NAP +0,35 m: het laagste maaiveldpunt van de `groundSamplePoints` (NAP +0,75 m, west van de toren) min de `groundOffsetMetres` van 0,4 m. Het maaiveld loopt op van NAP +0,7 m bij de toren naar NAP +1,4 m langs de zuid- en oostgevel.

## Onderdelen

- Noordelijk dak (schip): nok op NAP +20,3 m, zuidvlak 50 graden naar de kilgoot, noordvlak 53 graden in één vlak door tot de goot van de verlaagde noordbeuk op NAP +7,2 m (3D BAG en AHN).
- Zuidelijk dak (gotische zuidbeuk met de opgenomen zuidarm): nok op NAP +20,35 m, vlakken van 58 graden, zuidgoot NAP +12,8 m, met een opgemetselde topgevel aan de westkant.
- Vlakke kilgoot tussen beide daken op NAP +14,7 m.
- Dwarsdak aan de oostkant: noord-zuidnok op NAP +20,25 m met een schild naar de oostgoot op NAP +12,6 m; het westvlak sluit de kilgoot af.
- Lage aanbouw met plat dak (NAP +7,25 m) langs het oostelijke deel van de noordgevel.
- Drie brede lisenen in de oostgevel, een diagonale steunbeer op de zuidwesthoek (top van NAP +13,3 naar +4,8 m) en op de noordoosthoek, een hoekpijler noordwest.
- Toren: voet 7,64 x 7,91 m (BAG), 0,3 m terugwijkend tot de voet van de topgevels op NAP +26,3 m en 2,61 m op 35,7 m naar het westen hellend. Het ruitdak staat te lood op de scheve romp: vier topgevels tot NAP +31,6 m en een spits tot NAP +35,9 m, met de top 1,9 m ten westen van het midden van de voet, zoals in het AHN.
- Blinde nissen van 0,3-0,45 m: vier hoge spitsboogvensters in de zuidgevel met de ingang aan de westkant en een deur aan de oostkant, vensters en een deur in de oostgevel, zes vensters en deuren in de noordbeuk, een groot venster in de aanbouw; in de toren de westdeur, twee dichtgezette bogen in de noordgevel, vensters in de middengeleding en twee galmgatparen per zijde.

## Geschat en weggelaten

Geschat: de richting van de scheefstand (westwaarts, uit foto's van drie kanten en de AHN-top; de bronnen noemen alleen de maat), de hoogte van de topgevels van de toren (uit foto's), en de plaats en maat van vensters, deuren en galmgaten (uit foto's). De topgevels van de toren zijn een benadering: een echt ruitdak met deze voet- en tophoogte zou topgevels tot NAP +31,1 m hebben. Weggelaten: de rondboogfriezen en lisenen van de toren, de waterspuwers op de torenhoeken, de windhaan (kleiner dan 0,9 m; bol en stang als staafje van 0,9 m), de dakgoten en de kleine dakramen in het noordvlak.

## Controle

Eén gesloten solid (genus 0); op 1:1000 zonder steunconstructie printbaar (opvulling bij 45 graden overhang +0,00 % volume). In de proefexport op 1:1000 ligt de voet mediaan 0,64 m onder het PDOK-maaiveld binnen de muren (min 0,27, max 0,76 m) en is het PDOK-pand weg.

## Bronnen

- Wikipedia: https://nl.wikipedia.org/wiki/Walfriduskerk_(Bedum)
- Rijksmonumentenregister 8728: https://monumentenregister.cultureelerfgoed.nl/monumenten/8728
- Archimon, bouwgeschiedenis: https://archimon.nl/groningen/bedumherv.html
- Meting van de scheefstand (2008): https://www.dutchnews.nl/2008/09/europes_most_leaning_tower_is/
- BAG-pand 0005100000001562 (PDOK BAG-WFS) en 3D BAG (LoD2.2): https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000001562
- AHN dsm_05m en dtm_05m (PDOK AHN-WCS).
- Foto's op Wikimedia Commons: `Bedum - Walfriduskerk - voor rechts.jpg`, `Bedum - Walfriduskerk - voor links.jpg`, `Bedum - Walfriduskerk - schuin van achteren.jpg`, `Bedum - Walfriduskerk over Boterdiep.jpg`, `Walfriduskerk, Bedum, Groningen, 22 Augustus 2022 - 01.jpg`, `Zuidoostgevel - Bedum - 20400611 - RCE.jpg`, `Noordgevel - Bedum - 20400604 - RCE.jpg`, `Noordoostgevel - Bedum - 20400606 - RCE.jpg`, `Overzicht van de zuidwestgevel - Bedum - 20400627 - RCE.jpg`.
- OpenStreetMap: https://www.openstreetmap.org/way/270477605
- [Controle op de kaart](http://localhost:3000/kaart/53.30152/6.60334/200/1x1/0).
