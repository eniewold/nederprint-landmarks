# Plantage Parklaan 10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181371` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122472.23, 486713.91). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.71 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De raamassen volgen de huizenrij, met een afzonderlijk geplaatste entree en verdiepinglijsten. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 4.82 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-parklaan-10-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-parklaan-10-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 12.5 × 11.7 × 16.5 mm. De STL telt 998 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-parklaan-10-amsterdam.json](plantage-parklaan-10-amsterdam.json).
