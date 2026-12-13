# Sint Pieterspoortsteeg 33, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180141` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121456.42, 487172.87). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.04 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 6.07 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-pieterspoortsteeg-33-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-pieterspoortsteeg-33-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 8.7 × 12.4 × 13.8 mm. De STL telt 340 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-pieterspoortsteeg-33-amsterdam.json](sint-pieterspoortsteeg-33-amsterdam.json).
