# Sint Jacobsstraat 19, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180245` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121465.91, 487739.02). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.89 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 4.14 m breed en heeft 2 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-jacobsstraat-19-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-jacobsstraat-19-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 5.1 × 13.8 × 11 mm. De STL telt 330 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-jacobsstraat-19-amsterdam.json](sint-jacobsstraat-19-amsterdam.json).
