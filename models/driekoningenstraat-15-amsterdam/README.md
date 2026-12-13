# Driekoningenstraat 15, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012167639` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120996.25, 487452.21). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.69 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.42 m breed en heeft 3 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-driekoningenstraat-15-amsterdam.mjs` genereert de GLB, het catalogusbestand en `driekoningenstraat-15-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 6.6 × 12.5 × 14.9 mm. De STL telt 372 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [driekoningenstraat-15-amsterdam.json](driekoningenstraat-15-amsterdam.json).
