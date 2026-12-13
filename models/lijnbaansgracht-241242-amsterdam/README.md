# Lijnbaansgracht 241–242, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168737` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120607.07, 486435.2). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.76 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 4 gevelvlakken uitgewerkt. Het eerste vlak is 3.44 m breed en heeft 6 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-lijnbaansgracht-241242-amsterdam.mjs` genereert de GLB, het catalogusbestand en `lijnbaansgracht-241242-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 46.8 × 33.2 × 23.3 mm. De STL telt 2656 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [lijnbaansgracht-241242-amsterdam.json](lijnbaansgracht-241242-amsterdam.json).
