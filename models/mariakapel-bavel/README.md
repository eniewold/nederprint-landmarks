# Mariakapel (Bavel)

De vrijstaande bakstenen Mariakapel aan de Roosbergseweg bij de aansluiting met de Bavelse Hei is in 1951 gebouwd door het Brabantse studentengilde naar ontwerp van Vincent van Hezik. Bisschop Baeten wijdde de kapel op 5 augustus in.

## Ligging en vorm

- RD-oorsprong `[116017.4,396948.8]`. De lokale +X-as wijst onder 117,60° linksom vanaf RD-oost naar het noordwestelijke voorportaal. Het actuele BGT-object `G0758.2dc2d05d1ec6412ca2ee6c8c68a14d8a` registreert de kapel als overkapping. OpenStreetMap vermeldt de oude BAG-code `0758100000070853`. Op deze plek bevat de actuele BAG geen pand. In de exacte PDOK-productie staan alleen de twee panden in de omgeving, op ten minste 21,15 m van de modelprojectie. De manifestplaatsing voegt het bouwwerk toe zonder BAG- of BGT-vervanging.
- De projectie dekt de volledige 9,181 m² van de BGT-contour. De totale modelprojectie is 14,168 m² door het dak boven het open portaal en de overstekende dakranden. De actuele orthofoto bevestigt het dak en de plaatsing. Er is geen overlap met de productiemeshes van naburige gebouwen.
- De twee kapvlakken, drie koorschilden, twee bakstenen penanten, segmentboog en twee koorramen komen uit de BGT-contour en vier buitenfoto’s. De twee ondiepe driehoeken geven het houten kapspant aan. De luifel en boog zijn afgeschuind en de nissen zijn ondiep genoeg voor schaal 1:1000.
- Vier terreinankers zijn getoetst aan AHN en het exacte app-terrein. Het minimum is +6,919 m NAP en +50,899756 m ellipsoïdaal. De bodem ligt 0,43 m onder dit plaatsingspeil. De dakvoet ligt naar schatting op +9,18 m NAP en de nok op +10,38 m NAP. Bij negen bruikbare AHN-cellen vallen acht hoogten binnen 1 m en alle negen binnen 2 m. De omringende boomkronen beperken de nauwkeurigheid van de hoogtevergelijking. Fijne pannen, het binnenwerk, bloemenbakken, zitbanken en hekwerk zijn buiten het model gehouden.

## Vergelijking

In `vierkanten/foto-pdok-landmark.jpg` staan de vier buitenfoto’s van Reliwiki naast het werkelijke productieterrein en hetzelfde terrein met het landmark. De middelste kolom bevat 56 driehoeken uit het app-terrein in de directe uitsnede en nul gebouwdriehoeken.

## Printcontrole

| Uitvoer | Afmeting of functie |
| --- | --- |
| `mariakapel-bavel.glb` | Eén gesloten volume van 304 driehoeken in meters |
| `mariakapel-bavel.json` | Plaatsing, vier terreinankers, bouwjaar en bronnen |
| `mariakapel-bavel-1-1000.stl` | 4,278 × 3,574 × 3,886 mm |
| `mariakapel-bavel-1-100.stl` | 42,780 × 35,740 × 38,861 mm |

De GLB en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. Bij 45° en 5 mm bruglimiet berekent V3 op beide schalen 0 mm³ steun. V2 berekent op 1:1000 ook 0 mm³ en op 1:100 circa 56,866 mm³ rond de luifel, of 0,162% van het modelvolume. De simulaties zijn uitgevoerd met de kaartrotatie. De generator produceerde bij een tweede uitvoering alle vier bestanden byte-identiek.

```powershell
node scripts/generate-mariakapel-bavel.mjs --out draft-models
```

[Kaartcontrole](http://127.0.0.1:3000/kaart/rd/116017.32/396949.59/1:380/1x1/359.56)

## Bronnen

- [Dorpsraad Bavel, Het kapelleke](https://www.dorpsraadbavel.nl/post/het-kapelleke)
- [Bavel.info, historische opname en inwijding van de kapel](https://bavel.info/extra_informatie/15%20Het_hart_van_de_baronie_breda_en_zes_dorpen_1930_1980.html)
- [Reliwiki, buitenfoto’s van jk uit 2012 en de MIP-beschrijving](https://reliwiki.nl/index.php/Bavel,_Roosbergseweg_thv_27_-_Mariakapel)
- [PDOK BGT, overig bouwwerk](https://api.pdok.nl/lv/bgt/ogc/v1/collections/overigbouwwerk/items?bbox=4.8246,51.5599,4.8255,51.5604)
- [Kadastrale BAG Viewer](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0758100000070853)
- [OpenStreetMap, kapel en oude BAG-verwijzing](https://www.openstreetmap.org/way/267814701)
- [AHN Dataroom](https://www.ahn.nl/dataroom) en [PDOK Luchtfoto](https://www.pdok.nl/introductie/-/article/pdok-luchtfoto-rgb)

Kaartlaag aan en uit vergeleken. De volledige kapel staat in de proefexport van 100 × 100 mm op 1:1000. Met V3 op 45° is er geen steunobject voor de kapel. Bambu Studio gaf met nozzle 0,4 mm, lagen van 0,2 mm en steun uit 19 lagen tot 3,8 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/116017.32/396949.59/1:380/1x1/359.56)
