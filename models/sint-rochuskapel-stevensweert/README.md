# Sint-Rochuskapel (Stevensweert)

De witgeschilderde neoromaanse wegkapel staat op het plantsoen tussen Eiland en De Heggestraat. Gemeente Maasgouw en de BAG plaatsen de huidige kapel rond 1919. Kerkgebouwen in Limburg dateert de herbouw na brand in 1920. De kapel staat op de gemeentelijke erfgoedlijst. [Gemeente Maasgouw](https://www.gemeentemaasgouw.nl/monumenten-in-maasgouw), [Kerkgebouwen in Limburg](https://www.kerkgebouwen-in-limburg.nl/kerken/stevensweert/rochuskapel)

## Bestanden

- `sint-rochuskapel-stevensweert.glb` bevat één gesloten `building:kapel`-node in meters.
- `sint-rochuskapel-stevensweert.json` koppelt de GLB aan BAG-pand `1641100001090270`.
- `sint-rochuskapel-stevensweert-1-100.stl` en `sint-rochuskapel-stevensweert-1-1000.stl` zijn binaire printbestanden in millimeters, met de onderste laag op Z=0.
- `scripts/generate-sint-rochuskapel-stevensweert.mjs` bevat de bronmaten en maakt de GLB, het catalogusitem en beide STL’s opnieuw.

## Positie en vorm

De oorsprong is RD `[187874, 349220]` op het terreinanker van NAP +24,37 m. De X-as loopt naar de oostnoordoostelijke ingang onder 14,55° ten opzichte van RD-oost. De voet loopt 0,46 m onder het terreinanker voor aansluiting op het maaiveld langs de kapel.

De BAG levert het grondvlak van 42,683 m² en de posities van tien steunberen. Het zadeldak bestaat uit twee langsvlakken en drie koorschilden met een doorgaande gootlijn rond de driezijdige sluiting. De nok ligt op de oorsprongsdoorsnede rond NAP +30,91 m. De voorgevel heeft drie rondbogen op de onderste geleding, een oculus, twee kleine blindbogen en een rondboognis in de verhoogde geveltop. Elk langsvlak heeft twee rondboogvensters en beide schuine koorwanden elk één. De vierkante dakruiter heeft een afgeschuinde tentkap met een geschatte top op NAP +33,30 m.

## Schattingen en vereenvoudiging

De lindekruinen bedekken een groot deel van het AHN-DSM. De lagere betrouwbare AHN-punten, de 3D BAG en bronfoto’s bepalen samen de hoofdkap. De drie afzonderlijke koorschilden volgen de goot en graten op de foto’s. De hoogte van de verhoogde voorgevel en de dakruiter en de maten van vensters, nissen, plint en de dekstenen zijn geschat uit de foto’s. De open klokkenstoel is op schaal weergegeven met ondiepe blinde openingen en een iets afgevlakte leien top. Beeldje, windvaan, bel, opschrift, kozijnroeden en fijn siermetselwerk zijn kleiner dan de printmaat.

## Controle

De GLB en beide STL’s vormen één gesloten volume zonder facetten die steiler hangen dan 45° ten opzichte van de printverticaal. De V2- en V3-toets berekent op beide schalen 0,0 mm³ steun. Het model is vanuit vier fotohoeken vergeleken met de rechtstreeks uit de webshop uitgelezen reconstructie. Het grondvlak dekt 99,16% van het BAG-pand. De kapel staat meer dan 20 m van het dichtstbijzijnde bestaande buurpand.

## Bronnen

- [Gemeente Maasgouw, erfgoedlijst](https://www.gemeentemaasgouw.nl/monumenten-in-maasgouw) en [gemeentelijke welstandsnota, bladzijde 24](https://www.gemeentemaasgouw.nl/_flysystem/media/welstandsnota-maasgouw-wijziging-welstandsvrij-maken.pdf#page=24).
- [Kerkgebouwen in Limburg, beschrijving en foto’s](https://www.kerkgebouwen-in-limburg.nl/kerken/stevensweert/rochuskapel) en [Stichting Kruisen en Kapellen Limburg, geschiedenis](https://www.kruisenenkapellenlimburg.nl/files/3873/k%26k-nummer%2B56.pdf#page=24).
- [Wikimedia Commons, buitenaanzichten](https://commons.wikimedia.org/wiki/Category:Sint-Rochuskapel_(Stevensweert)).
- [Kadaster BAG via PDOK](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items), [AHN](https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0), [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001090270) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).

De 3D-kaart toont het verhoogde front en de dakruiter met het landmark ingeschakeld. De standaard proefexport op 1:1000 bevat precies één kapelobject zonder steun binnen de uitsnede van 100 × 100 mm. Bambu Studio maakte 47 lagen zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/187873.90/349219.63/1:380/1x1/0.37)
