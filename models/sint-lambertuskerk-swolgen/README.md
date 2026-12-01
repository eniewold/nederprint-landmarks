# Sint-Lambertuskerk in Swolgen

De Sint-Lambertuskerk aan de Monseigneur Aertsstraat 6 is rijksmonument 28443. Het driezijdig gesloten laatgotische koor stamt uit de vijftiende eeuw. Na de verwoesting in 1944 werden het pseudobasilicale schip en de westtoren in 1951–1953 naar ontwerp van Jules Kayser herbouwd. Het koor, de sacristie en delen van de oostelijke schiptraveeën bleven bewaard. [Rijksmonument 28443](https://monumentenregister.cultureelerfgoed.nl/monumenten/28443) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/lambertus)

Het model bevat het noordportaal, zuidelijke dooptransept, beide zijbeuken, koor, lage aanbouwen en sacristie. De westtoren heeft een traptorentje, een afgeschuind belfort met dubbele galmopeningen en een ingesnoerde spits met uivormige bekroning. De met koper beklede dakruiter en vier dakkapellen zijn afzonderlijke volumes. De galmopeningen, wijzerplaten en lantaarn zijn uitgevoerd als zelfdragende verdieping. Fijn metaal, leien, raamtracering en losstaande onderdelen van het kerkhof zijn weggelaten. [Dronefoto van de toren](https://commons.wikimedia.org/wiki/File:Swolgen_drone_panorama.jpg) · [Fotoreeks van de kerk](https://www.kerkgebouwen-in-limburg.nl/kerken/swolgen/lambertus)

## Ligging en maatcontrole

- Oorsprong RD `[205683, 389457]`. De lokale X-as loopt onder −4,3° vanaf RD-oost van westtoren naar oostkoor. De negen terreinankers zijn getoetst aan AHN en de webshoptegel. Minimum +19,4803 m NAP respectievelijk +63,926230 m ellipsoïdaal. De fundering loopt 0,50 m onder het ankerpeil door.
- De catalogus vervangt uitsluitend `NL.IMBAG.Pand.1507100000005621`. De projectie dekt 99,999% van 612,856 m² BAG en overlapt geen ander actief gebouw. Circa 11,91 m² buiten BAG komt van steunberen, gootlijsten, torenkroon en ingangsbordes. De kleinste afstand tot een actief BAG-pand is 7,07 m. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items)
- De gemodelleerde hoofdnok ligt rond +36,90 m NAP. De koornok ligt rond +34,64 m, de belfortdakvoet op +46,46 m. De torenspits met ui eindigt op +54,59 m en de lager gelegen dakruiter is uit foto’s geschat op +43,26 m. De hoogste twee AHN-retouren bij de ui liggen op +54,387 en +54,307 m. De webshoptegel telt 945 driehoeken en bereikt geijkt op het terrein +47,16 m NAP. [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000005621) · [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0)

| AHN-regio | Gemeenschappelijke meetcellen | Model binnen 1 m / 2 m | Webshoptegel binnen 1 m / 2 m |
|---|---:|---:|---:|
| Hele kerk | 2.197 | 83,93% / 91,67% | 83,52% / 91,35% |
| Hoofddak | 549 | 99,09% / 100% | 89,25% / 100% |
| Hoogste deel van de spits | 10 | 100% / 100% | 10% / 50% |

## Printcontrole

| Uitvoer | Losse afmetingen | Steile vlakken bij 45° | V2 | V3 met 5 mm brug |
|---|---:|---:|---:|---:|
| STL 1:1000 | 41,174 × 22,833 × 35,610 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 411,74 × 228,33 × 356,10 mm | 0 | 0 mm³ | 0 mm³ |

Beide schalen bevatten één gesloten volume. De afzonderlijke V2- en V3-simulaties gebruiken de RD-plaatsingsrotatie en een vlakke grondreferentie. De 1:100-STL is vanwege de afmetingen digitaal gecontroleerd.

## Bestanden reproduceren

```powershell
node scripts/generate-sint-lambertuskerk-swolgen.mjs
```

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 178 lagen zonder waarschuwingen. De webshop-preview en 3MF bevatten het volledige kerkmodel in een uitsnede van 100 × 100 mm zonder steun. De vergelijking uit vier richtingen gebruikt de exacte PDOK-reconstructie en schuine bronfoto’s. [Controlekaart](http://127.0.0.1:3000/kaart/rd/205683.23/389456.86/1:380/1x1/0.57)
