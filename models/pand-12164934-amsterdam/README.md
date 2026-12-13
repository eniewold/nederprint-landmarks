# Pand 12164934, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012164934` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123025.79, 487495.08). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.43 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 15 gevelvlakken uitgewerkt. Het eerste vlak is 16.7 m breed en heeft 1 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-pand-12164934-amsterdam.mjs` genereert de GLB, het catalogusbestand en `pand-12164934-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 79.9 × 75.7 × 15.7 mm. De STL telt 3404 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [pand-12164934-amsterdam.json](pand-12164934-amsterdam.json).
