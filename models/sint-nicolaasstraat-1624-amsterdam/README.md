# Sint Nicolaasstraat 16–24, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168267` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121363.48, 487584.44). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.67 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 7.2 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-nicolaasstraat-1624-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-nicolaasstraat-1624-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 33.4 × 24.4 × 15.8 mm. De STL telt 1638 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-nicolaasstraat-1624-amsterdam.json](sint-nicolaasstraat-1624-amsterdam.json).
