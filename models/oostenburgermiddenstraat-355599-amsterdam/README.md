# Oostenburgermiddenstraat 355–599, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012253354` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123755.37, 487304.69). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.67 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 25.33 m breed en heeft 16 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oostenburgermiddenstraat-355599-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oostenburgermiddenstraat-355599-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 39.9 × 40.2 × 49.1 mm. De STL telt 7584 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oostenburgermiddenstraat-355599-amsterdam.json](oostenburgermiddenstraat-355599-amsterdam.json).
