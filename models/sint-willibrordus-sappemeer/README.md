# Sint-Willibrorduskerk (Sappemeer)

Rooms-katholieke hallenkerk van P.J.H. Cuypers (1872-1873) aan de Noorderstraat. Het model bevat het brede zadeldak over schip en zijbeuken, de zes dwarse puntgevels met zadeldak boven elke travee van beide zijbeuken (met pinakel op de top), de steunberen, het vijfzijdige koor onder schilddakvlakken, de westtoren met vier puntgevels en achtzijdige spits, de achtzijdige traptoren, de lage aanbouwen naast de toren, de sacristie aan de zuidkant en de pastorie met het platte verbindingsgebouw, die in de BAG bij hetzelfde pand horen.

## Bestanden

- `sint-willibrordus-sappemeer.glb`: één node `building:kerk`, meters, Y omhoog.
- `sint-willibrordus-sappemeer.json`: catalogusitem.
- `sint-willibrordus-sappemeer-1-1000.stl` en `sint-willibrordus-sappemeer-1-100.stl`: binaire STL in millimeters, Z omhoog.
- Generator: `scripts/generate-sint-willibrordus-sappemeer.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD (248350; 576117,5) in het schip; de X-as (0,99901; 0,04449) loopt langs de nok van de toren (west) naar het koor (oost), 2,55 graden linksom vanaf het oosten, gemeten aan de muren in de BAG-contour en de nok in het AHN. Z = 0 is NAP +1,95 m. `groundOffsetMetres` is -0,5 en elf `groundSamplePoints` liggen buiten de langsgevels, de toren en de zuidoosthoek. Het model vervangt BAG-pand 0018100000124263 (kerk, sacristie, verbindingsgebouw en pastorie).

## Onderdelen en maten

| Onderdeel | Maat | Bron |
| --- | --- | --- |
| Hoofddak over de hele hallenkerk | nok NAP +18,40, 47 graden, goot circa +8,9 | 3D BAG, AHN-DSM |
| Dwarse puntgevels (6 per zijde) | nok NAP +14,0, 60 graden, travee 5,6-5,9 m | 3D BAG, AHN-DSM, BAG-steunberen |
| Koor | halve tienhoek, straal 4,85 m, goot NAP +13,2, 48 graden | BAG-contour, 3D BAG, AHN |
| Toren | 6,2 m in het vierkant, kroonlijst NAP +24,3, gevels +30,3, spits +42,3 | AHN-DSM, foto's |
| Traptoren | achtzijdig, romp tot NAP +16,5, spits +23,1 | AHN-DSM, foto west |
| Sacristie | plat deel NAP +5,3, puntgevel nok +11,2 (54 graden) | 3D BAG, AHN |
| Verbindingsgebouw en pastorie | plat +6,1; pastorie goot +10,0, plat dak +13,6 | 3D BAG |

## Geschat en weggelaten

- Geschat uit foto's: de hoogte van de torengevels (AHN en foto verschillen circa 1 m), de top van de spits (AHN-DSM gaf 41,0 m, het dunne bovendeel valt tussen de meetpunten), de lessenaarsdaken naast de toren (noordzijde alleen uit foto's), de vensters en nissen, de pinakels op de gevels en de twee dakkapellen bij het koor.
- Weggelaten: kruizen, windwijzer, de bliksemafleider aan de spits, de kleine dakkapellen in de spits, randen en lijsten onder 0,9 m. Vensters zijn blinde nissen van 0,25-0,5 m.

## Controle

Eén gesloten solid (genus 0) met vlakke voet; printbaar op 1:1000 met minder dan 3 % opvulling. Export op 1:1000 met en zonder landmark en vier schuine aanzichten naast de PDOK-reconstructie (die de toren mist) en de foto's van alle kanten.

Controlekaart: http://localhost:3000/kaart/53.16369/6.78314/200/1x1/0

## Bronnen

- 3D BAG: https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0018100000124263
- AHN-WCS (dsm_05m, dtm_05m): https://service.pdok.nl/rws/ahn/wcs/v1_0
- BAG-WFS: https://service.pdok.nl/lv/bag/wfs/v2_0
- Foto's Rijksdienst voor het Cultureel Erfgoed op Wikimedia Commons: https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Sappemeer)
- Archimon (Cuypers, hallenkerk, gevel per travee): https://archimon.nl/groningen/sappemeerwillibrord.html
