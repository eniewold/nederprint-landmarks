# Oudekerksplein 8, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171329` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121720.45, 487541.17). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.13 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 15 gevelvlakken uitgewerkt. Het eerste vlak is 6.44 m breed en heeft 2 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oudekerksplein-8-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oudekerksplein-8-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 35.6 × 25.9 × 9.3 mm. De STL telt 1392 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oudekerksplein-8-amsterdam.json](oudekerksplein-8-amsterdam.json).
