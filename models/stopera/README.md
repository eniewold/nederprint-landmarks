# Stopera, Amsterdam

Het stadhuis en het Nationale Opera & Ballet vormen één complex aan de Amstel. De zes witte gevelvlakken van de foyer hebben elk hun eigen raamindeling. Vanaf de entree gaan de hoge glaspuien over in twee grote vensters boven de plint en uiteindelijk vier verdiepingen met kleinere openingen. Achter de foyer liggen de gebogen zaalwand, de toneeltoren, de halfronde achterbouw en de zijtonelen.

De twee stadhuisvleugels hebben hoge portieken, dubbele glaspuien, smalle bovenramen en vijf terugliggende trappenhuizen. Aan de Zwanenburgwal steekt een gevouwen luifel uit. Aan de kant van het Waterlooplein staan de ronde erker en de gesloten bakstenen kop naast de toegang tot de galerij. Tussen stadhuis en theater zijn de binnengevels, de raadzaal, twee lichtstraten, de galerijkap en twee open hoven uitgewerkt.

## Maten en plaatsing

- De oorsprong is RD (121875, 486775). Lokale X wijst naar RD-oost en Y naar RD-noord. Z = 0 ligt op NAP +0,871 m. De voet loopt 0,50 m door onder het maaiveld.
- Het model vervangt BAG-pand `NL.IMBAG.Pand.0363100012186092`. De twee lokale assenstelsels voor het stadhuis en het theater volgen de verschillende richtingen van de lange gevels.
- De hoofdpeilen zijn NAP +23,82 m voor het stadhuis, +16,07 m voor het foyerdak, circa +17,83 m voor de schermen, +23,13 m voor de zaal, +22,44 m voor de halfronde achterbouw en +32,64 m voor de toneeltoren. De kleine opbouw op de toren reikt tot NAP +33,42 m.
- De buitencontour is vergeleken met de BAG, de BGT en de luchtfoto. Binnen de BAG-omtrek blijven twee hoven open tot de grond. De positie van terugliggende geveldelen en de hoven volgt de luchtfoto en het AHN. Het glas van de galerij geeft weinig hoogteretouren. De goot op NAP +10 m en de nok op +12 m zijn schattingen.

## Vereenvoudigd of weggelaten

- De gevels aan de straat volgen de gemeentelijke panoramabeelden. De verdeling en diepte van de nissen zijn aangepast aan de printschaal. De raamindeling van de binnengevels is geschat op basis van de zichtbare delen en de verdiepingshoogtes aan de buitenzijde.
- Ramen, toegangen en laadpoorten zijn nissen met een afgeschuinde bovendorpel. Onder de glazen galerij en de vlakke overspanningen van de portieken is de kern gevuld. De luifel rust op een afgeschuinde onderzijde. Zo zijn er geen vrij hangende plafonds of losse glasplaten.
- De paneelvelden op het dak zijn samengevoegd tot stroken. De ribben van de lichtstraten zijn gebundeld. Losse leidingen, balustrades, kozijnen, roeden, belettering, vlaggen en kleine technische onderdelen zouden op 1:1000 te dun worden. Tijdelijke voorzieningen voor de markt en losse inrichting van de openbare ruimte vallen buiten het pand.

## Genereren en controleren

Voer `node scripts/generate-stopera.mjs` uit vanuit de landmarkrepo. Met `--out <map>` kan de uitvoer buiten de catalogus worden gecontroleerd. De generator gebruikt alleen lokale constanten.

De GLB bevat één gesloten node `building:stopera`. De STL op 1:1000 meet circa 209,9 × 195,5 × 33,0 mm inclusief voet. Beide bestanden hebben 23.600 driehoeken en twee doorlopende openingen, één per hof. Manifold geeft `NoError`. De exports zijn tweemaal gegenereerd en bytegewijs vergeleken. Alle randen horen bij twee driehoeken. Buiten de voet zijn geen neerwaartse vlakken steiler dan de toegestane overhang van 45° gevonden.

De controle omvatte vier schuine aanzichten naast de PDOK-reconstructie en gemeentelijke foto's, de Stopera-plaatsings- en printtest in NederPrint en een slice in Bambu Studio met laaghoogte 0,20 mm zonder steunmateriaal.

## Bronnen

- [BAG](https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand) en [BGT](https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand) via PDOK voor de ligging en contouren.
- [AHN5 DSM 0,5 m](https://service.pdok.nl/rws/ahn/wcs/v1_0) en [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) voor de dakpeilen, hoven, lichtstraten en paneelvelden.
- [© 3DBAG by tudelft3d and 3DGI](https://docs.3dbag.nl/en/copyright/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De dakcontouren en peilen van [pand 0363100012186092](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012186092) zijn vereenvoudigd, gecontroleerd tegen het AHN en opnieuw opgebouwd met eigen gevelreliëf.
- [Gemeente Amsterdam, panoramabeelden](https://api.data.amsterdam.nl/panorama/panoramas/), opnamen uit 2024 en 2025 als gevelreferentie. De afzonderlijke beeldlinks staan in `stopera.json`.
