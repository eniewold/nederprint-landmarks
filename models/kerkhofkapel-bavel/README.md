# Kerkhofkapel (Bavel)

Neogotische kerkhofkapel annex baarhuisje aan Kerkstraat 1 in Bavel, rijksmonument 519045. Het gebouw dateert volgens het Rijksmonumentenregister uit 1898 en is vermoedelijk ontworpen door J.J. van Langelaar. De kapel staat op de centrale as van het oude kerkhof. De Maria-Hemelvaartkerk aan de overkant is een afzonderlijk BAG-pand en rijksmonument.

## Vorm, ligging en maatvoering

- RD-oorsprong `[116293,397584]`. De lokale +X-as wijst over de nok naar de open westelijke kapel, op 187,75° linksom vanaf RD-oost. Het landmark vervangt uitsluitend `NL.IMBAG.Pand.0758100000106333`.
- Het leien zadeldak volgt de gemeten nok op +14,20 m NAP. De ezelsrug op de verhoogde westelijke geveltop is uit foto’s geschat op +14,36 m NAP. Het puntje is voor de laatste filamentbaan licht afgeplat. Foto’s bevestigen de brede open spitsboog, de achterdeur van het baarhuisje, twee zijventilatieopeningen en zes aangehechte grafplaten als ondiep reliëf.
- Zes maaiveldpunten zijn getoetst aan AHN-DTM en het echte app-terrein. De laagste waarden zijn +7,117804 m NAP en +51,085804 m ellipsoïdaal. De onderkant ligt 0,43 m onder dit plaatsingspeil. De doorgang, afgeschuinde steenranden en hoogte van de grafplaten zijn uit foto’s geschat. Het dunne ijzeren nokkruis, de muurschildering, inscripties, de losse graven en het vrijstaande kerkhofhek zijn weggelaten.
- De modelprojectie dekt 100% van 13,009 m² BAG, tegenover 98,798% voor app-PDOK. De drempel, voorste voetblokken, aangehechte platen en dakranden voegen in projectie samen 2,636 m² buiten de BAG toe. Er is geen overlap met andere BAG-panden. De dichtstbijzijnde bestaande buur ligt 15,67 m van het model.

## Vergelijking en printcontrole

Op twintig gezamenlijke AHN-cellen liggen bij het model 16 binnen 1 m en 18 binnen 2 m. Bij app-PDOK zijn dat er 17 en 18. Op negen schone nokcellen vallen beide binnen 1 m, met een gemiddelde absolute fout van 0,267 m voor het maatmodel en 0,349 m voor app-PDOK. De lage meetcellen langs de gevellijn meten deels het verticale overgangsvlak en de open boog. Het doel van het maatmodel is de zichtbare voorgevel en de bouwdetails aan zij- en achtergevel te herstellen.

| Uitvoer | Afmeting of functie |
| --- | --- |
| `kerkhofkapel-bavel.glb` | Eén gesloten volume, 588 driehoeken, metermaat |
| `kerkhofkapel-bavel.json` | Plaatsing, terreinankers, BAG-vervanging en bronnen |
| `kerkhofkapel-bavel-1-1000.stl` | 3,615 × 4,463 × 7,672 mm |
| `kerkhofkapel-bavel-1-100.stl` | 36,150 × 44,630 × 76,722 mm |

De GLB en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, inclusief de kaartrotatie. De generator produceerde bij een tweede uitvoering alle vier bestanden byte-identiek.

```powershell
node scripts/generate-kerkhofkapel-bavel.mjs --out draft-models
```

## Bronnen

- [Rijksmonumentenregister 519045, datering en architectuur](https://monumentenregister.cultureelerfgoed.nl/monumenten/519045)
- [Stichting Kerkhof Bavel, geschiedenis van de kapel](https://www.kerkhofbavel.nl/index.php/noemenswaardigheden/) en [openbare virtuele rondgang](https://www.kerkhofbavel.nl/tour/index.html)
- [Wikimedia Commons, kerkhofkapel en frontfoto van AcroniusZ](https://commons.wikimedia.org/wiki/Category:Kerkhofkapel,_Kerkhof_Bavel)
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0758100000106333), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0758100000106333), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

Kaartlaag aan en uit vergeleken. De proefexport van 100 × 100 mm op 1:1000 bevat de hele kerkhofkapel met verhoogde topgevel. V3 op 45° voegt geen steunobject toe. Bambu Studio gaf met nozzle 0,4 mm, lagen van 0,2 mm en steun uit 38 lagen tot 7,6 mm zonder waarschuwingen. [Controlekaart](http://127.0.0.1:3000/kaart/rd/116293.33/397583.85/1:380/1x1/359.56)
