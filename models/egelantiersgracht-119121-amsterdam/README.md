# Egelantiersgracht 119–121, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012169900` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120493.78, 487628.51). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.57 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 7.46 m breed en heeft 2 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-egelantiersgracht-119121-amsterdam.mjs` genereert de GLB, het catalogusbestand en `egelantiersgracht-119121-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 8.9 × 9.4 × 11.7 mm. De STL telt 334 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [egelantiersgracht-119121-amsterdam.json](egelantiersgracht-119121-amsterdam.json).
