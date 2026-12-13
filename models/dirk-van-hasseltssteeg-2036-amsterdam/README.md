# Dirk van Hasseltssteeg 20–36, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012179319` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121419.43, 487670.65). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.86 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 15.6 m breed en heeft 3 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-dirk-van-hasseltssteeg-2036-amsterdam.mjs` genereert de GLB, het catalogusbestand en `dirk-van-hasseltssteeg-2036-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 27.2 × 19.5 × 15.5 mm. De STL telt 1128 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [dirk-van-hasseltssteeg-2036-amsterdam.json](dirk-van-hasseltssteeg-2036-amsterdam.json).
