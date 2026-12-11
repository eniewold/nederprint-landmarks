# Hotel Krasnapolsky aan de Dam (Amsterdam)

Het hotelcomplex van Dam 9 ligt tussen de Dam, de Warmoesstraat, de
Damstraat, de Sint Jansstraat en de Oudezijds Voorburgwal. Het model
vervangt BAG-pand `NL.IMBAG.Pand.0363100012165293`. Het complex bevat
onder meer het negentiende-eeuwse hotel-café-restaurant en de Wintertuin
van G.B. Salm uit 1879–1880.

## Bestanden en plaatsing

- `hotel-krasnapolsky-amsterdam.glb` bevat één gesloten gebouwonderdeel
  in meters met Y omhoog.
- `hotel-krasnapolsky-amsterdam.json` plaatst het noordelijke begin
  van de hoofdgevel op RD `[121443.07, 487331.52]`. Lokaal volgt +X
  de Dam richting Damstraat en +Y wijst het complex in. Z = 0 ligt
  ongeveer op NAP +2,08 m. De vier PDOK-terreinpunten bij de Dam en de
  Damstraat liggen tussen 44,91 en 44,95 m ellipsoïdische hoogte.
- `hotel-krasnapolsky-amsterdam-1-1000.stl` is de losse print in
  millimeters, circa 112,0 × 124,2 × 27,2 mm, met de voet op Z = 0.

Genereer de bestanden met
`node scripts/generate-hotel-krasnapolsky-amsterdam.mjs`.

## Geometrie

- **Damzijde.** Vijf hoofdtraveeën met vensterdrielingen, lage balkons,
  de entree met luifel en een doorlopende kroonlijst.
- **Warmoesstraat en Wintertuin.** De gevel heeft een reeks gemodelleerde
  boogopeningen. De Wintertuin is herkenbaar aan de lage langskap met
  dwarsroeden in reliëf. De aansluiting op de hotelvleugels volgt de
  luchtfoto.
- **Achtervleugels.** Lagere delen houden het binnenhof zichtbaar.
  De afzonderlijke vleugels, dakterrassen en afgeronde dakopbouwen
  volgen BAG, BGT, luchtfoto en het 0,5 m AHN-DSM.

De kap is als gesloten printvolume uitgevoerd. Het interieur, de
transparantie van het glas, de vrijstaande dakletters, vlaggen en fijne
balustrades zijn op schaal 1:1000 weggelaten of vereenvoudigd.

## Controle

- Eén gesloten manifold met 8.240 driehoeken. Het model voldoet aan
  de 45-gradengrens voor vrijliggende neerwaartse vlakken.
- Op 29.813 geldige AHN-monsterpunten binnen de BAG-contour is de
  mediane absolute hoogteafwijking 0,35 m. Circa 70% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken. De
  plaatsingstest controleert het BAG-nummer, de Damhoek, het vrije
  binnenhof en de hoogte van de kap van de Wintertuin.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein en
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Rijksmonumentenregister, Wintertuin](https://monumentenregister.cultureelerfgoed.nl/monumenten/518313)
- [Rijksmonumentenregister, hotel-café-restaurant](https://monumentenregister.cultureelerfgoed.nl/monumenten/518312)
- [Amsterdam Monumentenstad, Damgevel](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=10334)
- [Amsterdam Monumentenstad, Warmoesstraatgevel](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6787)
- [Wikimedia Commons, gevel aan de Dam](https://commons.wikimedia.org/wiki/File:Hotel_Krasnapolsky_Amsterdam_2018.jpg)
- [Foto boven de Damgevel en de daken](https://www.travoh.com/stays/anantara-grand-hotel-krasnapolsky-amsterdam-netherlands/attachment/109-anantara-grand-hotel-krasnapolsky-amsterdam-netherlands-aerial-view/)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012165293](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012165293)
