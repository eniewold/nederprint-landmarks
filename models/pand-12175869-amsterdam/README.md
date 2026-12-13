# Pand 12175869, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175869` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121105.82, 488571.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.72 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 3.65 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12175869-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12175869-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 4 × 3.9 × 3.4 mm. De STL telt 68 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12175869-amsterdam.json](pand-12175869-amsterdam.json).
