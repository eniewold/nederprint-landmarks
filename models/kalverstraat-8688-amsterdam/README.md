# Kalverstraat 86–88, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175715` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121235.6, 487074.9). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.48 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De pui en de hogere verdiepingen hebben een eigen maatvoering. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 14.29 m breed en heeft 2 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kalverstraat-8688-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kalverstraat-8688-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 22.3 × 16.1 × 14.3 mm. De STL telt 1270 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kalverstraat-8688-amsterdam.json](kalverstraat-8688-amsterdam.json).
