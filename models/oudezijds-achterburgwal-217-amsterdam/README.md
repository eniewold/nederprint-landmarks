# Oudemanhuispoort, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171179` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121564.71, 486973.44). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.47 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het grote binnenhof en de twee kleinere binnenplaatsen hebben eigen vensterreeksen. Het risaliet met fronton markeert de poort. De moderne vleugel aan de Slijkstraat heeft een gesloten plint en hoge lichtstroken. Smalle uitschieters van de dakreconstructie zijn begrensd aan de hand van de lokale hoogten. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 45 gevelvlakken uitgewerkt. Het eerste vlak is 12.21 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oudezijds-achterburgwal-217-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oudezijds-achterburgwal-217-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 112.1 × 81.7 × 23.2 mm. De STL telt 23050 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oudezijds-achterburgwal-217-amsterdam.json](oudezijds-achterburgwal-217-amsterdam.json).
