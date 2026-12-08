# Hervormde Kerk (Wateringen)

Landmarkmodel voor Kanzo-taak `nederprint-landmarks#3524`. De kerk staat aan Plein 9 en wordt gebruikt door de Hervormde Gemeente Wateringen. Het model omvat de gehele kerk met de westtoren, doopkapel en consistorie binnen BAG-pand `NL.IMBAG.Pand.1783100000000148`. Kerk en toren hebben ieder een monumentnummer.

## Ligging en vorm

- RD-anker `[78639, 449006]` in EPSG:28992. De lokale x-as draait 9,06° van RD-oost naar noord en loopt van de toren richting de driezijdige oostgevel.
- Het model gebruikt +0,78 m NAP als referentie voor het maaiveld op het plein. De plaatsing gebruikt grondpunten rondom het pand en een grondoffset van 0 m. De bodem ligt 0,72 m onder het lokale maaiveld.
- BAG en luchtfoto bepalen omtrek en oriëntatie. AHN5 levert de meeste dakprofielen, met AHN4 als tweede meting. In AHN5 ligt de hoogste cel op +41,778 m NAP, tegenover +39,847 m NAP in AHN4. De omloop ligt op circa +22,02 m NAP. De nok van het schip komt rond +17,5 m NAP uit.
- Het driebeukige schip, de westelijke aanbouwen, de doopkapel en de consistorie zijn uit wand- en dakvlakken opgebouwd. De gemetselde terrastoren, omloop en achtzijdige spits zijn afzonderlijk gevormd en versmolten tot één geheel. De vensters en galmgaten zijn als ondiep reliëf opgenomen.

## Schattingen

De vorm van de spits is geïnterpoleerd uit de AHN-punten en schuine foto’s. Dat geldt ook voor de precieze overgang bij de voet van de spits, de vensterprofielen, delen van de westelijke kappen, de kleinere aanbouwdaken en het reliëf van de lijsten en steunberen. Het hekwerk op de omloop, de windvaan en venstertraceringen zijn weggelaten op printschaal.

## Controle

[Controlekaart op de lokale webshop](http://localhost:3000/kaart/52.02414/4.27462/200/1x1/0)

Vier schuine aanzichten van het model zijn vergeleken met de PDOK 3D Basisvoorziening en schuine foto’s uit Wikimedia Commons en de beeldbank van de RCE. De PDOK-reconstructie bevat de torenromp en de hoofddaken. De AHN5-metingen en foto’s leveren het profiel van de spits boven de omloop.

De geprojecteerde modelvoet bedekt 99,2% van het BAG-pand bij 99,1% overlap over de gezamenlijke oppervlakte. Bij 1.975 vergelijkbare dakcellen binnen de omtrek is de gemiddelde absolute afwijking ten opzichte van AHN5 0,44 m. De binaire STL op 1:1000 meet circa 29,98 × 23,67 × 41,72 mm. De STL heeft één gesloten volume van 6,51 cm³, 1.658 driehoeken, geen randen met afwijkend aantal aanliggende driehoeken, geen collineaire driehoeken na export en geen overhangen die volgens de 45°-controle steun vereisen.

## Bronnen

- [Rijksmonumentenregister, kerk 38410](https://monumentenregister.cultureelerfgoed.nl/monumenten/38410)
- [Rijksmonumentenregister, toren 38411](https://monumentenregister.cultureelerfgoed.nl/monumenten/38411)
- [Monumentaal Westland](https://www.monumentaalwestland.nl/monumenten/hervormde-kerk/)
- [Hervormde Gemeente Wateringen](https://hervormdegemeentewateringen.nl/onze-gemeente/)
- [Hervormde Gemeente Wateringen, verduurzaming kerkzaal](https://hervormdegemeentewateringen.nl/verwarming/)
- [Oblieke beelden van de Hervormde Kerk](https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Wateringen)
- [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000000148)
- [Actueel Hoogtebestand Nederland](https://www.ahn.nl/ahn-viewer)

## Kaart en export

Het hele kerkmodel staat in de lokale kaart en de preview-export van 100 × 100 mm op 1:1000. Automatische steun verandert de kerkgeometrie niet.
