# Sint-Corneliuskerk (Weert)

Expressionistische bakstenen kruiskerk uit 1924 van Jules Kayser aan Ittervoorterweg 68 in Swartbroek, gemeente Weert. Het model toont de lage voorbouw aan de noordwestelijke ingang, de zijtoren met klokkenlantaarn en vierzijdige leiennaald, de twee transeptarmen, het drievoudige rechte koor en de schoorsteen. Op de koorkop staat het gemetselde kruis als reliëf. De portaalnatuursteen, spitsbogen, wijzerplaten en galmopeningen zijn vereenvoudigd voor de afdruk. Het metalen kruis en de windvaan op de spits, het fijnste glas-in-lood en het aangrenzende kerkhof vallen buiten het model.

## Ligging en meetcontrole

- Oorsprong RD `[181858, 360103]`. De lokale +X-as wijst onder −66,80° vanaf RD-oost naar het koor. Slug `sint-corneliuskerk-weert`. Vervangt uitsluitend `NL.IMBAG.Pand.0988100000002519`.
- Negen terreinankers zijn getoetst aan AHN en het app-terrein. Laagste AHN-anker +29,7498 m NAP, laagste app-anker +74,1885 m ellipsoïdaal. Bodem 0,50 m onder het plaatsingspeil. Hoofdnok circa +45,84 m NAP. De vereenvoudigde, afgeplatte leientop reikt tot +56,22 m NAP. Het hoogste AHN-punt valt op de spitse kern, waarvan het laatste deel op foto en de meting van de vier schuine vlakken is geïnterpreteerd.
- De modelprojectie dekt 99,998% van de 518,318 m² BAG. De echte app-PDOK dekt 98,935%. Dakranden, muurdetails en de basis van het portaal voegen samen 2,31 m² buiten de BAG-grens toe. De dichtstbijzijnde bestaande BAG-buur ligt 15,37 m van het model. Er is geen overlap.
- Op 2.049 gezamenlijke AHN-cellen is de gemiddelde absolute afwijking 0,338 m voor het model en 0,421 m voor app-PDOK. Binnen 1 m vallen respectievelijk 92,24% en 92,63%, binnen 2 m 95,31% en 95,75%. Op 14 cellen van de echte spits boven +50 m NAP past het model 9/14 binnen 1 m en 14/14 binnen 2 m, tegenover 0/14 en 8/14 voor app-PDOK. Op het schip vallen alle 564 meetcellen binnen 1 m. Het koor haalt 97,22% binnen 1 m, tegenover 95,14% voor app-PDOK.
- [Vier schuine vergelijkingen](vierkanten/foto-pdok-landmark.jpg) tonen foto, echte app-PDOK en model per richting. De kerk is alleen uit dak- en muurvlakken, toren- en kapvolumes, reliëfs en nissen opgebouwd.

## Printcontrole en reproductie

| Uitvoer | Afmeting of functie |
| --- | --- |
| `sint-corneliuskerk-weert.glb` | Eén gesloten kerkmodel met 3.628 driehoeken, metermaat |
| `sint-corneliuskerk-weert.json` | Ligging, terreinankers, BAG-vervanging en bronnen |
| `sint-corneliuskerk-weert-1-1000.stl` | 37,902 × 17,929 × 26,970 mm |
| `sint-corneliuskerk-weert-1-100.stl` | 379,020 × 179,290 × 269,702 mm |

De GLB en beide STL’s hebben nul neerwaartse facetten steiler dan 45° boven de bodem. V2 en V3 berekenen op beide schalen 0 mm³ steun bij 45° en 5 mm bruglimiet, inclusief de kaartrotatie. De STL op 1:100 vraagt een groter bouwvolume dan een Bambu P1S biedt. Een tweede generatie vanuit het script reproduceerde de SHA-256 van alle vier bestanden.

```powershell
node scripts/generate-sint-corneliuskerk-weert.mjs --out draft-models
```

## Bronnen

- [Kerkgebouwen in Limburg, gevels, vensters en torendetails](https://www.kerkgebouwen-in-limburg.nl/kerken/swartbroek/cornelius)
- [Monumenten in Nederland: Limburg, bouwjaar en architectuur](https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0180.php)
- [Wikimedia Commons, overzichtsfoto’s aan de Ittervoorterweg](https://commons.wikimedia.org/wiki/Category:Sint-Corneliuskerk_(Swartbroek))
- [Kadaster BAG](https://bagviewer.kadaster.nl/lvbag/bag-viewer/index.html#?searchQuery=0988100000002519), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0988100000002519), [AHN](https://www.ahn.nl/dataroom) en [PDOK-luchtfotodata](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

De 1:1000-proefuitsnede bevat het hele model en de 3MF zonder steundelen voor het landmark. Bambu Studio maakte 135 lagen tot 27,0 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/181857.50/360102.74/1:380/1x1/0.3)
