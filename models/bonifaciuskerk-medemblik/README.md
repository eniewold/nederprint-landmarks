# Bonifaciuskerk, Medemblik

Laatgotische hallenkerk aan Kerkplein 9. De westtoren dateert uit de vijftiende eeuw en kreeg in 1661 zijn huidige bekroning. De kerk werd vanaf 1555 opnieuw gebouwd. Bij de inkorting in de negentiende eeuw kregen twee beuken ondiepe, driezijdige sluitingen. De moderne glazen foyer aan de oostzijde ging in 2007 open. De kerk is in gebruik voor diensten en culturele activiteiten.

## Bronnen en maten

- [Rijksmonument 28363, hallenkerk](https://monumentenregister.cultureelerfgoed.nl/monumenten/28363), [rijksmonument 28362, toren](https://monumentenregister.cultureelerfgoed.nl/monumenten/28362) en [bouwgeschiedenis van de kerkgemeente](https://www.bonifaciuskerkmedemblik.nl/historie_kerk).
- [BAG-pand 0420100000010699 in 3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000010699). Het grondvlak van circa 1.342 m² omvat toren, driebeukige zaal, foyer en zuidoostelijke dienstbouw. De PDOK-kaart gebruikt dezelfde pand-ID voor de zichtbare delen.
- [PDOK AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&REQUEST=GetCapabilities) en [actuele luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities). De twee hoge nokken liggen rond +21 m NAP. De dakvoet van de lage zuidbeuk ligt rond +10 m en het platte foyerdak rond +6,1 m. De torenomloop meet circa +33,9 m. Rond de bekroning reikt de hoogste DSM-rastertreffer tot +60,25 m. De grondmonsters liggen aan het plein en rond de kerk, van circa +0,7 tot +2,4 m NAP. De lokale hoogte is gerelateerd aan +1,65 m NAP.
- [Bouwhistorische beschrijving en opgemeten doorsnede, afbeelding 44a](https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0016.php) en [lasermeetpresentatie Archivolt, p. 15–17](https://vawr.nl/wp-content/uploads/2021/12/Archivolt_2031_Bonifaciuiskerk_VAWR_211124_def.pdf#page=15). Deze bronnen geven de verhoudingen tussen de schachtgeledingen, gemetselde achtkant, lantaarn en smeedijzeren bekroning. Ze bevestigen de noordwaartse scheefstand. De maximale geprinte hoogte komt overeen met +61,68 m NAP en omvat een robuuste korte top boven de houten bekroning.
- [Schuine foto's van de kerk, toren en oorspronkelijke onderdoorgang](https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Bonifaciuskerk,_Medemblik). De vergelijking gebruikt ook een oudere RCE-foto vanuit het zuidoosten. De huidige foyer is zichtbaar op de noordoostelijke foto en luchtfoto.

## Model en print

De kappen bestaan uit dakvlakken met een knik boven de lage zuidbeuk, een westelijk schild op de noordbeuk en twee driezijdig gesloten oosteinden. Foyer, dienstbouw, steunberen en portalen zijn afzonderlijke bouwdelen. De bakstenen westtoren heeft drie licht hellende schachtgeledingen, een doorgankelijke spitsboog tussen de noord- en zuidzijde, galmnissen, een achtkante gemetselde spits en een houten bekroning met appel.

Raam- en nismaten, boogprofiel, gevelsprongen, afmetingen van de geledingen en steunberen, de torenhelling en de maat van de lantaarn en appel zijn vereenvoudigd of geschat uit de doorsnede, hoogtepunten en foto's. Het glazen foyervolume is massief met gevelnissen. Fijn maaswerk, losse zandstenen balusters, hogels en de windvaan zijn op 1:1000 weggelaten.

Vier schuine renderingen zijn vergeleken met de PDOK 3D Basisvoorziening en foto's. In PDOK is de torenspits vervormd tot een smalle hoge wand. Het eigen model herstelt het achtkante silhouet, de houten bekroning, de schachtgeledingen en het gevelreliëf. De gemeten aansluiting van de twee langskappen en de moderne oostelijke aanbouw zijn in die vergelijking herkenbaar.

De GLB bevat één gesloten node `building:kerk`. De 1:1000-STL meet 58,36 × 30,39 × 61,03 mm, heeft 4.924 driehoeken en ligt vlak op z=0. Buiten de printbodem zijn er geen neerwaartse vlakken steiler dan 45°.

- Generator `node scripts/generate-bonifaciuskerk-medemblik.mjs`.
- [Controlekaart](http://localhost:3000/kaart/52.77321/5.10374/200/1x1/0).

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/135868/531807/1:1000/1x1/0?size=200) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
