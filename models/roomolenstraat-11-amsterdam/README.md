# Roomolenstraat 11, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012185840` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121284.19, 487943.33). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.56 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.96 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-roomolenstraat-11-amsterdam.mjs` genereert de GLB, het catalogusbestand en `roomolenstraat-11-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 7.7 × 9.6 × 15.3 mm. De STL telt 548 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [roomolenstraat-11-amsterdam.json](roomolenstraat-11-amsterdam.json).
