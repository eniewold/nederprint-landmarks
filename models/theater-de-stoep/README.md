# Theater De Stoep (Spijkenisse)

Theater aan het Theaterplein 1. Het huidige gebouw van UNStudio opende in 2014 en heeft een grote zaal met circa 650 stoelen, een kleine zaal met 200 stoelen en een foyer aan het water. Ben van Berkel en Gerard Loozekoot leidden het ontwerp. Het theater is in gebruik voor voorstellingen. [Contact en adres](https://theaterdestoep.nl/contact), [programma](https://theaterdestoep.nl/voorstellingen), [UNStudio](https://www.unstudio.com/projects/further/theatre-de-stoep/), [Architectuurgids](https://www.architectuur.org/bouwwerk/683/Theater_De_Stoep.html).

- `theater-de-stoep.glb` gebruikt meters en Y omhoog. De ene verbonden gebouwknoop heet `building:theater`.
- `theater-de-stoep.json` plaatst het model op RD (82235, 429760). De lokale x-as wijst onder 37,48° van de RD-oostas richting de hoge achterbouw. Het model vervangt uitsluitend BAG-pand `NL.IMBAG.Pand.0612100000039658`, met geregistreerd bouwjaar 2014. De parkeergarage en omliggende gebouwen behouden hun reguliere kaartgeometrie.
- `theater-de-stoep-1-1000.stl` is de steunvrije printvariant op schaal 1:1000, 85,47 × 56,07 × 28,89 mm groot. Opnieuw genereren kan met `node scripts/generate-theater-de-stoep.mjs`.

## Meting en bouwdelen

De BAG-omtrek beslaat 3.458,10 m². Binnen de 0,20 m ingesprongen grens leveren AHN4 en AHN5 elk 13.635 van 13.635 geldige rastercellen op 0,5 m. Het referentiemaaiveld is +1,29 m NAP. De voorste pleinkant ligt rond +2,0 m NAP en bij de lage kade ligt het maaiveld lokaal omstreeks +0,5 tot +1,1 m NAP. De basis reikt tot onder de kade zodat de gevel aan de waterkant aansluit. [3DBAG](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0612100000039658), [AHN](https://www.ahn.nl/ahn-viewer).

De lage aluminium band om de glazen foyer komt plaatselijk tot +14,25 m NAP. De geknikte kap van de kleine zaal komt tot circa +16,48 m NAP. De hoge gevouwen band loopt omhoog naar het toneelhuis, waar de dakrand in het model +26,89 m NAP bereikt. De vlakke dakvloer binnen deze rand ligt enkele decimeters lager. AHN4 meet maximaal +26,915 m NAP. In AHN5 steekt een afzonderlijke groep van zeven cellen boven +28 m NAP uit op het toneelhuis, met één cel op +29,303 m NAP. Dit is afgebeeld als een compacte technische dakopbouw op +28,80 m NAP. [Schuine beelden bij PBTA](https://pbta.nl/en/projecten/theater-de-stoep-spijkenisse/), [gevelbeelden en doorsneden bij Metalocus](https://www.metalocus.es/en/news/ben-van-berkel-unstudios-theatre-de-stoep-opens-its-doors-public).

De onderzijde van de voorste uitkraging en de nissen in de glasstroken hebben steunvrije afschuiningen. De afschuiningen, nisdiepten, kleine hoekaansluitingen en de precieze vorm van de technische dakopbouw zijn geschat. Fijne paneelnaden, perforaties en losse installatiedetails vallen onder de printschaal.

De binaire STL telt 1.430 driehoeken en 2.145 randen, elk met twee aangrenzende driehoeken. De controle vond één gesloten volume van 58,61 cm³, zonder driehoeken met nuloppervlak of vrijhangende ondersneden. De vier aanzichten zijn gecontroleerd tegen de PDOK-gebouwreconstructie en schuine bronfoto’s.

## Kaart en export

Het hele theatermodel staat in de lokale kaart en de preview-export van 125 × 125 mm op 1:1000. Automatische steun verandert de theatergeometrie niet.
