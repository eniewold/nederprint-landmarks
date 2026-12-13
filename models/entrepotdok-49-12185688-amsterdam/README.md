# Entrepotdok 49, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012185688` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122860.87, 486854.58). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.87 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 12.52 m breed en heeft 2 lagen met 4 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-entrepotdok-49-12185688-amsterdam.mjs` genereert de GLB, het catalogusbestand en `entrepotdok-49-12185688-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 14 × 8.7 × 15 mm. De STL telt 320 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [entrepotdok-49-12185688-amsterdam.json](entrepotdok-49-12185688-amsterdam.json).
