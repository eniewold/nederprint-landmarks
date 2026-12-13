# Jodenbreestraat 94, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182520` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121963.34, 486897.05). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.04 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.52 m breed en heeft 7 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-jodenbreestraat-94-12182520-amsterdam.mjs` genereert de GLB, het catalogusbestand en `jodenbreestraat-94-12182520-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 11 × 13.5 × 24.5 mm. De STL telt 686 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [jodenbreestraat-94-12182520-amsterdam.json](jodenbreestraat-94-12182520-amsterdam.json).
