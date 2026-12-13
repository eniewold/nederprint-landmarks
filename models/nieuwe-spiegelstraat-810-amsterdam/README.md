# Nieuwe Spiegelstraat 8–10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165046` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121113.72, 486446.97). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.77 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 24.43 m breed en heeft 3 lagen met 11 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-spiegelstraat-810-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-spiegelstraat-810-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 34.3 × 27.3 × 16 mm. De STL telt 2072 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-spiegelstraat-810-amsterdam.json](nieuwe-spiegelstraat-810-amsterdam.json).
