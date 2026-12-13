# Nieuwendijk 188, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012252714` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121372.28, 487534.84). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.20 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 11.95 m breed en heeft 5 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwendijk-188-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwendijk-188-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 49.9 × 15.6 × 18.5 mm. De STL telt 714 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwendijk-188-amsterdam.json](nieuwendijk-188-amsterdam.json).
