# Hervormde kerk (Zuidhorn)

Middeleeuwse zaalkerk aan de Kerkstraat 18 in Zuidhorn (Westerkwartier, Groningen), rijksmonument 41079. Volgens Reliwiki was de kerk oorspronkelijk gewijd aan Fabianus en Sebastianus (in OpenStreetMap "Sebastiaan/Fabius"); Wikipedia noemt Gregorius. Het oorspronkelijk tufstenen schip is twaalfde-eeuws, het driezijdige koor vijftiende-eeuws en de twee lagere uitbouwen (dwarspanden) halverwege de noord- en zuidgevel zestiende-eeuws; in de negentiende eeuw zijn de muren bepleisterd. De bakstenen westtoren is deels twaalfde- of dertiende-eeuws, later verhoogd, en kreeg in de zeventiende eeuw een lange naaldspits.

Het model bevat het zadeldak van het schip, dat over het driezijdige koor in graten doorloopt, de kroonlijst, de pilasters op de koorhoeken, een dakkapel op het zuidelijke dakvlak, de twee uitbouwen met een eigen zadeldak haaks op het schip en een topgevel met pinakels, de westtoren met de twee grote schuine steunberen die diagonaal uit de westhoeken lopen, galmgaten, uurwerken, de kraag onder de torengoot en de vierzijdige ingezwenkte naaldspits.

## Bestanden

- `sebastiaan-fabius-zuidhorn.glb`: één node `building:kerk`, meters, Y omhoog.
- `sebastiaan-fabius-zuidhorn.json`: catalogusitem.
- `sebastiaan-fabius-zuidhorn-1-1000.stl` en `sebastiaan-fabius-zuidhorn-1-100.stl`: binaire STL in millimeters, Z omhoog.
- Generator: `scripts/generate-sebastiaan-fabius-zuidhorn.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD (223097; 584451) midden in het schip. De X-as (0,95931; 0,28234) loopt langs de nok van de toren (west) naar het koor (oost), 16,4 graden linksom vanaf RD-oost; die richting komt uit de lange gevels in de BAG en de nok in het AHN. Z = 0 is NAP +4,10 m; het maaiveld rondom ligt tussen NAP +3,9 en +4,2. `groundOffsetMetres` is -0,3 en twaalf `groundSamplePoints` liggen 0,6-0,8 m buiten beide langsgevels, de uitbouwen, het koor en de toren. Het model vervangt BAG-pand 0056100000000635 (kerk met toren).

## Onderdelen en maten

| Onderdeel | Maat | Bron |
| --- | --- | --- |
| Schip | 28,5 m tot het koor, 9,8 m breed, goot NAP +10,7, nok +17,1, dakhelling 52,5 graden | BAG-contour, AHN-DSM (vlakfit 52,6 en 52,5 graden) |
| Koor | driezijdig (oostzijde 4,9 m), dakvlakken per zijde door de goot en het eindpunt van de nok (oostvlak 63 graden) | BAG-contour, AHN-DSM, foto's |
| Kroonlijst en pilasters | kraag van 0,3 m onder 45 graden langs schip en koor; pilasters 0,9 m breed, 0,3 m voor de muur op de vier koorhoeken | foto's |
| Uitbouwen | noord 6,9 x 3,3 m, goot NAP +10,8, nok +13,5; zuid 7,0 x 3,1 m, goot +9,8, nok +12,5; middenin een zadeldak van 51 graden, plat stuk langs de zijmuren, topgevel 0,4 m boven het dak, pinakels op de hoeken en de top | BAG-contour, AHN-DSM, luchtfoto, foto's |
| Toren | 4,8 x 5,2 m, muren tot NAP +21,25, kraag en goot tot +21,5 | BAG-contour, AHN-DSM |
| Spits | vierzijdig met de graten op de hoeken, ingezwenkte voet (+22,6 en +24,3) en naald tot NAP +42,7 | AHN-DSM, luchtfoto, foto's |
| Steunberen | twee diagonale steunberen van 1,15-1,25 m breed en 4,1-4,2 m lang, bovenvlak onder 70 graden van 0,3 m boven het maaiveld tot circa NAP +15 aan de toren | BAG-contour, AHN-DSM, foto van de westzijde |
| Vensters en deuren | zuid: twee vensters west en twee grote vensters plus een deur oost van de uitbouw; noord: een groot dubbel venster en een kleiner venster west, twee vensters oost; koor: groot venster oost, deur zuidoost; uitbouwen: deur met twee vensters in de topgevel | foto's |
| Toren | west: deur, twee kleine vensters, één galmgat; noord, zuid en oost: twee galmgaten en een uurwerk (schijf van 1,2 m) | foto's |

Vensters, deuren en galmgaten zijn blinde nissen van 0,35 m diep met een top van 45 graden.

## Geschat en weggelaten

- Geschat: de diepte van de toren (de oostgevel staat in het schip; AHN 4,8-5,0 m), de vorm van de ingezwenkte spitsvoet (AHN-randen en foto's), het verloop van de steunberen tussen de AHN-punten, de dakvorm van de uitbouwen (plat stuk langs de zijmuren uit het AHN, de topgevel uit de foto van de zuidelijke uitbouw, de noordelijke naar analogie), de plaats en maat van vensters, deuren, galmgaten en uurwerken (foto's), de dakkapel en de pilasters.
- Weggelaten: de dakkapel op de zuidoostzijde van het koordak (plaats onzeker), de dakkapel op de spitsvoet, de schoorstenen, de ster op het koordak, de windwijzer, de muurankers, de plint en de klauwstukken van de topgevels (alle onder 0,9 m of niet printbaar).

## Controle

Eén gesloten solid (genus 0) met vlakke voet; printbaar op 1:1000 met een volumetoename door opvulling onder 3 %. Export op 1:1000 met en zonder landmark: het PDOK-pand verdwijnt (35 tegen 36 PDOK-gebouwen), de voet ligt mediaan 0,65 m onder het PDOK-maaiveld (min 0,35, max 0,77). Vier schuine aanzichten naast de PDOK-reconstructie, die de toren als hoge wig zonder spits en de uitbouwen als blokken toont, en de foto's van de noordwest-, zuid-, noordoost- en oostzijde.

Controlekaart: http://localhost:3000/kaart/53.24229/6.40720/200/1x1/0

## Bronnen

- Wikipedia: https://nl.wikipedia.org/wiki/Kerk_van_Zuidhorn
- Reliwiki: https://reliwiki.nl/index.php/Zuidhorn,_Kerkstraat_18_-_Hervormde_Kerk
- Rijksmonumentenregister: https://monumentenregister.cultureelerfgoed.nl/monumenten/41079
- Foto's op Wikimedia Commons: https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Zuidhorn)
- OpenStreetMap: https://www.openstreetmap.org/way/278924542
- 3D BAG: https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000000635
- AHN-WCS (dsm_05m, dtm_05m): https://service.pdok.nl/rws/ahn/wcs/v1_0
- BAG-WFS: https://service.pdok.nl/lv/bag/wfs/v2_0
- Luchtfoto: https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0
