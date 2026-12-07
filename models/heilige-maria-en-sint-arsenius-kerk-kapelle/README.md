# Heilige Maria en Sint Arsenius Kerk (Kapelle)

Het bakstenen kerkgebouw aan Biezelingsestraat 67 werd in 1917 gebouwd voor de Gereformeerde Kerk en later gebruikt als Ontmoetingskerk. De BAG vermeldt bouwjaar 1925. Na de sluiting als gereformeerde kerk in 2013 werd het pand in 2014 in gebruik genomen als Koptisch-orthodoxe kerk van de Heilige Maria en Sint Arsenius. Het model toont de kruiskap, de excentrische vierkante toren, het uitlopende schilddak aan de achterzijde en de lage aangebouwde zalen.

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 55.896, 389.005 |
| Lokale x-as | 7,85° tegen de klok in vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0678100000003922` |
| Maaiveldreferentie | +0,67 m NAP, mediaan rond het gebouw uit AHN5 DTM |
| Hoofdnok | circa +10,73 m NAP |
| Torenspits | +21,62 m NAP, naast AHN5-piek van +22,06 m |
| Begrenzing lokaal | x −18,01 tot +19,01 m, y −9,55 tot +7,86 m, z −0,72 tot +20,95 m |
| Print op 1:1000 | 37,02 × 17,41 × 21,67 mm |

## Bronnen en aannames

- Het kerkenpaspoort en de historische foto's documenteren de rationalistische vormgeving, de kruiskap, de verschoven toren en de voormalige Ontmoetingskerk. ReliWiki dateert de Koptisch-orthodoxe ingebruikname in 2014. [Kerkenvisie Kapelle, p. 51](https://www.kapelle.nl/sites/kapelle/files/2023-12/def.kerkenvisiekapelle.klein_.pdf#page=51), [ReliWiki](https://reliwiki.nl/index.php/Kapelle,_Biezelingsestraat_67_-_Gereformeerde_Kerk), [Koptisch-orthodox bisdom](https://www.koptischekerk.nl/kerk/koptisch-orthodoxe-kerk-van-de-heilige-maria-en-st-arsenius-kerk/)
- BAG, 3DBAG en AHN5 geven de hoofdas, de hellingen en dakvormen van de kerk en de aangebouwde zalen. De hogere returns in de boomkruinen aan de zuidkant zijn buiten de modellering gehouden. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0678100000003922), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De foto’s geven de vorm van de kroonlijst, de vierkante spits, de dubbele entree en de smalle vensterreeksen. De precieze overgang naar de spits, het hoogste punt tussen AHN5-cellen, de afmetingen van de ondiepe nissen en de kleine details aan de lage achterbouw zijn geschat. De fijne windwijzer is weggelaten. [Schuin straatbeeld op Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Koptische_kerk_Kapelle.jpg), [Dronebeeld van het bisdom](https://www.koptischekerk.nl/kerk/koptisch-orthodoxe-kerk-van-de-heilige-maria-en-st-arsenius-kerk/)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie beoordeeld. De voor- en zijgevels en de hoofdvorm van de kap zijn vergeleken met recente straat- en dronefoto's. Voor de achterzijde zijn een oudere schuine opname en de actuele orthofoto gebruikt. Het model dekt 99,7% van de BAG-contour met een overlapscore (IoU) van 98,7%. De gemiddelde absolute hoogteafwijking is 0,36 m over 1.714 AHN5-dakcellen met modeldekking. Daarvan ligt 95,1% binnen 1 m.

De geëxporteerde binaire STL vormt één gesloten printdeel met 2.502 driehoeken zonder open of meervoudig gedeelde randen, ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 3,428 cm³. [Controlekaart](http://localhost:3000/kaart/51.48136/3.96048/200/1x1/0)

Opnieuw genereren met `node scripts/generate-heilige-maria-en-sint-arsenius-kerk-kapelle.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
