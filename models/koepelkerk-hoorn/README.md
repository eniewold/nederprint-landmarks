# Koepelkerk (Hoorn)

De H.H. Cyriacus en Franciscuskerk aan Grote Noord 15 is rijksmonument 333537. A.C. Bleys ontwierp de driebeukige kruisbasiliek, gebouwd in 1879–1882. De kerk is in gebruik bij de R.K. Matteüsparochie. De voorgevel staat schuin op de lengteas van de kerk. Dwarsarmen met eenvoudige topgevels, een vijfzijdig koor, een achtzijdige vieringkoepel en twee koepelvormig bekroonde fronttorens bepalen het silhouet.

## Metingen en vorm

- De kerk met sacristie, traptorentje en lage aanbouwen staat als één BAG-pand `0405100000532425` geregistreerd. De BAG-footprint beslaat 1.295,55 m². De BAG vermeldt administratief bouwjaar 1800. De rakende panden hebben een afzonderlijke registratie.
- Het model gebruikt RD-oorsprong `[132696, 516980]` met een lokale +X-as van het koor naar het Grote Noord, op +21,6° ten opzichte van RD-oost. De gemeten dakvlakken en straatgevel behouden hun eigen richtingen ten opzichte van die as.
- 32 AHN5 DTM-punten geven een mediaan van +0,56 m NAP. De meetpunten lopen van +0,20 tot +1,60 m NAP. De achterzijde ligt lager dan het Grote Noord. De mesh loopt 0,76 m onder het referentievlak door.
- De 3DBAG LoD2.2-vlakken geven circa +26,4 m NAP voor de schipnok, circa +26,3 m voor de transeptnokken en circa +32,7 m voor de koepelkappen van de fronttorens. AHN5 DSM geeft +46,25 m op de hoofdlantaarn, +34,24 m bij de noordelijke en +33,17 m bij de zuidelijke spits. Voor het buitenprofiel en de afdrukbare kapuiteinden is de gemeten hoogte aangevuld met schuine bronfoto’s.
- De getrapte massa, de onderlinge positie van de torenbekroningen en de scheve rooilijn komen uit de BAG, LoD2.2 en de luchtfoto. De exacte kromming van de koperen koepel en de drie kapbekroningen, het ritme en de diepte van de vensters, de koepeldakkapellen, de voorgeveldetails en de kleine sacristietoren zijn uit de foto’s geschat. Het model laat ijzerwerk, kleine pinakels, fijne raamstijlen en kruisen weg.

## Print en vergelijking

De generator combineert gemeten dakvlakken, veelhoekige rompen en gekromde koepeloppervlakken. De 1:1000-STL meet 60,7 × 39,6 × 46,8 mm. De generator bevestigt één gesloten volume met 3.698 driehoeken, vier verbonden open velden in de hoofdlantaarn en geen steile ondervlakken. De vier doorlopende velden zijn circa 0,96 m breed en sluiten met spitse bogen. De vier diagonale velden zijn ondiepe nissen zodat tussen de openingen dragende pijlers van ten minste circa 0,9 m dik overblijven. Het model is naast vier overeenkomstige aanzichten van de PDOK 3D Basisvoorziening en schuine bronfoto’s beoordeeld.

- [Kaartcontrole](http://localhost:3000/kaart/52.63986/5.05770/200/1x1/0)
- [Generator](../../scripts/generate-koepelkerk-hoorn.mjs)

## Bronnen

- [Rijksmonument 333537](https://monumentenregister.cultureelerfgoed.nl/monumenten/333537), [Stichting Koepelkerk Hoorn](https://www.koepelkerkhoorn.nl/) en [Open Monumentendag Hoorn](https://www.openmonumentendag.nl/monument/koepelkerk-3/)
- [Straat- en achtergevel bij Oneindig Noord-Holland](https://onh.nl/verhaal/st-cyriacus-en-franciscuskerk-koepelkerk-in-hoorn), [straatgevel bij Raad van Kerken Hoorn](https://www.raadvankerkenhoorn.org/lidkerken) en [uitzicht vanaf het Achterom, Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Hoorn_Koepelkerk_016.jpg)
- [3DBAG LoD2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000532425), [PDOK BAG WFS](https://service.pdok.nl/lv/bag/wfs/v2_0) en [AHN5 DSM en DTM op 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0)

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/132696/516980/1:1000/1x1/0?size=200) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
