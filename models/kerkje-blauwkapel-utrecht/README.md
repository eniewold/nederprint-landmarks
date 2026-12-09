# Kerkje van Blauwkapel (Utrecht)

Laatgotisch kerkje aan Kapeldwarsweg 21 met een eenbeukig schip, twee smalle dwarskapellen, een driezijdig gesloten koor en een deels ingebouwde westtoren. De gemeente Utrecht dateert het huidige kerkgebouw vermoedelijk aan het begin van de 16e eeuw. Een kapel stond hier al in de middeleeuwen. BAG vermeldt 1959. De documentatie van de restauratie in 1959–1960 beschrijft vernieuwing van het houtwerk, herstel van bestaande muren en terugplaatsing van glas en klok.

## Model en plaatsing

- De RD-oorsprong ligt op `[138034, 458612]` (EPSG:28992). De lokale X-as volgt de nok van toren naar koor, 19,45° zuidelijk van oost. Het referentiemaaiveld ligt op NAP +1,08 m.
- Kerk, kapellen en toren vervangen samen `NL.IMBAG.Pand.0344100000068856`. De modelvoet overlapt 147,52 van 147,58 m² van de BAG-contour (99,96%).
- De hoofd-, koor- en dwarskappen volgen afzonderlijke rechte dakvlakken op basis van 3D BAG en AHN. De hoofdnok ligt rond NAP +11,52 m. De hoogste AHN-meting binnen de lokale torenomtrek is NAP +16,99 m. De gemeente noemt een torenhoogte van 17 m. Het model legt de top van het leien dak zonder windvaan op NAP +16,68 m.
- Geschat uit foto's en hoogtegegevens zijn de schachtversmalling, dakvoet en top van de vierzijdige spits, de afmetingen van de galmgaten, ingang en spitsboogvensters en de afwerking aan de aansluiting van de dwarskapellen.
- De windvaan, fijn maaswerk en afzonderlijke metselprofielen zijn weggelaten vanwege schaal 1:1000. Vensters, deur en galmgaten zijn als blinde nissen uitgevoerd.

## Controle

Vier schuine aanzichten van model en automatische 3D BAG-reconstructie zijn vergeleken met de luchtfoto en de beschikbare bronfoto's. De westzijden tonen de gereconstrueerde vierzijdige spits, de toegang en het hoge torenvenster. Op de oostzijden zijn de driezijdige koorsluiting, de kapelvensters en de twee afzonderlijke dwarskappen te zien. De foto's van de gemeente Utrecht tonen de westelijke aanblik en de koorzijde aan het water.

Het GLB bevat één gesloten gebouwvolume. Het binaire STL meet 21,9 × 12,2 × 16,1 mm op 1:1000 en heeft 1.028 driehoeken. Iedere rand hoort bij twee vlakken. Er zijn geen driehoeken met oppervlak nul en de controle op onondersteunde 45°-vlakken geeft geen vlakken groter dan 0,02 m² op ware grootte.

Genereren met `node scripts/generate-kerkje-blauwkapel-utrecht.mjs`.

[Controlekaart](http://localhost:3000/kaart/52.115475/5.139509/300/1:1/0)

## Bronnen

- [Rijksmonument 36182](https://monumentenregister.cultureelerfgoed.nl/monumenten/36182)
- [Gemeente Utrecht, kerkgeschiedenis en foto's](https://erfgoed.utrecht.nl/verhalen/kerkje-van-blauwkapel)
- [Oud-Utrecht, restauratieverslag](https://oud-utrecht.nl/images/pdf-bestanden/Bijlagen/Restauraties%20in%20stad%20en%20provincie.pdf#page=1)
- [Westgevel en toren in Avondwandelingen](https://www.avondwandelingen.nl/Wandeling22.html)
- [OpenStreetMap](https://www.openstreetmap.org/way/300213484)
- [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000068856), [AHN](https://www.ahn.nl/ahn-viewer) en [actuele PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

