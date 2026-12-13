# Hortus · smalle middenkas, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170494` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122357.07, 486644.52). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.04 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 3.36 m breed en heeft één laag met één raamas. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12170494-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12170494-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 9.9 × 13.9 × 3.4 mm. De STL telt 408 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12170494-amsterdam.json](pand-12170494-amsterdam.json).
