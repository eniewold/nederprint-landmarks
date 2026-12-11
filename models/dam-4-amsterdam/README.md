# Dam 4 (Magazijn Nederland), Amsterdam

Het voormalige Magazijn Nederland aan Dam 2B–4A werd in 1886 naar
ontwerp van Willem Langhout gebouwd voor Van Gend & Loos en de firma
Kattenburg. Het gemeentelijk monument 210011 staat op de hoek van
de Dam en de Nieuwendijk. Het model volgt de gerestaureerde winkelgevel.

## Bestanden en plaatsing

- `dam-4-amsterdam.glb` bevat één gesloten gebouwonderdeel in meters
  met Y omhoog.
- `dam-4-amsterdam.json` plaatst het begin van de Damgevel op RD
  `[121319.491, 487404.480]`. +X loopt langs de Dam naar De Bisschop
  en +Y wijst naar de achterkant. Z = 0 ligt circa op NAP +2,06 m.
  Vier PDOK-terreinpunten op de Dam liggen tussen 44,89 en 45,13 m
  ellipsoïdische hoogte.
- `dam-4-amsterdam-1-1000.stl` is de losse print in millimeters, circa
  25,4 × 21,0 × 25,6 mm, met de voet op Z = 0.

Genereer de bestanden met `node scripts/generate-dam-4-amsterdam.mjs`.

## Geometrie

Het landmark vervangt BAG-pand `NL.IMBAG.Pand.0363100012167972`.
De Bisschop blijft een afzonderlijk landmark met zijn eigen BAG-nummer.
De twee modellen raken elkaar in een dunne zone bij de gedeelde muur,
waar de vereenvoudigde rooilijnen elkaar kruisen. De BAG- en
BGT-contouren, de luchtfoto, 3D BAG en het AHN-DSM bepalen de
buitenmaten, het mansardedak en de verdiepte lichtschacht.

- **Damzijde.** Grote winkelbogen, de bovenvensters, de pilasters,
  de doorlopende kroonlijst en twee dakkapellen met frontons.
- **Nieuwendijk.** De gevelbanden en bogen lopen om de afgeschuinde
  hoek. Boven de hoekerker staat de achtkante lantaarn.
- **Achterzijde.** De verspringende daken en bouwmuren volgen de
  meetgegevens. De ramen zijn schematisch uitgewerkt.

Fijne ornamenten zijn teruggebracht tot reliëf. De winkelbelettering
en raampatronen zijn op schaal 1:1000 weggelaten.

## Controle

- Eén gesloten manifold met 10.944 driehoeken. Het model voldoet aan
  de printgrens van 45 graden voor vrijliggende neerwaartse vlakken.
- Op 1.375 geldige AHN-monsterpunten binnen de BAG-contour is de mediane
  absolute hoogteafwijking 0,17 m. Circa 90% valt binnen 2 m.
- De GLB is vanuit vier hoeken naast het PDOK-pand bekeken.
  De plaatsingstest controleert het BAG-nummer, de hoogte en ligging
  van de hoektoren en de aansluiting op De Bisschop.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit. De lokale kaart-API serveert de GLB.

## Referenties

- [Amsterdam op de kaart, Dam 2B–4A](https://amsterdamopdekaart.nl/1850-1940/Dam/2B-4A)
- [Amsterdam Monumentenstad, Dam 2B–4A](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=7040)
- [Rappange & Partners, Retail Dam Amsterdam](https://www.rappange.nl/projecten/retail-dam-amsterdam/)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012167972](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012167972)
