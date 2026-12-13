# Hoogte Kadijk 194–204, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180502` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123040.73, 486808.2). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.32 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 11.08 m breed en heeft 4 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-hoogte-kadijk-194204-amsterdam.mjs` genereert de GLB, het catalogusbestand en `hoogte-kadijk-194204-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 15.9 × 16.5 × 12.1 mm. De STL telt 812 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [hoogte-kadijk-194204-amsterdam.json](hoogte-kadijk-194204-amsterdam.json).
