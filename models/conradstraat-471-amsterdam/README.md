# Conradstraat 471, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170788` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123953.78, 487209.42). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.82 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 39.11 m breed en heeft 1 lagen met 18 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-conradstraat-471-amsterdam.mjs` genereert de GLB, het catalogusbestand en `conradstraat-471-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 35.5 × 34.9 × 7.4 mm. De STL telt 886 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [conradstraat-471-amsterdam.json](conradstraat-471-amsterdam.json).
