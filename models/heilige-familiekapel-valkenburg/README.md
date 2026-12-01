# Heilige-Familiekapel in Valkenburg

Bernardus Philippi bouwde de kapel aan Strabeek in 1894. De sluitsteen draagt zijn initialen en het jaartal. Het BAG registreert 1895. De fundering is in 2019 gestabiliseerd. Vrijwilligers werkten in 2020 het interieur en exterieur af. [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/strabeek/h-familiekapel-strabeek) · [Verslag van de restauratie](https://veldkruus.nl/kruisVdMnd.php?dtm=2020-10-01) · [Stichting Kruisen en Kapellen Limburg](https://www.kruisenenkapellenlimburg.nl/files/3861/k%26k-nummer%2B88%2B-%2Bklein.pdf#page=12)

## Maatcontrole

- Oorsprong RD `[184868, 320294.15]`. De lokale +X-as wijst onder 74,6424° vanaf RD-oost naar de voorgevel. Drie gebruikte terreinankers zijn getoetst aan AHN-DTM en het webshopterrein. Hun minimum is +70,1586 m NAP respectievelijk +115,8604 m ellipsoïdaal. De fundering loopt 0,50 m onder het ankerpeil door. Het portaal sluit aan op het hogere straatpeil van circa +70,40 m NAP.
- Het model vervangt uitsluitend `NL.IMBAG.Pand.0994100002020384`. De projectie dekt 100,00% van 10,898 m² BAG en overlapt geen ander actief gebouw. De gootlijsten en de verhoogde voorgevel voegen 0,519 m² toe aan de projectie. De afstand tot het dichtstbijzijnde BAG-pand is 7,12 m. [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items)
- De gemodelleerde kap volgt de twee 3D BAG-hellingen rond +74,02 tot +74,22 m NAP aan de nok. Op 41 geldige, gemeenschappelijke AHN-cellen vallen zowel het model als de webshoptegel op 40 binnen 1 m en op alle 41 binnen 2 m. De 22-driehoekige webshoptegel reikt tot +74,254 m NAP na ijking aan het lokale terrein. De verhoogde tuitgevel en kruisvorm zijn uit foto's afgeleid. Het stenen kruis reikt in het model tot +74,755 m NAP. [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0) · [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002020384) · [Detailfoto van het kruis](https://commons.wikimedia.org/wiki/File:Strabeek-Heilige-Familiekapel_(13).jpg)

De verhoogde tuitgevel, stenen kruisvorm, grote spitsboog, afzonderlijke beeldnis met sokkel en de driehoekige sluitsteen onderscheiden de kapel. Het portaal en de beeldnis zijn als uitsparingen uitgevoerd met oplopende onderzijde. Het stenen kruis heeft een iets bredere stam voor de schaalafdruk. Details van het ijzeren hek, het reliëf in de nis, de gevelankers, de dakpannen, letters en de fijne metalen windvaan zijn weggelaten. De gesloten achtergevel en daklijn zijn afgeleid uit de zijfoto's en de luchtfoto. [Fotoreeks van de kapel](https://www.kerkgebouwen-in-limburg.nl/kerken/strabeek/h-familiekapel-strabeek) · [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)

## Printcontrole

| Uitvoer | Losse afmetingen | Steile ondervlakken bij 45° | V2 | V3 met bruglimiet 5 mm |
|---|---:|---:|---:|---:|
| STL 1:1000 | 3,493 × 3,478 × 5,096 mm | 0 | 0 mm³ | 0 mm³ |
| STL 1:100 | 34,931 × 34,780 × 50,964 mm | 0 | 0 mm³ | 0 mm³ |

V2 en V3 zijn per schaal uitgevoerd na de RD-plaatsingsrotatie. De GLB en STL's bevatten één gesloten volume van 322 driehoeken. De 1:1000-STL levert in Bambu Studio met een P1S, een nozzle van 0,4 mm en lagen van 0,2 mm 25 lagen op tot 5,0 mm, zonder waarschuwingen of steundelen.

## Reproductie

```powershell
node scripts/generate-heilige-familiekapel-valkenburg.mjs
```

De volledige kapel met stenen kruis staat in de werkelijke webshop-preview en 3MF op 1:1000 zonder steun. De 3D-kaart is met gedetailleerde landmarks uit en aan gecontroleerd. [Controlekaart](http://127.0.0.1:3000/kaart/rd/184868.00/320294.53/1:380/1x1/0.33)
