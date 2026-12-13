# Hirschgebouw, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165488` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120619.32, 486278.55). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.76 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De hoek aan het Leidseplein is bekroond met een afzonderlijk gemodelleerde koepel, tamboer en lantaarn. Een booggalerij draagt de bovenbouw met brede vensters en een dubbele kroonlijst. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 49.68 m breed en heeft 4 lagen met 12 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-leidseplein-2331-amsterdam.mjs` genereert de GLB, het catalogusbestand en `leidseplein-2331-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 74.1 × 71.5 × 39.8 mm. De STL telt 7480 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [leidseplein-2331-amsterdam.json](leidseplein-2331-amsterdam.json).
