# Nieuwe Spiegelstraat 60, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012177105` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121018.19, 486276.35). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.16 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 3.79 m breed en heeft 2 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwe-spiegelstraat-60-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwe-spiegelstraat-60-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 21.9 × 17.7 × 10.6 mm. De STL telt 236 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwe-spiegelstraat-60-amsterdam.json](nieuwe-spiegelstraat-60-amsterdam.json).
