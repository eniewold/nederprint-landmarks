# Theater De Spiegel (Zwolle)

## Gebouw en bronnen

Theater De Spiegel is in 2006 geopend op het Zwolse Noordereiland. Greiner Van Goor Huijten Architecten ontwierp het theater. Het model omvat het actieve BAG-pand `0193100000044011` voor Spinhuisplein 14 en 14A (theater en restaurant, 2.938,57 m²). De naastgelegen Spinhuisbebouwing valt buiten dit pand. De renovatie die in 2025 is beschreven betrof het interieur.

- [Greiner Van Goor Huijten · gevelbeelden, plattegrond en doorsneden](https://www.ggharchitecten.nl/portfolio/theater-de-spiegel-zwolle/)
- [Architectenweb · project en bouwgeschiedenis](https://architectenweb.nl/projecten/project.aspx?id=6197)
- [Theaterkrant · interview met architect Martien van Goor](https://www.theaterkrant.nl/tm-artikel/grote-puzzel-interview-martien-goor/)
- [PI Online · interieurvernieuwing](https://www.pi-online.nl/de-spiegel-straalt-als-nooit-tevoren/)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000044011)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)
- [Wikimedia Commons · theater vanaf de stadsgracht](https://commons.wikimedia.org/wiki/File:Zwolle_Odeon_De_Spiegel.JPG)

## Model

Het landmerk verenigt de rechthoekige gemetselde toneeltoren, de zaal met afgeronde zinken kap, de omliggende glazen foyer en de lage plint van het restaurant. De BAG-contour en de dakvlakken uit 3DBAG en PDOK bepalen de plaatsing. AHN4 geeft een maaiveld rond +2,79 m NAP bij de toegangen en een hoogste dakcel van +31,82 m NAP. De AHN5- en AHN6-rasterexports leverden op deze locatie geen bruikbare hoogtes. De gemodelleerde kap van de zaal ligt op +28,95 m NAP. De hoogste gemodelleerde dakdetails op de toneeltoren bereiken +31,80 m NAP.

De kromming van de zinken schouder, de diepte en groepering van het raamreliëf, de dakrand, kleine dienstdaken en zonnepanelenvelden zijn vereenvoudigd of geschat aan de hand van foto's, doorsneden, orthofoto en hoogtebeelden. De glasvlakken zijn als ondiep reliëf uitgevoerd. Aan de waterzijde vormt de onderzijde één vlak met de rest van de afdruk. Foto's en de echte PDOK-appmesh zijn naast het model gecontroleerd uit het noordoosten, zuidoosten, zuidwesten en noordwesten. In het model is 99,9% van de BAG-contour bedekt. Van de 11.254 AHN4-cellen binnen de contour ligt 92,2% binnen 1 m van het modeldak, met gemiddeld 0,57 m absolute afwijking.

## Print en plaatsing

De binaire STL op 1:1000 meet 75,57 × 46,98 × 29,73 mm. Alle 1.170 driehoeken horen bij één gesloten volume. Na opslag in float32 heeft elke rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Er zijn boven het bed geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart](http://localhost:3000/kaart/52.51583/6.09750/200/1x1/0). Bekijk de afgeronde zaalkap en de hogere blokvormige toneeltoren vanaf de gracht en controleer de aansluiting van de lagere glazen foyer op het Spinhuisplein.

Genereer de JSON, GLB en STL met `node scripts/generate-de-spiegel-zwolle.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 150 × 150 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
