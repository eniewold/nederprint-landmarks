# Oostenburgermiddenstraat 6–122, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012252533` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123595.9, 487067.98). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.82 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 26.97 m breed en heeft 6 lagen met 9 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-oostenburgermiddenstraat-6122-amsterdam.mjs` genereert de GLB, het catalogusbestand en `oostenburgermiddenstraat-6122-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 50.7 × 53 × 26.8 mm. De STL telt 3334 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [oostenburgermiddenstraat-6122-amsterdam.json](oostenburgermiddenstraat-6122-amsterdam.json).
