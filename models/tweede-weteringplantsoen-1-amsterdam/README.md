# Tweede Weteringplantsoen 1, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168123` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121345.31, 485835.43). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.29 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 7.12 m breed en heeft 5 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-tweede-weteringplantsoen-1-amsterdam.mjs` genereert de GLB, het catalogusbestand en `tweede-weteringplantsoen-1-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 15 × 8.5 × 17.7 mm. De STL telt 1210 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [tweede-weteringplantsoen-1-amsterdam.json](tweede-weteringplantsoen-1-amsterdam.json).
