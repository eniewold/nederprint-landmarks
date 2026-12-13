# Harry Banninkstraat 1–129, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012237413` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122257.15, 487720.49). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.94 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 52.6 m breed en heeft 14 lagen met 15 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-harry-banninkstraat-1129-amsterdam.mjs` genereert de GLB, het catalogusbestand en `harry-banninkstraat-1129-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 72.8 × 78.5 × 45.4 mm. De STL telt 7406 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [harry-banninkstraat-1129-amsterdam.json](harry-banninkstraat-1129-amsterdam.json).
