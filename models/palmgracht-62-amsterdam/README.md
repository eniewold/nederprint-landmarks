# Palmgracht 62, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012172573` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120655.19, 488374.14). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.55 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 4.57 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-palmgracht-62-amsterdam.mjs` genereert de GLB, het catalogusbestand en `palmgracht-62-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 6.8 × 14.6 × 16.2 mm. De STL telt 314 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [palmgracht-62-amsterdam.json](palmgracht-62-amsterdam.json).
