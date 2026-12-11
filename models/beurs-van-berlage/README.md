# Beurs van Berlage (Amsterdam)

De voormalige Koopmansbeurs van H.P. Berlage aan het Damrak, rijksmonument
437. Het model vervangt op de kaart en in de export BAG-pand
`NL.IMBAG.Pand.0363100012171966`.

## Bestanden en plaatsing

- `beurs-van-berlage.glb` bevat het gesloten beursgebouw als
  `building:Beursgebouw`, in meters met Y omhoog.
- `beurs-van-berlage.json` plaatst de hoek Damrak–Beursplein op RD
  `[121505.939, 487532.12]`. Lokaal wijst +X naar de Beursstraat en +Y langs
  het Damrak naar de Oudebrugsteeg. De maaiveldpunten liggen op het Damrak en
  het Beursplein. De terugvalhoogte is NAP +1,35 m.
- `beurs-van-berlage-1-1000.stl` is de losse print in millimeters, met Z
  omhoog en de voet op Z = 0. De maximale afmetingen in het gebouwstelsel
  zijn 54,29 × 143,28 × 39,40 mm. Een grondplaat is overbodig omdat de gevels,
  torens en kappen één gesloten volume vormen.

Genereer de bestanden opnieuw met
`node scripts/generate-beurs-van-berlage.mjs`.

## Modellering

De BAG-contour meet 141,28 m langs het Damrak en 36,62 m langs het Beursplein.
De hoekverdraaiing volgt de lange nokken in de luchtfoto en het AHN. Het
AHN-DSM op 0,5 m gaf de goot- en nokhoogtes, posities van de lichthoven en de
omhullende van de torens. Bij gaten in het DSM zijn de glazen dakvlakken
tussen goot en nok doorgetrokken. De gevelindeling en maatvoering van
individuele vensters, oculi en portalen zijn uit foto's vereenvoudigd.

- **Beursplein** heeft drie toegangsarcaden, het vensterraster in de
  topgevel, de vierkante hoektoren met klok en galmgaten en het lagere
  schilddak aan de Beursstraat.
- **Damrak** heeft een repetitie van geveltraveeën, twee vlak bekroonde
  traptorens met oculi, de middelste ingang en de doorlopende langskap van de
  goederenbeurs met twee lichtvelden.
- **Beursstraat** volgt de schuine rooilijn, met een lage galerij,
  zijvleugels, een ronde schoorsteen met kraag en een achtkante toren met
  galmnissen.
- **Oudebrugsteeg** heeft twee hoekkappen, een lage galerij voor het lichthof,
  de hogere oostvleugel en de vijf dwarse hallenkappen erachter.

De vensters en rondbogen zijn blinde uitsparingen met schuine bovenvlakken.
Opschriften, wijzers, sculptuurdetails, vensterramen, metalen hekwerk en
dakdetails kleiner dan circa 0,9 m zijn weggelaten of samengenomen. De
klokvelden zijn als ronde nissen gemodelleerd. Enkele kleine dakopbouwen en
de exacte indeling van de noordelijke gevel zijn benaderd. De STL toont
het exterieur, met massieve hallen en gesloten lichtvelden.

## Controle

- Manifold geeft `NoError` voor het gesloten volume. De STL heeft 7.192
  driehoeken en geen vrijliggende neerwaartse vlakken steiler dan 45°.
- Op 24.596 geldige AHN-punten binnen het gebouw is de mediane absolute
  hoogteafwijking 0,53 m. 67% valt binnen 1 m en 80% binnen 2 m.
- Het model is vanuit vier hoeken met three.js vergeleken met de echte
  PDOK-gebouwtegel. De vergelijking toont de gevelnissen, daktraveeën,
  torenkronen, schoorsteen en lage galerij rond het lichthof.
- Een test controleert de RD-plaatsing, de klokkentoren en het vervangen
  van het juiste BAG-pand. De webshop heeft met PDOK-data een preview en
  3MF op 1:1000 opgebouwd, met het landmark aan en uit. De kaart-API levert
  het model op de juiste WGS84-locatie. De lokale Cesium-kaart kon tijdens deze
  controle niet worden geïnitialiseerd.

## Bronnen

- [Rijksmonumentenregister, monument 437](https://monumentenregister.cultureelerfgoed.nl/monumenten/437)
- [Stichting BONAS, Koopmansbeurs](https://bonas.nl/archiwijzer/gegevens.php?inr=0058.00053)
- [Wikimedia Commons, Beurs van Berlage](https://commons.wikimedia.org/wiki/Category:Beurs_van_Berlage)
- [Gevel aan het Damrak](https://www.amsterdamsights.com/attractions/beursvanberlage.html)
- [Gevel aan de Beursstraat](https://oudebinnenstad.nl/2021/04/02/och-arme-beursstraat/)
- [BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [PDOK-luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en
  [AHN-DSM](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, LoD 2.2](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012171966)
