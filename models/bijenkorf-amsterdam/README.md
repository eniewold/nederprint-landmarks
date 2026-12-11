# De Bijenkorf (Amsterdam)

Het warenhuis aan Dam 1, geopend in 1914, met de latere bouwdelen binnen
hetzelfde BAG-pand. Het is rijksmonument 518426. Het model vervangt
`NL.IMBAG.Pand.0363100012168052`. De aangrenzende parkeergarage is een
zelfstandig BAG-pand en blijft zichtbaar als PDOK-model.

## Bestanden en plaatsing

- `bijenkorf-amsterdam.glb` bevat één gesloten gebouwonderdeel, in meters
  met Y omhoog.
- `bijenkorf-amsterdam.json` plaatst de hoek Dam–Damrak op RD
  `[121386.49, 487384.63]`. Lokaal wijst +X naar de Warmoesstraat en +Y
  naar het Beursplein. Nulpunt in Z is straatniveau, circa NAP +1,30 m.
  Vier terreinsamples op Dam en Damrak geven 44,12 tot 44,66 m
  ellipsoïdische hoogte. De laagste is de terugvalhoogte in de catalogus.
- `bijenkorf-amsterdam-1-1000.stl` is de losse print in millimeters,
  circa 40,3 × 113,0 × 45,6 mm, met de onderkant op Z = 0.

Genereer de bestanden met `node scripts/generate-bijenkorf-amsterdam.mjs`.

## Bouw en bronnen

PDOK BAG en BGT geven de rooilijn, inclusief de sprongen in het
warenhuis aan de achterzijde. De hoofdoriëntatie volgt de lange
middenkap en de gevel aan het Damrak. De historische Damrakgevel is
111,68 m lang en de gevel aan de Dam is 26,76 m breed.

- **Dam en Damrak.** Het hoekpaviljoen heeft een geknikt schilddak met
  luchtkanalen, dakkapellen, gebogen frontons met oculi en gekoppelde
  vensters. De lagere gevelvleugels delen het ritme van de pilasters en
  kroonlijst. De drie ingangen liggen onder het centrale fronton.
- **Damrak en Beursplein.** Het noordelijke paviljoen heeft zijn eigen
  dakmaten en vensterassen. De vierkante middentoren heeft blinde
  galmnissen en een ronde koepel. De koepel bereikt 45,05 m boven
  straatniveau in het 0,5 m AHN-raster. Fijne ornamenten en vlaggenmasten
  zijn weggelaten.
- **Beursplein en Warmoesstraat.** De jongere aansluiting, de
  lichtstraten boven de achterzijde en de lage technische opbouwen
  volgen het AHN-DSM en de luchtfoto. De glazen daken zijn als gesloten
  dakvlakken gemodelleerd.
- **Warmoesstraat en Dam.** De verspringende voetafdruk en de
  aansluitende dak- en gevelhoogtes zijn gemeten. De achtergevelvensters,
  dakkoekoeken, dakkapellen en de profilering van de lijsten zijn in
  maat en onderverdeling vereenvoudigd voor schaal 1:1000.

De gevelindeling is afgeleid uit architectuurfoto's en het
monumentenregister. Kleine beelddetails, opschriften, roeden en
hekwerk ontbreken. Er is geen interieur gemodelleerd.

## Controle

- Eén gesloten manifold met status `NoError`, 12.458 driehoeken en geen
  vrijliggende neerwaartse vlakken steiler dan 45°.
- Op 15.993 geldige AHN-punten binnen het gebouw is de mediane absolute
  hoogteafwijking 0,84 m. Locaties met afwijkende opstanden en glaskappen
  hebben de grootste verschillen.
- De GLB is vanuit vier hoeken met three.js vergeleken met de echte
  PDOK-gebouwtegel. De plaatsingstest controleert het BAG-nummer, de
  ligging van de koepeltoren en de overhang. De kaart-API serveert de GLB.
- Preview en 3MF op 1:1000 zijn gegenereerd met echt PDOK-terrein,
  met de landmarkoptie aan en uit.

## Referenties

- [Rijksmonumentenregister, monument 518426](https://monumentenregister.cultureelerfgoed.nl/monumenten/518426)
- [Amsterdam Monumentenstad, De Bijenkorf](https://www.amsterdam-monumentenstad.nl/database/grachtenboek_objecten.php?id=6847)
- [De Bijenkorf, bouwfases in Amsterdam](https://www.cultureelerfgoeddebijenkorf.nl/architectuur/bouwfasesamsterdam)
- [Amsterdam op de kaart, beeldarchief Dam 1](https://www.amsterdamopdekaart.nl/1850-1940/Dam/De_Bijenkorf)
- [Wikimedia Commons, Bijenkorf Amsterdam](https://commons.wikimedia.org/wiki/Category:Bijenkorf_Amsterdam)
- [PDOK BAG](https://service.pdok.nl/lv/bag/wfs/v2_0), [BGT](https://api.pdok.nl/lv/bgt/ogc/v1/collections/pand),
  [luchtfoto](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0) en [AHN](https://service.pdok.nl/rws/ahn/wcs/v1_0)
- [3D BAG, pand 0363100012168052](https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012168052)
