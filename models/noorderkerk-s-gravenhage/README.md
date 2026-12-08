# Noorderkerk (’s-Gravenhage)

De Noorderkerk in Duinoord is ontworpen door J.C. Wentink en op 19 december 1906 als Gereformeerde kerk in gebruik genomen. De kerk aan de Schuytstraat heeft een neoromaanse voorgevel met een roosvenster, een wimberg boven het portaal en twee ongelijke torens. Schuytstraat 9 en 11 staan samen op de gemeentelijke monumentenlijst. De woning en de kerk delen ook één BAG-pand. [Monumentenzorg Den Haag](https://www.monumentenzorgdenhaag.nl/monumenten/schuytstraat-9-en-11), [Noorderkerk Den Haag](https://noorderkerkdenhaag.nl/geschiedenis/)

## Ligging en maat

| Gegeven | Waarde |
| --- | --- |
| RD-anker | 79.594, 455.592 |
| Lokale x-as | 52,65° met de klok mee vanaf RD-oost |
| Vervangen BAG-pand | `NL.IMBAG.Pand.0518100000281033` |
| Maaiveldreferentie | +1,76 m NAP, mediaan rond het gebouw uit AHN5 DTM |
| Hoofdnok | circa +20,21 m NAP |
| Torenspits | +31,05 m NAP. Hoogste AHN5-celwaarde +31,40 m |
| Begrenzing lokaal | x −15,47 tot +12,26 m, y −13,04 tot +17,95 m, z −0,72 tot +29,289 m |
| Print op 1:1000 | 27,73 × 30,99 × 30,01 mm |

## Bronnen en aannames

- De BAG, 3DBAG en AHN5 bepalen de plaatsing, de T-vormige kappen, de bakstenen torens, de woning en de lagere aansluitingen. De hoge toren is opgebouwd uit een schacht met vier gemetselde topgevels en ruitvormige dakvlakken. [3DBAG-pand](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000281033), [AHN Viewer](https://www.ahn.nl/ahn-viewer)
- De kaphoogten van beide torens zijn benaderd aan de hand van de AHN-cellen en schuine foto’s. De vensters, de ronde nissen, het portaal, de kroonlijsten en de dakkapellen van de woning zijn vereenvoudigd naar de straatfoto’s. De boogvensters aan de achterzijde volgen het gemeentelijke fotoarchief. De fijne raamroeden, galmlamellen, belettering, het topornament en het maaswerk blijven op printschaal achterwege. [Foto’s Monumentenzorg Den Haag](https://www.monumentenzorgdenhaag.nl/monumenten/schuytstraat-9-en-11), [Het Haags Orgel Kontakt](https://haagsorgelkontakt.nl/kerk/noorderkerk/), [Gereformeerde Kerken in Nederland](https://gereformeerdekerken.info/2026/10/16/120-jaar-noorderkerk-in-den-haag/)

## Controle

Vier renders vanuit noordoost, zuidoost, zuidwest en noordwest zijn naast de echte PDOK-reconstructie en schuine bronfoto’s beoordeeld. De dakvormen van de hoofdkerk, torens en woning komen overeen met de reconstructie. De voorgevel en de rondboogvensters volgen de foto’s. Het model dekt 99,7% van de BAG-contour met een overlapscore (IoU) van 99,2%. De gemiddelde absolute hoogteafwijking is 0,77 m over 2.641 AHN5-dakcellen met modeldekking. Van de 2.646 onderzochte cellen ligt 91,0% binnen 1 m. Grotere verschillen liggen vooral bij de begroeiing en langs smalle aansluitingen aan de achterkant.

De geëxporteerde binaire STL vormt één aangesloten printdeel van 3.474 driehoeken met gesloten randen. Er zijn geen ontaarde driehoeken of vlakken die volgens de 45°-controle steun vereisen. Het volume op 1:1000 is 10,011 cm³. [Controlekaart](http://localhost:3000/kaart/52.08346/4.28708/200/1x1/0)

Opnieuw genereren met `node scripts/generate-noorderkerk-s-gravenhage.mjs` vanuit `nederprint-landmarks`.

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
