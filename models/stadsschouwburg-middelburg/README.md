# Stadsschouwburg Middelburg

## Gebouw en bronnen

De Stadsschouwburg staat aan Molenwater 99 tegenover het Molenwaterpark. Het actieve BAG-pand `0687100000030724` (bouwjaar 1964) omvat het theater van 1.894,95 m² op maaiveld. Het theater van architect Piet Götzen werd in januari 1965 geopend. De gemodelleerde vorm is de renovatie van TenBrasWestinga en Fierloos Architecten, heropend in oktober 2018.

- [TenBrasWestinga · renovatie en gevelbeelden](https://tenbraswestinga.nl/project/stadsschouwburg-middelburg/)
- [Fierloos Architecten · renovatie en herinrichting](https://www.fierloos.nl/stadsschouwburg-middelburg)
- [Zeelandtheaters · heropening en technische gegevens](https://www.zeelandtheaters.nl/informatie/theaters/schouwburg-middelburg/techniek)
- [Middelburg Dronk · openbare historische foto’s](https://middelburgdronk.nl/wiki/De_Schouwburg/fotos)
- [BIPV Nederland · gevelmaterialen en foto’s van de entree](https://bipvnederland.nl/projecten/solarix-stadschouwburg-middelburg/)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000030724)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt het zaalblok, de hogere toneeltoren, de lage toneeluitbouw, de glazen foyer en de entree met luifel. De luifel en het verhoogde bordes zijn op de orthofoto, in AHN5 en op gevelbeelden herkenbaar buiten de BAG-contour. De luifel heeft een oplopende onderzijde voor steunvrij printen. De staal- en glasdetails van de entree, het raamreliëf aan de zijden, de banden van de toneeltoren en de groepen zonnepanelen en dakinstallaties zijn vereenvoudigd of geschat.

BAG bepaalt de footprint. De dakvorm volgt gemeten dakvlakken in 3DBAG en hoogtewaarden uit AHN5. Het representatieve maaiveld is +2,64 m NAP. De hoogste AHN5-cel op de toneeltoreninstallatie meet +23,46 m NAP. De hoogste gemodelleerde dakinstallatie komt op +23,43 m NAP. Van 7.204 getoetste AHN5-cellen ligt 94,2% binnen 1 m van het modeldak, met gemiddeld 0,37 m absolute afwijking.

De modelbeelden zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's van de renovatie bekeken. De modelvoet dekt de BAG-contour voor 100,0% op één decimaal. De extra voetafdruk is het bordes aan de pleinzijde.

## Print en plaatsing

De binaire STL op 1:1000 meet 56,74 × 42,42 × 21,51 mm en bevat 1.478 driehoeken in één gesloten volume. Na opslag in float32 heeft elke rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Boven het printbed zijn er geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart](http://localhost:3000/kaart/51.50466/3.61647/200/1x1/0). Bekijk vanaf het Molenwaterpark de glazen foyer met luifel en bordes, en controleer de verhouding tussen het lagere zaalblok en de hoge toneeltoren.

Genereer de JSON, GLB en STL met `node scripts/generate-stadsschouwburg-middelburg.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
