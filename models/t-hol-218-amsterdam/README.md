# 't Hol 2–18, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169080` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121308.97, 487544.59). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.89 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 17.36 m breed en heeft 5 lagen met 6 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-t-hol-218-amsterdam.mjs` genereert de GLB, het catalogusbestand en `t-hol-218-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 20 × 29 × 18.6 mm. De STL telt 1312 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [t-hol-218-amsterdam.json](t-hol-218-amsterdam.json).
