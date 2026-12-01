# Sint-Rozakerk (Sibbe, Valkenburg)

De kerk aan Sibberkerkstraat 42 is rijksmonument 36839. Het mergelstenen schip verrees in 1843–1844. De huidige toren is in de jaren 1860 aangebouwd en de spits is na een blikseminslag in 1890 vernieuwd. In 1927 kregen het dwarsschip en het halfronde koor hun huidige vorm naar ontwerp van J. Beurskens.

## Bestanden en plaatsing

- `sint-rozakerk-valkenburg.glb` voor de kaart en webshop, in meters.
- `sint-rozakerk-valkenburg.json` voor de plaatsing in EPSG:28992. Oorsprong RD (185894, 317146), met lokale +X naar het koor onder 41,46° tegen de klok in vanaf RD-oost. De elf maaiveldpunten volgen het terrein direct rondom de kerk. Het laagste referentiepunt is +153,7844 m NAP (+199,5227 m ellipsoïdaal in de webshoptegel) en de onderzijde ligt 0,50 m lager.
- `sint-rozakerk-valkenburg-1-1000.stl` en `sint-rozakerk-valkenburg-1-100.stl` voor los printen in millimeters, met vlakke bodem. De afmetingen langs de modelassen zijn respectievelijk 39,16 × 22,68 × 30,64 mm en 391,60 × 226,75 × 306,36 mm.

Het model vervangt uitsluitend BAG-pand `0994100002019922`. Het grondvlak van 547,60 m² is op afronding volledig gedekt. De projectie van lijsten, pilasters en dakranden voegt circa 9,22 m² toe. Het model overlapt geen buurpand en de dichtstbijzijnde BAG-contour ligt op 1,51 m. De pastorie, het beeld in de tuin en de omheining vallen buiten het model.

## Opbouw en bronnen

De gemeten dakvlakken bepalen het schip, het dwarsschip, het hogere koordak en de lage sacristie. De apsis volgt de BAG-boog met een straal van circa 4,61 m en heeft vijf rondboognissen onder een afzonderlijke gekromde kap. Het westportaal, de neveningangen, gepaarde galmgaten, vierpasvensters, wijzerplaten en het samengestelde rondboogvenster in het dwarsschip zijn uit foto’s en de opgemeten plattegrond afgeleid. Dakkapellen zijn op foto’s, luchtfoto of AHN gecontroleerd. De noordwestelijke langswand is vooral met dakbeeld, plattegrond en de vensterindeling van het schip onderbouwd. De richting van de historische gevelopname RCE 20199442 is onzeker.

De spits volgt de vorm uit AHN en foto’s. De leien punt eindigt op +183,92 m NAP, 7,71 m boven de hoogste top van de oorspronkelijke webshopgeometrie. De smalle metalen bekroning is weggelaten en de hoogste doorsnede is afgevlakt tot 0,51 m over de zijden. Smalle kozijnen, wijzerplaten en maaswerk zijn teruggebracht tot steunvrije openingen en laag reliëf. De schoorsteenkap is schuin opgedikt om de rookpijp aan de kerk te laten aansluiten.

- [Rijksmonumentenregister, nr. 36839](https://monumentenregister.cultureelerfgoed.nl/monumenten/36839)
- [Parochie Sibbe-IJzeren, historie](https://kerksibbeijzeren.nl/historie/)
- [Kerkgebouwen in Limburg, gevels en interieur](https://www.kerkgebouwen-in-limburg.nl/kerken/sibbe/roza)
- [RCE, opgemeten plattegrond](https://commons.wikimedia.org/wiki/File:INT._PLATTEGROND_-_Sibbe_-_20308020_-_RCE.jpg)
- [RCE, zuidgevel](https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL_-_Sibbe_-_20285365_-_RCE.jpg)
- [BAG en 3D BAG (CC BY 4.0)](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0994100002019922)
- [AHN via PDOK](https://www.pdok.nl/introductie/-/article/actueel-hoogtebestand-nederland-ahn) en [PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Controle

- GLB en beide STL’s bevatten één gesloten volume met 5.468 driehoeken. De exacte 45°-controle vindt geen steile ondervlakken boven de vlakke bodem.
- De actuele V3-simulatie (45°, maximale brug 5 mm), met kaartrotatie en horizontale plaatsing, geeft op beide schalen nul steunvolume. De oudere V2-simulatie geeft 0,2223 mm³ op 1:1000 nabij de schoorsteen en 2,5223 mm³ op 1:100 langs de rand van de lage sacristie. Daarmee bedraagt het V2-residu minder dan 0,004% van het modelvolume op elke schaal.
- Bambu Studio met P1S, nozzle 0,4 mm en laaghoogte 0,2 mm sneed het model op 1:1000 zonder steun of waarschuwing. De spits blijft zichtbaar tot de laatste laag, 153 lagen tot 30,6 mm. De 1:100-STL is vanwege zijn afmetingen digitaal gecontroleerd.
- Op dezelfde 2.140 AHN-cellen liggen 92,71% en 95,37% van de modelhoogten binnen 1 en 2 m. De webshopgeometrie haalt 91,92% en 94,53%. Voor de 23 hoge spitscellen haalt het model 86,96% en 95,65% tegen 47,83% en 52,17%. De vergelijking op vier richtingen is uitgevoerd met exact de 499 driehoeken van het bestaande webshopmodel en de gebruikte bronbeelden.

De exacte webshop-preview en 3MF bevatten het volledige kerkmodel op 1:1000 zonder steun. De 3D-kaart is met gedetailleerde landmarks uit en aan gecontroleerd. [Controlekaart](http://127.0.0.1:3000/kaart/rd/185893.53/317145.46/1:380/1x1/0.34)
