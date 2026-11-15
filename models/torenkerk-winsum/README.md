# Torenkerk (Winsum)

Middeleeuwse zaalkerk aan de Kerkstraat in Winsum (Groningen), rijksmonument 39030. Het schip dateert uit de twaalfde eeuw (tufsteenresten in de zuidmuur) en kreeg in de zestiende eeuw grote spitsboogvensters; het romanogotische vijfzijdige koor is dertiende-eeuws, en de inpandige westtoren dateert uit 1693. Het model bevat het steile zadeldak van het schip, dat over het koor in graten doorloopt en aan de westkant tot de gevel doorgaat, de lisenen op de vier koorhoeken, de toren die middenin door het dak steekt, zodat de westgevel naast de toren twee schouders met de dakhelling heeft (het gereduceerde westwerk), de kroonlijst als kraag, de uitlopende spitsvoet en de achtzijdige leien spits met een graat naar elke windrichting.

## Bestanden

- `torenkerk-winsum.glb`: één node `building:kerk`, meters, Y omhoog.
- `torenkerk-winsum.json`: catalogusitem.
- `torenkerk-winsum-1-1000.stl` en `torenkerk-winsum-1-100.stl`: binaire STL in millimeters, Z omhoog.
- Generator: `scripts/generate-torenkerk-winsum.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD (230286; 594375) midden in het schip. De X-as (0,99985; 0,01745) loopt langs de nok van de toren (west) naar het koor (oost), 1,0 graad linksom vanaf RD-oost; die richting komt uit de nok en de dakvlakken in het AHN en valt samen met de zuidgevel in de BAG. Z = 0 is NAP +2,70 m. Het maaiveld loopt af van NAP +3,15 langs de zuidgevel naar +2,6 aan de oostkant. `groundOffsetMetres` is -0,3 en elf `groundSamplePoints` liggen 0,6-0,8 m buiten de zuidgevel, de noordgevel, de westgevel en het koor. Het model vervangt BAG-pand 0053100000004638 (kerk met toren).

## Onderdelen en maten

| Onderdeel | Maat | Bron |
| --- | --- | --- |
| Schip | 23,1 m lang, 10,1-10,6 m breed (BAG), goot NAP +9,6, nok +17,6, dakhelling 57 graden | BAG-contour, AHN-DSM (vlakfit: 57,0 en 59,4 graden) |
| Koor | vijfzijdig, zijden tussen de lisenen uit de BAG, dakvlakken per zijde met dezelfde helling | BAG-contour, AHN-DSM, foto's |
| Lisenen | vier koorhoeken, 0,5-0,7 m voor de muur, afgeschuind tot 0,5 m onder de goot | BAG-contour, foto's |
| Toren | 6,7 x 6,6 m, westgevel gelijk met het schip, kroonlijst NAP +21,0 met kraag van 0,2 m | AHN-DSM, foto's van de westgevel |
| Spits | uitlopende voet tot NAP +22,6, daarboven achtzijdig (straal 2,55 m) tot +39,2 | AHN-DSM, luchtfoto, foto's |
| Vensters | zuid: drie spitsboogvensters 1,5 m breed (NAP +5,2 tot +9,0) en twee kleine rondboogvensters; noord: één spitsboogvenster en twee kleine boven elkaar; koor: vier spitsboogvensters | foto's |
| Toren en westgevel | twee galmgaten per zijde, oculus (west, zuid, noord), deur onder de trap en balkondeur | foto's |

Alle vensters, galmgaten en deuren zijn blinde nissen van 0,35 m diep met een top van 45 graden.

## Geschat en weggelaten

- Geschat: de breedte van de toren (AHN geeft 6,5-7,5 m, foto's van de westgevel 6,6 m), de hoogte van de spitsvoet en de straal van de spits (uit de AHN-flanken), de plaats en maat van de vensters, galmgaten, oculi en deuren (foto's), en de hoogte van de lisenen. Nok en torentop liggen in het AHN circa 0,6 m noordelijker dan het midden van de BAG-contour; het model houdt de BAG-muren aan en legt nok en toren symmetrisch daartussen.
- Weggelaten: de houten buitentrap met balkon en leuningen tegen de westgevel, de windwijzer, de wijzerplaten, de fries met witte velden onder de koorgoot, de schoorsteen bij het koor en het dakoverstek (alle onder 0,9 m of niet printbaar).

## Controle

Eén gesloten solid (genus 0) met vlakke voet; printbaar op 1:1000 met een volumetoename door opvulling onder 3 %. Export op 1:1000 met en zonder landmark: het PDOK-pand verdwijnt (37 tegen 38 PDOK-gebouwen), de voet ligt mediaan 0,67 m onder het PDOK-maaiveld (min 0,30, max 0,87). Vier schuine aanzichten naast de PDOK-reconstructie, die de toren als stomp blok zonder spits en het koor zonder graten toont, en de foto's van de west-, zuid- en noordzijde.

Controlekaart: http://localhost:3000/kaart/53.33049/6.51727/200/1x1/0

## Bronnen

- Wikipedia: https://nl.wikipedia.org/wiki/Torenkerk
- Rijksmonumentenregister: https://monumentenregister.cultureelerfgoed.nl/monumenten/39030
- Foto's op Wikimedia Commons: https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Winsum,_Groningen)
- OpenStreetMap: https://www.openstreetmap.org/way/51882177
- 3D BAG: https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000004638
- AHN-WCS (dsm_05m, dtm_05m): https://service.pdok.nl/rws/ahn/wcs/v1_0
- BAG-WFS: https://service.pdok.nl/lv/bag/wfs/v2_0
- Luchtfoto: https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0
