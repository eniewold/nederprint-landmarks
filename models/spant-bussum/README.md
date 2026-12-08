# Spant! (Bussum)

## Gebouw en bronnen

Het huidige Spant! aan de Dr. Abraham Kuyperlaan 3 in Bussum werd op 20 september 1980 geopend. H. Westerweel ontwierp het gebouw. Het actieve BAG-pand `0381100000118189` omvat het theater en congrescentrum en heeft een voetafdruk van 3.265,16 m². De verbouwing van Podium één in 2023 betrof het interieur van de grote zaal. Spant ontvangt op deze locatie bezoekers voor theater, congressen en evenementen.

- [Historische Kring Bussum · architect en opening](https://www.historischekringbussum.nl/images/Krant/BK-2025-13.pdf)
- [Spant · adres, bezoek en luchtbeeld van het gebouw](https://www.spant.org/je-bezoek/bezoekersinformatie)
- [Spant Congrescentrum · huidig gebruik](https://www.spantcongrescentrum.nl/)
- [HSB · renovatie van de grote zaal](https://www.hsb-volendam.nl/wp-content/uploads/2024/07/Jaarverslag-2023.pdf#page=10)
- [L-Acoustics · foto van de zaal- en congresvleugel](https://www.l-acoustics.com/press-releases/theatre-spant-leaps-into-the-future-with-l-acoustics-kara-ii-professional-sound-system/)
- [3DBAG · pandobject met gemeten dakvlakken](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0381100000118189)
- [AHN Dataroom · hoogtemodellen](https://www.ahn.nl/dataroom)

## Model

Het landmerk verenigt het hoge rechthoekige toneelhuis, de grote zaal met plat dak en drie schuine lichtmonitoren, de glazen foyer, de lage congresvleugel met groendak en de laadruimte. De vorm van de zaal en het toneelhuis volgt de gemeten buitenvlakken. De markante entreeluifel steekt buiten de BAG-gevel uit en heeft een oplopende onderzijde voor steunvrij printen.

BAG bepaalt de footprint. De hoogte volgt gemeten dakvlakken in 3DBAG en AHN5, naast orthofotografie en het luchtbeeld van Spant. Het representatieve maaiveld is +10,49 m NAP. Het dak van de toneeltoren ligt op circa +30,8 m NAP. De twee op de luchtfoto zichtbare antennemasten bereiken in AHN5 circa +35,7 en +36,4 m NAP. Hun aantallen en hoogtes zijn overgenomen. De slanke steunen zijn samengevoegd tot printbare volumes. De hoogste gemodelleerde antenne bereikt +36,32 m NAP.

Het glasreliëf, het profiel van de lichtmonitoren, de dakinstallaties en de gegroepeerde zonnepanelen zijn vereenvoudigd of geschat. De voet volgt de BAG-contour met een dekking van 100,0% op één decimaal. Van 12.544 getoetste AHN5-cellen ligt 89,6% binnen 1 m van het modeldak, met gemiddeld 0,51 m absolute afwijking. De aanzichten zijn uit het noordoosten, zuidoosten, zuidwesten en noordwesten naast de echte PDOK-appmesh en foto's gecontroleerd.

## Print en plaatsing

De binaire STL op 1:1000 meet 47,36 × 88,00 × 26,96 mm en bevat 2.014 driehoeken in één gesloten volume. Na opslag in float32 heeft elke rand twee aangrenzende driehoeken en geen enkele driehoek is exact collineair. Boven het printbed zijn er geen neerwaartse vlakken die vlakker zijn dan 45°.

[Open de lokale controlekaart met het hele complex in beeld](http://localhost:3000/kaart/52.270207/5.175345/200/1x1/0). Bekijk vanaf het voorplein de luifel en de lage congresvleugel met groendak, en controleer hun verhouding tot de zaal en het hoge toneelhuis.

Genereer de JSON, GLB en STL met `node scripts/generate-spant-bussum.mjs` vanuit deze repository.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 140 × 140 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
