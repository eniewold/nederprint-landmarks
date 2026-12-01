# Bokkenrijderskapel in Urmond

De Mariakapel bij Molenweg Zuid en de Graetheidelaan is gebouwd tussen 1751 en 1755. Ze is gewijd aan Onze-Lieve-Vrouw van Zeven Smarten. De Urmondse Monumentenstichting kreeg de kapel in 1977 in beheer en liet haar in 1982 restaureren. De zeven reliëfs van K. Verhoeve dateren uit 1992. [Rijksmonument 34854](https://monumentenregister.cultureelerfgoed.nl/monumenten/34854) · [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/urmond/mariakapel-bokkenrijderskapel) · [Erfgoed Stein](https://kleinemonumentenstein.nl/monumenten/kapellen/maria-of-bokkenrijderskapel)

## Maatcontrole

- Oorsprong RD `[182039.945, 333632.430]`. De lokale +X-as wijst onder −115,1735° vanaf RD-oost naar het voorportaal. Het minimum van de acht terreinankers is +45,9907 m NAP respectievelijk +91,3136 m ellipsoïdaal. De fundering loopt 0,50 m onder het maaiveld.
- Alleen `NL.IMBAG.Pand.0971100000037897` wordt vervangen. De projectie dekt 99,9998% van 12,201 m² BAG en overlapt geen ander actief pand. De extra 0,943 m² komt van het dakoverstek, de lisenen en de portaalafdekkers. De dichtstbijzijnde BAG-buur ligt op 16,20 m. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items)
- De gemodelleerde dakvoet ligt op +49,468 m NAP, de overgang naar de steile leiennaald op circa +50,5 m en de leientop op +52,915 m. Het hoogste AHN-punt ligt op +52,859 m. De webshoptegel heeft een lage, flauw hellende kap die na plaatsing op het gemeten peil tot +50,781 m NAP reikt. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000037897)

| AHN-regio | Gemeenschappelijke meetcellen | Model binnen 1 m / 2 m | Webshoptegel binnen 1 m / 2 m |
|---|---:|---:|---:|
| Hele kapel | 45 | 44 / 45 | 41 / 43 |
| Spits boven +51 m NAP | 2 | 2 / 2 | 0 / 1 |

Het model geeft het achthoekige metselwerk, de lisenen en plint, de ingesnoerde achtzijdige leiennaald en het rondboogportaal met zijn eigen kapje en twee bekroningen weer. De zijopeningen van het portaal zijn als terugliggende gevelvormen uitgevoerd om de kap op beide schalen steunvrij te houden. De ronde vensters en de zeven spitsboognissen zijn blinde uitsparingen. Het metaal van de spitsbekroning en de kleine figuren in de nissen zijn schaalmatig vereenvoudigd of weggelaten. [Schuine foto's](https://commons.wikimedia.org/wiki/Category:Kapel_van_Onze_Lieve_Vrouw,_Urmond) · [Fotoreeks Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/urmond/mariakapel-bokkenrijderskapel)

## Printcontrole

| Uitvoer | Losse afmetingen | Steile ondervlakken bij 45° | V2 | V3 met bruglimiet 5 mm |
|---|---:|---:|---:|---:|
| STL 1:1000 | 3,884 × 3,845 × 7,424 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 38,836 × 38,450 × 74,243 mm | 0 | 0 mm³ | 0 mm³ |

V2 en V3 zijn per schaal uitgevoerd na de RD-plaatsingsrotatie. De GLB en beide STL's bevatten één gesloten volume van 1.118 driehoeken.

## Reproductie

```powershell
node scripts/generate-bokkenrijderskapel-urmond.mjs
```

De Bambu P1S-slicer verwerkt het 1:1000-model met een 0,4mm-nozzle, 0,20mm-laaghoogte en steun uit in 37 lagen zonder waarschuwingen. De webshop-preview en 3MF bevatten het volledige kapelmodel in een uitsnede van 100 × 100 mm zonder steun. [Controlekaart](http://127.0.0.1:3000/kaart/rd/182039.68/333632.46/1:380/1x1/0.3)
