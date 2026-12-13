# Kleine Wittenburgerstraat 201, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180557` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123297.35, 487168.07). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.07 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 14.2 m breed en heeft 2 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-kleine-wittenburgerstraat-201-amsterdam.mjs` genereert de GLB, het catalogusbestand en `kleine-wittenburgerstraat-201-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 30.5 × 26.3 × 9.3 mm. De STL telt 938 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [kleine-wittenburgerstraat-201-amsterdam.json](kleine-wittenburgerstraat-201-amsterdam.json).
