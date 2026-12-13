# Haarlemmerstraat 106–108, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012179735` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121201.23, 488222.18). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.47 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 6.8 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmerstraat-106108-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmerstraat-106108-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 17.3 × 19.5 × 15.6 mm. De STL telt 374 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmerstraat-106108-amsterdam.json](haarlemmerstraat-106108-amsterdam.json).
