# Oostkerk (Middelburg)

De achtkante Oostkerk aan Oostkerkplein 1 is in 1647–1667 gebouwd als protestantse kerk. Tegenwoordig functioneert de kerk als cultuurpodium. De grote koepel met loden ribben en lantaarn, de kleinere koepel op de aangebouwde traptoren en de gebeeldhouwde hoofdentree zijn bepalend voor het model.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 32.351, 391.899 |
| Lokale x-as | 18,85° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0687100000028837` |
| Rijksmonument | 29376 |
| Maaiveldreferentie | +1,77 m NAP, mediaan rond de kerk uit AHN5 DTM |
| Aanzet hoofdkoepel | circa +20,76 m NAP |
| Bovenkant hoofdkoepel | circa +33,55 m NAP |
| Bovenkant lantaarnkoepel | circa +47,47 m NAP |
| Top van de vereenvoudigde bekroning | +53,72 m NAP. Hoogste AHN5-celwaarde +55,37 m |
| Begrenzing lokaal | x −15,18 tot +17,48 m, y −17,62 tot +15,04 m, z −0,72 tot +51,95 m |
| Print op 1:1000 | 32,66 × 32,66 × 52,67 mm |

## Bronnen en aannames

- Het Rijksmonumentenregister beschrijft de hoofd- en traptoren als achtkante volumes, de ionische hoekpilasters, de attiek, guirlandes, hoekvazen en het portaal. De bouwperiode in het register is 1647–1667 en de BAG vermeldt bouwjaar 1656. [Rijksmonumentenregister](https://monumentenregister.cultureelerfgoed.nl/monumenten/29376), [De Oostkerk](https://deoostkerk.nl/)
- De BAG bepaalt de oriëntatie en gevelcontour. AHN5 DSM, 3DBAG en de historische doorsnede geven de vorm van de koepels en de positie van de lantaarns. De ribben zijn uit dezelfde doorlopende krommen opgebouwd als de koepeldaken. De kleine aperturen van de traptoren en de precieze overgang naar de koepel zijn plaatselijk geschat. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028837), [AHN Viewer](https://www.ahn.nl/ahn-viewer), [Historische doorsnede bij Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Plan_naar_tekening_in_het_Zeeuws_Genootschap_van_Wetenschap_-_Middelburg_-_20154615_-_RCE.jpg)
- Uit foto’s zijn de afmetingen van de boognissen, pilasters, gevelguirlandes, hoekvazen en trap met obelisken benaderd. De ranke balusters en galmopeningen zijn vereenvoudigd tot volle vormen met reliëf. De Middelburgse burcht op de lantaarnkoepel is vereenvoudigd, met weglating van de dunne windwijzer. [Monumentenbezit](https://monumentenbezit.nl/monumenten/oostkerk/), [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Oostkerk_(Middelburg))

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De vorm van de koepels, het portaal en de traptoren is ook vergeleken met actuele en historische schuine foto's. Het model dekt 97,9% van de BAG-contour met een overlapscore (IoU) van 90,2%, inclusief de monumentale trap buiten de BAG-contour. De gemiddelde absolute hoogteafwijking is 0,45 m over 2.409 AHN5-dakcellen met modeldekking, waarvan 91,5% binnen 1 m ligt.

De geëxporteerde binaire STL vormt één aaneengesloten printdeel met 11.442 driehoeken zonder open of meervoudig gedeelde randen, ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 18,516 cm³. [Controlekaart](http://localhost:3000/kaart/51.50273/3.62062/200/1x1/0)

Opnieuw genereren met `node scripts/generate-oostkerk-middelburg.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
