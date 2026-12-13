# Dijkstraat 4–20, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012186295` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121890.86, 487197.96). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.68 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 13.74 m breed en heeft 5 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-dijkstraat-420-amsterdam.mjs` genereert de GLB, het catalogusbestand en `dijkstraat-420-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 23 × 36.2 × 18 mm. De STL telt 1240 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [dijkstraat-420-amsterdam.json](dijkstraat-420-amsterdam.json).
