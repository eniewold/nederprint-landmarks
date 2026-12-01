# Buitenkapel Mariadal (Venlo)

Dit model toont de grote neogotische buitenkapel van het voormalige Dominicanessenklooster Mariadal in ’t Ven. Architect Baeten uit Roermond ontwierp de buitenkapel, die volgens het Rijksmonumentenregister in 1902 werd gebouwd. De kapel maakt deel uit van rijksmonument 524775. De oudere kapel uit 1882 en de overige kloostervleugels horen bij afzonderlijke BAG-panden.

## Bestanden en plaatsing

- `mariadal-venlo.glb` voor de kaart en webshop, in meters.
- `mariadal-venlo.json` plaatst de kapel op RD (210862, 377873) in EPSG:28992. Lokale +X volgt de nok van de kloosteraansluiting in het noordwesten naar het straatportaal in het zuidoosten, onder −42,72° vanaf RD-oost.
- `mariadal-venlo-1-1000.stl` en `mariadal-venlo-1-100.stl` hebben een vlakke bodem. Langs de gebouwassen meten ze respectievelijk 19,79 × 12,57 × 29,08 mm en 197,94 × 125,74 × 290,80 mm.

Negen maaiveldpunten volgen het terrein rond de vrije zijden. Het laagste gekozen AHN-referentiepunt is +21,08 m NAP. De grondslag van de corresponderende webshopuitsnede kwam uit op +65,8069 m ellipsoïdaal. De fundering loopt 0,50 m onder het plaatsingspeil.

Het model vervangt uitsluitend BAG-pand `0983100000008774`. De buitenkapel deelt 8,47 m en 1,73 m gevel met de afzonderlijke BAG-panden `0983100000010450` en `0983100000012435`. De projectie dekt op afronding het hele BAG-grondvlak van 199,20 m². Lijsten, dakranden en geveldelen voegen circa 6,69 m² projectie toe aan de vrije zijden. De gemeten overloop over de twee gedeelde BAG-grenzen is minder dan 0,000002 m². De vervanging overlapt geen driehoeken van de aangehechte werkelijke webshopmeshes.

## Bouwvorm en bronnen

Twee gemeten dakvlakken vormen de steile leien kap met een nok op ongeveer +40,04 m NAP. De twee reeksen van vier dakkapellen komen uit AHN en foto’s. Onder de kap zijn de vier spitsboogvensters per zijde, gemetselde steunberen en een laag zijportaaltje aangebracht. De straatgevel toont het verdiepte spitsboogportaal, het hoge kerkraam, de reeks spaarvelden en een vereenvoudigde stenen topbekroning. De aanzet van de trapgevel aan de hofzijde is uit het register en de deels zichtbare historische daklijn afgeleid. Alleen het kapeldeel tot de gemeenschappelijke BAG-grens is gemodelleerd.

Het AHN vangt de onderbouw van de dakruiter tot +43,72 m NAP. Perspectiefijking van de RCE-foto aan daknok, goot en dakkapellen geeft ongeveer +49,7 m NAP voor de leien spits. Het model eindigt op +49,66 m NAP, circa 9,66 m boven de hoogste top van de webshopmesh. De onzekerheid in de fotomaat is ongeveer een meter. De hoogte van de lantaarn, het eindvlak van de slanke spits, de diepte van de vensters en de trapgeveltreden zijn vereenvoudigd voor de printschaal. De metalen bekroning, het fijne maaswerk, het hek, tuinbeelden en losse erfmuur zijn weggelaten.

- [Rijksmonumentenregister, nr. 524775](https://monumentenregister.cultureelerfgoed.nl/monumenten/524775)
- [Kerkgebouwen in Limburg, voormalige kloosterkapel en foto’s van Thomas Joosten](https://www.kerkgebouwen-in-limburg.nl/kerken/venlo/klooster-mariadal-voormalig)
- [RCE-opnamen uit 1985 en Leo Lambrechts, 2025](https://www.christelijk-bouwen-door-de-eeuwen-heen.nl/traditionalisme-architectuur/traditionalisme-architectuur-foto-s/klooster-mariadal-venlo)
- [BAG en 3D BAG (CC BY 4.0)](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0983100000008774)
- [AHN via PDOK](https://www.pdok.nl/introductie/-/article/actueel-hoogtebestand-nederland-ahn) en [PDOK-luchtfoto](https://www.pdok.nl/introductie/-/article/luchtfoto-pdok)

## Controle

- GLB en beide STL’s bevatten één gesloten volume met 5.494 driehoeken. De exacte 45°-toets vindt geen steil ondervlak boven de bodem.
- Bij kaartrotatie en een grens van 45° vinden V2 en V3 (bruglimiet 5 mm voor V3) op 1:1000 nul steun. Op 1:100 vinden ze rond de bovenrand van de vensternissen respectievelijk 0,1168 en 0,3760 mm³ rasterrest op 2.990.329 mm³ modelvolume.
- Bambu Studio met P1S, nozzle 0,4 mm en laaghoogte 0,2 mm sneed de 1:1000-versie in 145 lagen tot 29,0 mm, zonder steun of waarschuwing. De grotere STL van 290,80 mm hoog is digitaal gecontroleerd.
- Op 491 gelijke, geldige AHN-cellen liggen 92,46% en 94,50% van de modelhoogten binnen 1 en 2 m. De oorspronkelijke webshopmesh haalt 88,39% en 93,69%. Boven de gemeten torenbasis ontbreken voldoende AHN-punten om de fotogeijkte spitslijn met het raster te toetsen.

De complete proefuitsnede op 1:1000 bevat de kapel met de 3MF zonder steundelen voor het landmark. Bambu Studio maakte 145 lagen tot 29,0 mm zonder steun of waarschuwing. [Controlekaart](http://127.0.0.1:3000/kaart/rd/210862.89/377872.49/1:380/1x1/0.63)
