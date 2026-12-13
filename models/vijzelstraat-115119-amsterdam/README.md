# Vijzelstraat 115–119, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180192` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121296.5, 486209.7). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.54 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 12.18 m breed en heeft 6 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-vijzelstraat-115119-amsterdam.mjs` genereert de GLB, het catalogusbestand en `vijzelstraat-115119-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 37.7 × 20.8 × 21.5 mm. De STL telt 1208 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [vijzelstraat-115119-amsterdam.json](vijzelstraat-115119-amsterdam.json).
