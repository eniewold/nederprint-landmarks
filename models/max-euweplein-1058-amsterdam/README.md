# Max Euweplein 10–58, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168688` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120654.03, 486201.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.45 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 7 gevelvlakken uitgewerkt. Het eerste vlak is 17.33 m breed en heeft 4 lagen met 8 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-max-euweplein-1058-amsterdam.mjs` genereert de GLB, het catalogusbestand en `max-euweplein-1058-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 73.4 × 68.1 × 18.4 mm. De STL telt 4838 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [max-euweplein-1058-amsterdam.json](max-euweplein-1058-amsterdam.json).
