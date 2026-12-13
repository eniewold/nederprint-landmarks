# Huidenstraat 3–5, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012176600` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120871.07, 486876.37). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.47 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 8.25 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-huidenstraat-35-amsterdam.mjs` genereert de GLB, het catalogusbestand en `huidenstraat-35-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 9 × 13.9 × 13.8 mm. De STL telt 540 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [huidenstraat-35-amsterdam.json](huidenstraat-35-amsterdam.json).
