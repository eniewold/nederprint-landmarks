# Funenpark 590–599, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170575` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123856.34, 486777.32). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.96 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 10 gevelvlakken uitgewerkt. Het eerste vlak is 25.4 m breed en heeft 2 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-funenpark-590599-amsterdam.mjs` genereert de GLB, het catalogusbestand en `funenpark-590599-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 30.4 × 28.6 × 10.3 mm. De STL telt 2170 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [funenpark-590599-amsterdam.json](funenpark-590599-amsterdam.json).
