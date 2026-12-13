# Molenpad 10–16, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012174767` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120666.65, 486688.63). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.42 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 25.87 m breed en heeft 2 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-molenpad-1016-amsterdam.mjs` genereert de GLB, het catalogusbestand en `molenpad-1016-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 28.4 × 33.3 × 15.1 mm. De STL telt 1828 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [molenpad-1016-amsterdam.json](molenpad-1016-amsterdam.json).
