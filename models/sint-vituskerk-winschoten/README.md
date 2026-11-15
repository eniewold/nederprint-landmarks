# Sint-Vituskerk (Winschoten)

Rooms-katholieke kerk van Alfred Tepe (1880) aan de Langestraat, een kleine neogotische driebeukige pseudobasiliek. Het model bevat het steile zadeldak over het middenschip dat aan de oostkant met schilddakvlakken over de driezijdige koorsluiting doorloopt, de lessenaarsdaken over beide zijbeuken (0,6 m onder de goot van het middenschip), twee dakkapellen op het schipdak, de westtoren met versnijding, overstekende kroonlijst en achtzijdige leien spits op een uitlopende voet, de achtzijdige traptoren in de noordwesthoek, de zijbeukgevel naast de toren met horizontale borstwering, de steunberen van het koor en de noordbeuk, de sacristie met schilddak tegen de zuidoosthoek en de lage platte aanbouw aan de noordzijde, die in de BAG bij hetzelfde pand hoort.

## Bestanden

- `sint-vituskerk-winschoten.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-vituskerk-winschoten.json`: catalogusitem.
- `sint-vituskerk-winschoten-1-1000.stl` en `sint-vituskerk-winschoten-1-100.stl`: binaire STL in millimeters, Z omhoog.
- Generator: `scripts/generate-sint-vituskerk-winschoten.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD (265287; 574449) in het schip; de X-as (0,57215; 0,82015) loopt langs de nok van de toren (zuidwest) naar het koor (noordoost), 55,1 graden linksom vanaf het oosten, gemeten aan de muren in de BAG-contour en de nok en goten in het AHN. Z = 0 is NAP +2,70 m (maaiveld langs de zuidgevel). `groundOffsetMetres` is -0,3 en twaalf `groundSamplePoints` liggen 0,6-1 m buiten de zuidgevel, de noordgevel, voor de toren en aan de oostkant. Het model vervangt BAG-pand 1895100000008458 (kerk, sacristie en noordelijke aanbouw).

## Onderdelen en maten

| Onderdeel | Maat | Bron |
| --- | --- | --- |
| Middenschip | 6,1 m breed, nok NAP +16,75, 57 graden, goot +12,05 | AHN-DSM, 3D BAG (57,7-59,3 graden) |
| Koorsluiting | 3/8 achthoek, apothema 3,05 m, schilddakvlakken op dezelfde helling | BAG-contour, 3D BAG |
| Zijbeuken | 3,2 m breed, lessenaarsdak 32 graden van NAP +11,5 naar goot +9,55 | AHN-DSM, 3D BAG (31,8-32,5 graden) |
| Toren | onderbouw 5,36 m, versnijding op 11,5 m naar 4,9 m, kroonlijst NAP +21,0 | BAG-contour, AHN-DSM, foto's |
| Spits | achtzijdig, apothema 1,95 m op NAP +22,4, top +37,5 | AHN-DSM (helling uit de flanken) |
| Traptoren | achtzijdig, apothema 1,3 m, muur tot NAP +14,75, dak tot +16,95 | BAG-contour, AHN-DSM, foto's |
| Sacristie | 4,6 x 3,2 m, schilddak 58 graden, goot NAP +7,0 | AHN-DSM, 3D BAG |
| Noordelijke aanbouw | plat, NAP +5,55 en +6,0 | 3D BAG, AHN-DSM |

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de versnijding en de klok- en galmgeleding, de vorm van de uitlopende spitsvoet, de hoogte van de traptoren (AHN en foto verschillen circa 0,5 m), de borstwering van de zuidelijke zijbeukgevel, de plaats van de vensters in zijbeuken en koor (geen foto van de zijgevels), de dakkapellen (alleen als pieken in het AHN en op de luchtfoto) en de steunberen van het koor. De top van de spits is uit de AHN-flanken geëxtrapoleerd (DSM-maximum NAP +36,2).
- Weggelaten: kruis en windhaan, het luikje in de spitsvoet, de spitsboogfriezen en lijsten, de smalle lancetten naast de wijzerplaat en in de traptoren, en het dakkruis op het koor (alle onder 0,9 m). Vensters, portaal, galmgaten en wijzerplaten zijn blinde nissen van 0,25-0,5 m.

## Controle

Eén gesloten solid (genus 0) met vlakke voet; printbaar op 1:1000 zonder noemenswaardige opvulling (volumetoename onder 3 %). Export op 1:1000 met en zonder landmark: het PDOK-pand verdwijnt, de voet ligt mediaan 0,63 m onder het PDOK-maaiveld (min 0,37, max 0,78). Vier schuine aanzichten naast de PDOK-reconstructie, die toren en spits mist, en de foto's van de westgevel.

Controlekaart: http://localhost:3000/kaart/53.14542/7.03558/200/1x1/0

## Bronnen

- Wikipedia (Tepe, 1880, pseudobasiliek): https://nl.wikipedia.org/wiki/Sint-Vituskerk_(Winschoten)
- 3D BAG: https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000008458
- AHN-WCS (dsm_05m, dtm_05m): https://service.pdok.nl/rws/ahn/wcs/v1_0
- BAG-WFS: https://service.pdok.nl/lv/bag/wfs/v2_0
- Foto's op Wikimedia Commons: https://commons.wikimedia.org/wiki/Category:Sint-Vituskerk_(Winschoten)
