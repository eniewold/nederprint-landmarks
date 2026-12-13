# Plantage Parklaan 1, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012247448` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122389.49, 486615.81). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.79 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 6.41 m breed en heeft één laag met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-parklaan-1-12247448-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-parklaan-1-12247448-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 8.8 × 8.8 × 3.9 mm. De STL telt 312 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-parklaan-1-12247448-amsterdam.json](plantage-parklaan-1-12247448-amsterdam.json).
