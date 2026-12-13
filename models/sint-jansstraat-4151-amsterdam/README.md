# Sint Jansstraat 41–51, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012171797` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121567.03, 487344.99). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.21 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 5.08 m breed en heeft 3 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-sint-jansstraat-4151-amsterdam.mjs` genereert de GLB, het catalogusbestand en `sint-jansstraat-4151-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 17.6 × 15.4 × 12.8 mm. De STL telt 324 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [sint-jansstraat-4151-amsterdam.json](sint-jansstraat-4151-amsterdam.json).
