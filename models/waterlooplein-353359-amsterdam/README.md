# Waterlooplein 353–359, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012182270` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121966.48, 486634.35). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.65 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 3.82 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-waterlooplein-353359-amsterdam.mjs` genereert de GLB, het catalogusbestand en `waterlooplein-353359-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7.5 × 14.5 × 15.7 mm. De STL telt 230 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [waterlooplein-353359-amsterdam.json](waterlooplein-353359-amsterdam.json).
