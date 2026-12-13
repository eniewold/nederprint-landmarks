# Alexanderkade 64, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169163` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123307.54, 486354.83). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.70 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De lange buitenwanden en kortere kopgevels hebben eigen raamreeksen. De opbouw volgt de gemeten hoogte per geveldeel. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 20 gevelvlakken uitgewerkt. Het eerste vlak is 44.13 m breed en heeft 3 lagen met 17 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-alexanderkade-64-amsterdam.mjs` genereert de GLB, het catalogusbestand en `alexanderkade-64-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 42 × 42 × 18.5 mm. De STL telt 7128 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [alexanderkade-64-amsterdam.json](alexanderkade-64-amsterdam.json).
