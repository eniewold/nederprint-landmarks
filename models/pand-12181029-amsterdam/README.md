# Hortus · oostelijke kas, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181029` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122362.49, 486641.36). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.05 m.

## Model

Het dak en de gevelvlakken volgen PDOK. De glasvlakken langs de nok zijn in traveeën verdeeld. De lage zijwanden en beide kopgevels hebben een eigen reeks nissen. De glaskap is op printschaal als gesloten volume weergegeven. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 6.28 m breed en heeft één laag met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181029-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181029-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 12.6 × 15.2 × 4.2 mm. De STL telt 476 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Kadaster, 3D Basisvoorziening, 3D Tiles Gebouwen (PDOK), CC BY 4.0, https://creativecommons.org/licenses/by/4.0/. Dakgeometrie bewerkt en gevels gereconstrueerd. De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181029-amsterdam.json](pand-12181029-amsterdam.json).
