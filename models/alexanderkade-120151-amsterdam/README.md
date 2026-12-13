# Ir. Jakoba Mulderplein 40–138, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165821` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123442.08, 486492.41). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.81 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het blok rond het binnenhof is opgebouwd uit een lange straatwand, kortere koppen en hogere volumes aan de kade. De raamstroken volgen de verspringende verdiepingshoogten aan de binnen- en buitenzijde. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 57 gevelvlakken uitgewerkt. Het eerste vlak is 88.08 m breed en heeft 4 lagen met 27 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels.

## Weggelaten en vereenvoudigd

De gevelritmes en de hoogten van de openingen zijn benaderingen op 1:1000. Delen die achter andere panden of bomen liggen, volgen de zichtbare delen en de dakvoet. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-alexanderkade-120151-amsterdam.mjs` genereert de GLB, het catalogusbestand en `alexanderkade-120151-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 100.5 × 103.1 × 27 mm. De STL telt 15142 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [alexanderkade-120151-amsterdam.json](alexanderkade-120151-amsterdam.json).
