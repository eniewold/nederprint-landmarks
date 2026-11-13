# De Kleine Vermaning (Hindeloopen)

Doopsgezinde zaalkerk uit 1830 aan de Schoolstraat 8, met de topgevel en een houten dakruiter naar de straat (noordwest), een schilddak aan de achterzijde en daarachter een lager achterhuis met een eigen schilddak. Het gebouw is geen rijksmonument; OSM noemt het De Kleine Vermaning, de BAG geeft bouwjaar 1830.

## Bestanden

- `de-kleine-vermaning-hindeloopen.glb`: één node `building:kerk`, meters, Y omhoog.
- `de-kleine-vermaning-hindeloopen.json`: catalogusitem.
- `de-kleine-vermaning-hindeloopen-1-1000.stl` en `de-kleine-vermaning-hindeloopen-1-100.stl`: printbestanden in millimeters, Z omhoog.
- Generator: `scripts/generate-de-kleine-vermaning-hindeloopen.mjs`.

## Oorsprong en oriëntatie

Oorsprong RD (155945,55, 550628,61), midden in het pand. De x-as loopt langs de nok van de voorgevel naar achteren (`xAxis` [0,6875, -0,7264], naar het zuidoosten); y wijst naar de noordoostgevel. z = 0 ligt op het straatpeil voor de voorgevel (NAP +1,55 m). Het maaiveld zakt naar achteren en langs de noordoostzijde tot circa NAP +0,7 m; daarom loopt de voet door tot 1,1 m onder z = 0 en bepalen drie `groundSamplePoints` op de straat voor de gevel de hoogte (`groundOffsetMetres` 0).

## Onderdelen

- Zaal van 13,8 bij 6,9 m: zadeldak van 41 graden met de nok op NAP +9,27 m en de goten op NAP +6,26 m, achterschild van 48 graden (3D BAG).
- Achterhuis van 4,8 m diep: schilddak met een korte nok dwars op de zaal, goot NAP +4,5 m, nok NAP +6,55 m; de achtergevel van de zaal staat erboven.
- Dakruiter op de top van de voorgevel: vierkante kast van 0,9 m tot NAP +10,4 m, kroonlijst als kraag van 45 graden, achtkante naald tot NAP +12,15 m.
- Windveer langs de topgevel, 0,15 m boven de dakvlakken.
- Voorgevel met blinde nissen van 0,3 m: deur met bovenlicht, twee rondboogvensters, twee oculi en de grote oculus in de top (oculi met een top van 45 graden, bogen als spitse top).
- Zuidwestgevel: één hoog rondboogvenster; noordoostgevel: twee penanten uit de BAG-contour.

## Geschat en weggelaten

- Geschat uit foto's: maten en hoogtes van deur, vensters en oculi, de breedte van de dakruiter (de AHN-pixels geven alleen de top) en de breedte van het venster in de zuidwestgevel.
- Van de noordoostgevel en het achterhuis zijn geen foto's gevonden: daar zijn geen vensters gemodelleerd.
- Weggelaten (kleiner dan 0,9 m): de windvaan, de galmgaten in de dakruiter, het ontlastingsboogje onder de dakruiter, de muurankers, twee kleine schoorstenen of ontluchtingen op de nok (in het AHN 0,2 tot 0,4 m boven de nok) en de schouderstukjes van de topgevel.

## Controle

Het model is één gesloten solid (genus 0). De 1:1000-export met overhangsteun van 45 graden voegt minder dan 3 % volume toe. In een export van een uitsnede van 120 m staat de voet op het straatpeil (terrein voor de gevel binnen 0,06 m van z = 0) en zakt het model aan de achterkant niet boven het terrein uit; het PDOK-pand is weg en de buurpanden staan op minstens 1,6 m afstand.

## Bronnen

- BAG-pand 0104100000127044 en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000127044) (LoD2.2, dakvlakken).
- [AHN-WCS](https://service.pdok.nl/rws/ahn/wcs/v1_0) (`dsm_05m`, `dtm_05m`): nok, goten, dakruiter en maaiveld.
- [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0): dakvormen van zaal en achterhuis.
- [OpenStreetMap](https://www.openstreetmap.org/way/293108969): naam en bouwjaar.
- [Wikimedia Commons](https://commons.wikimedia.org/wiki/Category:Kleine_Vermaning_(Hindeloopen)): voorgevel, dakruiter en zijgevels (foto's van 1970 tot 2021).
