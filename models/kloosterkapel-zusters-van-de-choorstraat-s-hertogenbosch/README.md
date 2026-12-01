# Kloosterkapel Zusters van de Choorstraat ('s-Hertogenbosch)

Neogotische kloosterkapel van W.Th. van Aalst uit 1910–1911, rijksmonument 522395. De kapel staat op het binnenhof van het voormalige Liefdesgesticht In Omnibus Charitas bij Choorstraat 7 en Papenhulst 5. Het model omvat de kruisbasiliek met vier schiptraveeën, platte zijbeukdaken met lage borstweringen, vijfzijdig koor, twee lage schilddakuitbouwen, het westelijke aansluitvolume, twee traptorentjes en de achtzijdige vieringsruiter. De transeptvensters hebben een vereenvoudigde tracering met drie lancetten en een rozet.

## Ligging, maten en afbakening

- Oorsprong RD `[149634, 410938]`. Lokale +X volgt de schipnok naar het oostkoor op +0,46° vanaf RD-oost. De grondslag is het enige kapel-BAG-pand `NL.IMBAG.Pand.0796100000439698`.
- De oude verbinding met de kloostervleugels ligt in twee BAG-panden. Het lage bouwdeel binnen de kapelcontour is opgenomen. De aansluitende voormalige kloostervleugel `NL.IMBAG.Pand.0796100000257774` heeft een eigen BAG. De echte kaartmesh van die vleugel heeft nul intersectie met het model. De resterende registratieafstand aan de gedeelde naad is 0,023 m. Tegen de exacte buur-BAG zit een afrondingsstrook van minder dan 0,001 m².
- Acht maaiveldpunten zijn getoetst aan AHN-DTM en het echte app-terrein. Laagste plaatsingspeil +6,13745 m NAP respectievelijk +49,71767 m ellipsoïdaal. De onderkant ligt 0,50 m dieper.
- De hoofdschipnok ligt rond +27,34 m NAP. De lantaarn en de steile leiennaald van de dakruiter volgen de schuine foto’s en het AHN-punt +38,914 m NAP. De afgeronde printmaat voor de leientop is +38,75 m NAP. De echte app-PDOK-top ligt rond +30,35 m NAP. Toppen van de twee noordelijke traptorentjes zijn geschat op +25,08 en +30,23 m NAP op basis van AHN en foto’s.
- Actuele luchtfoto, meetpunten en het fotoverslag van Ton Vogel ondersteunen een traptorentje bij de noordwestelijke hoek en een bij het noordoostelijke transept. Het register noemt ook traptorentjes tegen beide oostelijke transeptarmen. Aan de zuidoostkant tonen actuele beelden een lage schilddakuitbouw met dakkapel. De hoogte van de beide biechtstoeluitbouwen, het glasreliëf en de koorvensters zijn uit fotografie en beschrijving geschat. Een direct buitenbeeld van het hele zuidoostkoor ontbreekt. IJzeren topkruisen, losse balusters en het fijnste glas- en steenmaaswerk zijn vanwege de printmaat weggelaten.

## Contour- en hoogtetoets

De modelprojectie dekt 99,998% van de 669,551 m² BAG, tegenover 99,633% voor app-PDOK. Gemeten op dezelfde 2.521 DSM-cellen liggen 83,30% binnen 1 m en 86,95% binnen 2 m. App-PDOK haalt respectievelijk 82,74% en 87,11%. De gemiddelde absolute hoogteafwijking is 0,831 m tegen 0,902 m. Bij de viering vallen 8 van 16 cellen binnen 1 m en 11 binnen 2 m, tegenover 1 en 9 voor app-PDOK. Gemiddelde absolute hoogteafwijkingen zijn 1,684 m en 2,715 m in deze deelzone.

## Printcontrole en reproductie

| Uitvoer | Afmeting of functie |
| --- | --- |
| `kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch.glb` | Eén gesloten volume, 9.070 driehoeken, metermaat |
| `kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch.json` | Plaatsing, terreinankers, BAG-vervanging en bronnen |
| `kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch-1-1000.stl` | 38,493 × 21,738 × 33,113 mm |
| `kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch-1-100.stl` | 384,930 × 217,380 × 331,125 mm |

De GLB en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, inclusief de kaartrotatie. De STL op 1:100 vraagt een groter bouwvolume dan een Bambu P1S biedt. De generator produceerde bij een tweede uitvoering alle vier bestanden byte-identiek.

```powershell
node scripts/generate-kloosterkapel-zusters-van-de-choorstraat-s-hertogenbosch.mjs --out draft-models
```

## Bronnen

- [Rijksmonumentenregister 522395](https://monumentenregister.cultureelerfgoed.nl/monumenten/522395)
- [Bossche Encyclopedie, opname Ton Vogel en monumentbeschrijving](https://www.bossche-encyclopedie.nl/overig/kapellen/kapel%20zusters%20van%20de%20choorstraat.htm)
- [Congregatiearchief, De Heeriaan 2014 p. 10](https://congregatiedmj.nl/wp-content/uploads/2015/06/Heeriaan2014-4.pdf#page=10), [2020 p. 25](https://congregatiedmj.nl/wp-content/uploads/2020/10/Heeriaan2_2020_DEF.pdf#page=25) en [2015 p. 17 over het koorglas](https://congregatiedmj.nl/wp-content/uploads/2015/06/Heeriaan2015-1.pdf#page=17)
- [Bastion Oranje, binnenhof en kloosterverbinding rond 2003](https://www.bastionoranje.nl/index.php?artikel=445&categorie=390&pagina=nieuws)
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0796100000439698), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0796100000439698), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

Kaartlaag aan en uit vergeleken. De proefexport van 100 × 100 mm op 1:1000 bevat de hele kapel, beide traptorentjes en de top van de vieringsspits. V3 op 45° heeft voor de kapel geen steunobject aangemaakt. Bambu Studio gaf met nozzle 0,4 mm, lagen van 0,2 mm en steun uit 166 lagen tot 33,2 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/149634.48/410937.87/1:380/1x1/359.94)
