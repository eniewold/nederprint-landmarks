# Pand 12181415, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012181415` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122556.46, 486810.58). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.07 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 4.0 m breed en heeft 1 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12181415-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12181415-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 3.9 × 4.6 × 3.4 mm. De STL telt 28 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12181415-amsterdam.json](pand-12181415-amsterdam.json).
