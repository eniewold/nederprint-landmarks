# Klooster Heilige Profeet Elias · Sint Hubert

Het orthodoxe klooster aan Nimrod 15 is gevestigd in een voormalige langgevelboerderij. Vader Pachom stichtte er in 1972 het klooster. De kapel dient ook als parochiekerk. Het klooster vierde hier in juli 2026 zijn patroonsfeest. De BAG vermeldt bouwjaar 1910 en registreert zowel een bijeenkomstfunctie als een woonfunctie voor pand `0815100000001130`. De kapel ligt onder dezelfde kap als het voormalige woongedeelte. [Klooster Heilige Profeet Elias](https://www.eliasklooster.nl/home/over-ons/), [Patroonsfeest 2026](https://www.eliasklooster.nl/home/kloosterfeest-2026/), [Brabants Historisch Informatie Centrum](https://www.bhic.nl/ontdekken/verhalen/klooster-van-de-h-profeet-elias-in-sint-hubert)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 183838 / 409913 |
| Oriëntatie | Lokale +X loopt langs de nok naar het noordoosten, 51,94° tegen de klok in vanaf RD-oost |
| Buitenwerks | 26,46 × 10,06 × 7,90 m |
| Geldige AHN-terreinmonsters | 11,848–11,997 m NAP, mediaan 11,971 m NAP |
| Referentievlak en terrein-offset | 11,81 m NAP en −0,16 m terrein-offset |
| Nok zadeldak | Circa 18,74 m NAP |
| Dakkapel straatzijde | Breedte circa 5,1 m, AHN-cellen circa 17,4 m NAP aan het front |
| Schoorsteen | Hoogste betrouwbare AHN-cel 19,68 m NAP, modeltop 19,71 m NAP |

De boerderij heeft een doorlopend lang zadeldak en een verspringende tuinzijde. De brede dakkapel boven het woongedeelte heeft vijf vakken, met het icoon in het middelste vak. Het reliëf in de straatgevel omvat de woonvensters, ingang, kleinere kapelvensters en deuren van het voormalige schuurgedeelte. Het jubileumalbum van 2022 toont de deur in de insprong aan de tuinzijde en de lage tuinramen. De dakkapel aan de tuinzijde volgt de luchtfoto en het AHN-profiel.

De plaatsing en maten van ramen en deuren, het reliëf van de dakkapelvakken, twee kleine dakramen en de schoorsteendikte zijn geschat. Het icoon blijft herkenbaar als middelste vak. Schilderdetails, fijne glasroeden en deurornamenten zijn op deze schaal weggelaten. De losstaande bijgebouwen vallen buiten de BAG-contour van het kloostergebouw.

## Genereren en controleren

```sh
node scripts/generate-klooster-heilige-profeet-elias-sint-hubert.mjs
```

Vier aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 596 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Een rastercontrole op 0,10 m laat zien dat de modelvoet ongeveer 99,6% van de BAG-contour dekt. Controleer op de kaart de brede dakkapel met vijf vakken boven de straatgevel en de doorlopende kap over woondeel en kapel. [Controlekaart](http://localhost:3000/kaart/51.67727/5.80415/200/1x1/0)

## Bronnen

- BAG-contour en vlakmaten. [3DBAG 0815100000001130](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0815100000001130)
- Terrein, dak- en schoorsteenpeilen en dakvormen op luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Straatgevel, kapelingang en dakkapel. [Klooster Heilige Profeet Elias](https://www.eliasklooster.nl/), [Jan Nabuurs via BHIC](https://www.bhic.nl/media/klooster_st-hubert_elias_nabuurs.jpg), [Jubileumalbum 2022](https://www.eliasklooster.nl/home/50-jaar-klooster-heilige-profeet-elias/)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.67727/5.80415/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 596 driehoeken zonder steungroepen.
