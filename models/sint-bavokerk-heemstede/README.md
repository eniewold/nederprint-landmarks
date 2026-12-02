# Sint-Bavokerk (Heemstede)

De rooms-katholieke Sint-Bavokerk aan de Herenweg 88 is een neogotische kruisbasiliek, gebouwd naar ontwerp van E.J. Margry en ingewijd op 1 oktober 1879. De BAG vermeldt 1870. De contour omvat het kerkgebouw, het verbindingslid en de aangebouwde pastorie.

## Plaats en opbouw

- RD-oorsprong `[102265, 485174]`. De lokale X-as volgt de hoofdnok van de westtoren richting het koor en de positieve lokale Y wijst naar de noordelijke flank.
- Het model vervangt `NL.IMBAG.Pand.0397100000000586`. De vloer dekt circa 1.703,72 m² van 1.713,63 m² van de BAG-contour (99,42%). Het kleine verschil omvat het zichtbare bordes en vereenvoudigde steunbeercontouren. Omringende bouwwerken zoals de afzonderlijke begraafplaatsgebouwen staan buiten het model.
- De middenbeuk heeft een lange kap rond +21,78 m NAP. De lagere zijbeuken hebben lessenaarsdaken. De dwarskap, vijfzijdige koorsluiting, veelhoekige doopkapel, sacristie en het verbindingslid hebben afzonderlijke gemeten dakvlakken.
- De ingebouwde westtoren heeft een vierkante onderbouw met lijsten, een omgang, achtzijdige klokgeleding met frontalen, nissen voor de wijzerplaten en galmgaten, en een leien naaldspits. Het hoogste nabij de punt gemeten profielpunt in AHN-DSM staat op +57,62 m NAP. De modeltop staat op +57,84 m NAP. De catalogus gebruikt grondoffset 0 en een referentiemaaiveld rond +1,84 m NAP.
- De pastorie is opgebouwd uit een hoofdvolume met afgeschuinde dakvlakken rond de bijna vlakke bovenzone, een zuidvleugel en een vleugel aan de tuinzijde. De aparte nok op het verbindingslid loopt tot circa +10,64 m NAP.

## Schattingen en printschaal

De exacte harten en verhoudingen van de galmgaten, wijzerplaten, spitsboog- en roosvensters, steunberen, frontalen, dakkapellen, kleine torenkappen en het portaal zijn uit foto's en zichtbare beeldpunten afgeleid en vereenvoudigd. Aan de pastorie zijn de formaten van de daklichten, het rookkanaal en het gevelreliëf geschat uit de lucht- en straatbeelden. Het laatste stukje van de leien torenspits is uit het AHN-profiel geïnterpoleerd. Los beeldhouwwerk, fijn maaswerk, lamellen, metalen pinnen en het ijle topkruis vallen onder de schaalgrens.

De GLB bevat één gesloten gebouwvolume. De STL meet 58,31 × 55,54 × 56,00 mm op 1:1000, met 5.694 driehoeken en zonder vlakken die de generator als steunbehoevend markeert. Openingen liggen verdiept in het bouwvolume en de lijsten hebben afgeschuinde onderkanten.

Genereer met `node scripts/generate-sint-bavokerk-heemstede.mjs`.

## Bronnen

- BAG-contouren en dakvlakken via [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0) en [3D BAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0397100000000586).
- [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-orthofoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0).
- [Parochie Heilige Familie](https://www.heiligefamilie.nl/heilige-bavo), [Historische Vereniging Heemstede-Bennebroek](https://hvhb.nl/cpt_erfgoed/orgel-van-de-bavokerk/) en [Monumenten in Nederland](https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0075.php) voor de identiteit, historie, plattegrond en bouwvorm.
- [Wikimedia Commons, Sint-Bavokerk, Heemstede](https://commons.wikimedia.org/wiki/Category:Bavokerk,_Heemstede) voor straat- en RCE-archiefbeelden. [Pieter van Houten](https://fotosvanheemstede.blogspot.com/2014/04/24-april-2014-fotos-vanaf-de-toren-van.html) voor het schuine bovenaanzicht van het pastoriedak.

## Kaart en export

De [controlekaart](http://localhost:3000/kaart/rd/102265/485174/1:1000/1x1/0?size=200) toont het model op het juiste BAG-pand. De preview van 200 × 200 mm op schaal 1:1000 bevat de hele kerk. De 3MF-export bevat één kerkvolume zonder steungroepen. De standaardexport met v3 heeft geen steungroepen. De alternatieve exportstand toont één extra restvlak.
