# Alexanderkade 153–177, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169094` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123514.46, 486567.1). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.39 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De verspringende bouwdelen rond het hof zijn per gevelvlak ingedeeld. Hoeken en doorlopende gevels volgen de eigen verdiepinghoogten. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 13 gevelvlakken uitgewerkt. Het eerste vlak is 50.28 m breed en heeft 4 lagen met 16 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-alexanderkade-153177-amsterdam.mjs` genereert de GLB, het catalogusbestand en `alexanderkade-153177-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 54.7 × 46.7 × 23.8 mm. De STL telt 7820 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [alexanderkade-153177-amsterdam.json](alexanderkade-153177-amsterdam.json).
