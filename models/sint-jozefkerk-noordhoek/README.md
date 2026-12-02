# Sint-Jozefkerk · Noordhoek

De voormalige Sint-Jozefkerk aan Bisschop Hopmansstraat 3 is rijksmonument 521700. Dom Paul Bellot ontwierp de expressionistische pseudobasiliek samen met H.C. van de Leur. De bouw dateert van 1921 en de kerk werd in 1922 ingewijd. Sinds 2013 is het gebouw aan de eredienst onttrokken. Het model omvat BAG-pand `1709100000013591`, inclusief de zuidwestelijke verbindingsbouw en de nevenruimten rond het koor. De pastorie achter de verbindingsbouw vormt het afzonderlijke BAG-pand `1709100000013590`. [Rijksmonument 521700](https://www.monumenten.nl/monument/521700), [Dorpshuis Noordhoek](https://dorpshuisnoordhoek.nl/geschiedenis/), [Voormalige H. Josephkerk](https://www.visitmoerdijk.nl/nl/locaties/3169671233/h-joseph-kerk)

## Metingen en vorm

| Gegeven | Waarde |
| --- | --- |
| RD-oorsprong | 95850 / 406248 |
| Oriëntatie | Lokale +X wijst van de westgevel naar het koor, 14,56° met de klok mee vanaf RD-oost |
| Buitenwerks | 41,63 × 30,39 × 21,30 m |
| Geldige AHN-terreinmonsters | 0,831–1,183 m NAP, mediaan 0,971 m |
| Referentievlak en terrein-offset | 0,88 m NAP en −0,10 m terrein-offset |
| Zaalnok | Rond 18,58 m NAP |
| Zes dakkapellen | Nok ongeveer 15,4 m NAP |
| Koor en sacristie | Nok ongeveer 15,6 en 8,4 m NAP |
| Zadeldak geveltoren | 3DBAG-nok 22,13 m NAP, AHN-piek 22,81 m NAP, modelnok 22,18 m NAP zonder windvaan |

BAG bepaalt de omtrek en de grenzen bij de pastorie. De vlakvergelijkingen van 3DBAG LoD2.2 en het AHN-DSM op 0,5 m bepalen het lange pannendak, de zadeldaken van de zes dakkapellen, de koorkap en de lagere aansluitingen. De westgevel krijgt een blinde paraboolboog met vijf keperramen, een rondboogportiek, een wijzerplaatnis en drie galmgaten per zijde van de geveltoren.

Het gevelreliëf, de posities en afmetingen van de ramen en galmgaten en de kleine bekroning bij de koornok zijn uit foto's en beschikbare hoogtecellen geschat. De galmgaten zijn als blinde nissen uitgevoerd. Fijn metselwerk, het pannendessin, uurwijzers en de windvaan zijn op deze schaal weggelaten.

## Genereren en controleren

```sh
node scripts/generate-sint-jozefkerk-noordhoek.mjs
```

Vier schuine aanzichten van de definitieve geometrie zijn vergeleken met apptegels van de PDOK 3D Basisvoorziening, schuine foto's en de luchtfoto. De GLB gebruikt meters en de STL is op 1:1000 direct in millimeters bruikbaar. De generator bevestigt één gesloten volume met genus nul, 1808 driehoeken en geen neerwaartse vlakken die steun nodig hebben. Controleer op de kaart de paraboolboog onder de geveltoren, de drie dakkapellen aan elke dakzijde en de grens tussen de verbindingsbouw en de pastorie. [Controlekaart](http://localhost:3000/kaart/51.64195/4.53266/200/1x1/0)

## Bronnen

- BAG-contour en dakvlakken. [3DBAG 1709100000013591](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1709100000013591)
- Hoogtes van terrein, kappen en toren, plus de luchtfoto. [PDOK AHN WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0), [PDOK luchtfoto WMS](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0)
- Bouwhistorie en beschrijving van hoofdgevel, zijbeuken en koor. [Rijksmonumentenregister](https://www.monumenten.nl/monument/521700), [Cultuurhistoriekaart Moerdijk, p. 71](https://www.moerdijk.nl/app/uploads/2025/01/Toelichting_Cultuurhistoriekaart.pdf#page=71)
- Gevelbeelden en architectuurdetails. [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Sint_Josefkerk,_Noordhoek_(Moerdijk)), [Visit Moerdijk](https://www.visitmoerdijk.nl/nl/locaties/3169671233/h-joseph-kerk)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/51.64195/4.53266/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm bevat de hele kerk. De 3MF-export bevat één kerkvolume van 1808 driehoeken zonder steungroepen. Op de kaart blijft de aangrenzende pastorie zichtbaar als afzonderlijk pand.
