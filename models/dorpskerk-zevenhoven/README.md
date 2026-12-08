# Dorpskerk (Zevenhoven)

Landmarkmodel voor Kanzo-taak `nederprint-landmarks#3528`. De Dorpskerk aan Dorpsstraat 12 is in gebruik bij de Protestantse Gemeente Zevenhoven. De kerk uit 1837 en de westtoren uit 1937 vormen samen gemeentelijk monument 2002.023. De toren is in 2024–2025 gerestaureerd.

## Ligging en vorm

- RD-anker `[113697, 466036]` in EPSG:28992. De lokale x-as draait 6,79° tegen de klok in vanaf RD-oost en loopt van de westtoren naar de oostelijke uitbouw.
- Het model vervangt BAG-pand `NL.IMBAG.Pand.0569100000012481` met een omtrek van circa 403,0 m². De westtoren ligt binnen dat pand. De kaart gebruikt een grondoffset van 0 m en grondmonsterpunten aan de straat- en begraafplaatszijde. Het modelpeil komt overeen met circa −0,43 m NAP en de modelbodem ligt daar 0,72 m onder.
- De hoofdvorm volgt de BAG-contour en de dakmetingen uit 3DBAG en AHN5. Het historische schip heeft twee langskappen met een kil en een wolfeind. De hogere platte achterbouw en de lagere noordvleugel hebben elk een eigen bouwvolume. De westtoren bestaat uit de hoofdschacht, de omlijsting, de lantaarn en de slanke spits. De spits reikt tot +28,148 m NAP volgens AHN5 en +28,141 m NAP volgens AHN4.
- De noordvleugel is met de gerealiseerde L-vorm opgenomen. PDOK-orthofoto’s tonen in 2021–2023 een rechte daklijn en in 2024–2026 de uitbouw. De uitbreiding is zichtbaar als voortzetting van het lagere platte dak. De gemeente heeft begin 2024 de vergunning gepubliceerd.

## Schattingen

De hoogte van het nieuwste deel van de noordvleugel is geschat op dezelfde hoogte als het aangrenzende vlak, circa +3,85 m NAP, omdat AHN5 daar nog de voormalige situatie meet. Het profiel van de lantaarn en spits, de portalen, de wijzerplaten, de vensterbogen en de profilering van lisenen zijn uit grondfoto’s en hoogtegegevens afgeleid. Haan, kruis, dakinstallaties en fijne glasverdeling zijn voor de schaal weggelaten.

## Controle

[Controlekaart op de lokale webshop](http://localhost:3000/kaart/52.18090/4.78330/200/1x1/0)

Vier schuine modelaanzichten zijn vergeleken met de PDOK 3D Basisvoorziening, schuine foto’s uit Wikimedia Commons en de beeldbank van de RCE en de recente PDOK-luchtfoto. De PDOK-reconstructie bevat de historische hoofdmassa en beide bestaande platte volumes. De naaldspits is in PDOK onvolledig en de verlenging van het noordelijke dak is afgeleid uit de recente luchtfoto’s.

De geprojecteerde voet bedekt 99,6% van het BAG-pand bij 99,3% overlap over de gezamenlijke oppervlakte. Voor 1.246 vergelijkbare AHN5-dakcellen is de gemiddelde absolute afwijking 0,22 m. De nieuwe noordelijke verlenging ligt buiten de hoogtevergelijking. De binaire STL op 1:1000 meet circa 25,18 × 23,74 × 29,30 mm en bestaat uit één gesloten volume van 3,63 cm³. Bij 1.656 driehoeken zijn geen randen met afwijkend aantal aanliggende driehoeken, geen exact collineaire driehoeken en geen vlakken met een steunbehoevende overhang aangetroffen.

## Bronnen

- [Kerkenvisie van de gemeente Nieuwkoop](https://nieuwkoop.bestuurlijkeinformatie.nl/Document/View/0f48475f-c063-468b-a599-3a4e2b93014e#page=34)
- [Gemeentelijke erfgoedlijst](https://www.nieuwkoop.nl/_flysystem/media/nota-erfgoed.pdf#page=43)
- [Protestantse Gemeente Zevenhoven](https://pgzevenhoven.nl/)
- [Vergunning kerkuitbreiding](https://cuatro.sim-cdn.nl/nieuwkoop/uploads/nieuwkoop_nieuws_15_januari_2024_def.pdf?cb=6FxULQTG#page=11)
- [Restauratie van de toren](https://www.burgy.nl/nieuws/restauratie-toren-dorpskerk-zevenhoven)
- [Ontwerp en fasering van de aanbouw](https://enjoybuilding.com/portfolio_page/kerk-zevenhoven/)
- [Schuine bronfoto’s](https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Zevenhoven))
- [PDOK-luchtfoto’s](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities)
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000012481)
- [Actueel Hoogtebestand Nederland](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
