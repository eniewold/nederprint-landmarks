# Anjeliersstraat 39–59, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012173488` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120771.59, 487894.3). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.63 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 9.55 m breed en heeft 3 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. De bovengrondse dakcontour kan afwijken van de juridische pandgrens. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-anjeliersstraat-3959-amsterdam.mjs` genereert de GLB, het catalogusbestand en `anjeliersstraat-3959-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 18.9 × 28.1 × 14.3 mm. De STL telt 1356 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [anjeliersstraat-3959-amsterdam.json](anjeliersstraat-3959-amsterdam.json).
