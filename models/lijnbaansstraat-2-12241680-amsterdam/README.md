# Lijnbaansstraat 2, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012241680` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120448.36, 487009.31). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.66 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 6.61 m breed en heeft 2 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-lijnbaansstraat-2-12241680-amsterdam.mjs` genereert de GLB, het catalogusbestand en `lijnbaansstraat-2-12241680-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 10 × 12.2 × 7.4 mm. De STL telt 180 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [lijnbaansstraat-2-12241680-amsterdam.json](lijnbaansstraat-2-12241680-amsterdam.json).
