# Boomstraat 86–88, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012173583` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120699.27, 488030.66). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.58 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 8.58 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-boomstraat-8688-amsterdam.mjs` genereert de GLB, het catalogusbestand en `boomstraat-8688-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 13 × 16.7 × 15.5 mm. De STL telt 702 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [boomstraat-8688-amsterdam.json](boomstraat-8688-amsterdam.json).
