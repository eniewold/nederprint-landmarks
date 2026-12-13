# Plantage Parklaan 20, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181517` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122479.26, 486804.6). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.06 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 21.0 m breed en heeft 1 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-plantage-parklaan-20-amsterdam.mjs` genereert de GLB, het catalogusbestand en `plantage-parklaan-20-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 29.9 × 30.5 × 4.1 mm. De STL telt 1794 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [plantage-parklaan-20-amsterdam.json](plantage-parklaan-20-amsterdam.json).
