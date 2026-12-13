# Voetboogstraat 1–5, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167926` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121188.18, 486858.49). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.84 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 21.29 m breed en heeft 4 lagen met 10 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-voetboogstraat-15-amsterdam.mjs` genereert de GLB, het catalogusbestand en `voetboogstraat-15-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 41.5 × 42.6 × 23.8 mm. De STL telt 2954 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [voetboogstraat-15-amsterdam.json](voetboogstraat-15-amsterdam.json).
