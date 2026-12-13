# Sarphatistraat 720–730, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180766` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123513.31, 486623.31). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.17 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De verspringende bouwdelen rond het hof zijn per gevelvlak ingedeeld. Hoeken en doorlopende gevels volgen de eigen verdiepinghoogten. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 22.32 m breed en heeft 2 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sarphatistraat-720730-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sarphatistraat-720730-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 34.2 × 26.9 × 12.1 mm. De STL telt 1312 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sarphatistraat-720730-amsterdam.json](sarphatistraat-720730-amsterdam.json).
