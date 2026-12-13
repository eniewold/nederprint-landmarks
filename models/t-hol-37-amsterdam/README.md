# 't Hol 3–7, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169215` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121351.55, 487516.24). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.27 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 20.73 m breed en heeft 3 lagen met 7 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-t-hol-37-amsterdam.mjs` genereert de GLB, het catalogusbestand en `t-hol-37-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 71.5 × 46.6 × 21.3 mm. De STL telt 1070 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [t-hol-37-amsterdam.json](t-hol-37-amsterdam.json).
