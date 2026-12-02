# Sint Barbarakapel (Haarlem)

De neogotische begraafplaatskapel aan het Soendaplein is ontworpen door de Haarlemse bouwkundige Nelis en ingewijd op 2 november 1892. De kapel en de begraafplaats vormen een gemeentelijk monument. De BAG vermeldt 1910 voor het pand. De eigenaar en het Nationaal Archief dateren de kapel op 1892.

## Plaats en opbouw

- RD-oorsprong `[104352, 490389]` bij het midden van de kerkzaal. De lokale X-as volgt de lange nok richting de ingang aan het Soendaplein. Positieve lokale Y wijst naar de noordelijke flank.
- Het model vervangt `NL.IMBAG.Pand.0392100000040762`. De opzichterswoning, het baarhuis en de toegangspoort vallen buiten het gemodelleerde kapelpand. De vloer dekt 239,45 m² van 239,52 m² van de BAG-contour. Het ondiepe houten portiek is vóór de hoofdgevel afzonderlijk ingetekend en verklaart het grootste deel van de extra modelvoetafdruk.
- De kerkzaal, beide dwarskappen en de vijfzijdige koorsluiting zijn uit afzonderlijke hellende vlakken opgebouwd. De gemetselde fronten, naaldspits, kleinere naald op de viering, twee kleine dakkapellen aan de zuidkant, gevelpilasters en het portiek zijn als eigen onderdelen in het gesloten volume verwerkt.
- AHN-DTM geeft circa +1,86 m NAP voor het plaatselijke maaiveld. Het DSM en 3D BAG geven de lange nok circa +16,77 m NAP en de dwarsnok circa +15,87 m NAP. De hoogste nabij de spits gemeten waarde is +31,45 m NAP; de modeltop ligt op +31,52 m NAP.

## Schattingen en printschaal

De geledingen boven het metselwerk van de toren, de hoeken van de spits en de hoogte van de kleine naald op de viering zijn uit de zij- en voorfoto afgeleid. Ook de vorm van het portiek, de afmetingen van de blinde galm- en spitsboognissen, de dakkapelletjes en pinakels zijn vereenvoudigd naar foto en luchtfoto. De exacte vensterbreedten aan de koorsluiting zijn geschat uit de apsismaten en het zichtbare type zijvensters. Het beschadigde dunne topkruis, losse ornamenten, lamellen en individuele zichtbare houten staven zijn onder de schaalgrens. Stichting Historisch Schoten meldt in juni 2026 dat enkele pinakels zijn losgekomen; het model geeft de overblijvende hoofdsilhouetten als vereenvoudigde vormen weer.

De STL meet 24,45 × 12,50 × 29,66 mm op 1:1000, met 2.256 driehoeken, één gesloten volume en zonder vlakken die de generator als steunbehoevend markeert. Openingen liggen verdiept in het gebouw en de uitkraging bij de torenkroon rust op een afgeschuinde aanzet.

Genereer met `node scripts/generate-sint-barbarakapel-haarlem.mjs`.

## Bronnen

- BAG-contouren en dakvlakken via [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000040762).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Begraafplaats St. Barbara](https://www.st-barbara-haarlem.nl/kapel), [Nationaal Archief](https://actorenregister.nationaalarchief.nl/node/19572) en [Open Monumentendag](https://www.openmonumentendag.nl/monument/st-barbara-rk-begraafplaats-en-kapel/) voor de identiteit, bouwgeschiedenis en kapelvorm.
- [NH Nieuws, 23 november 2025](https://www.nhnieuws.nl/nieuws/354585/haarlemse-kapeltoren-in-slechte-staat-bang-dat-stukken-afbreken-tijdens-een-begrafenis) en [Historisch Schoten, 6 juni 2026](https://historischschoten.nl/blijvende-zorgen-om-begraafplaats-sint-barbara-het-onderhoud-en-de-kapeltoren/) voor de actuele torenvorm.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/52.39900/4.64303/200/1x1/0) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen.
