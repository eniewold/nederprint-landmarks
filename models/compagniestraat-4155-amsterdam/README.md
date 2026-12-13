# Compagniestraat 41–55, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012180783` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (123486.73, 486961.67). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.17 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 13.87 m breed en heeft 4 lagen met 5 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-compagniestraat-4155-amsterdam.mjs` genereert de GLB, het catalogusbestand en `compagniestraat-4155-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 18.4 × 18.2 × 12 mm. De STL telt 684 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [compagniestraat-4155-amsterdam.json](compagniestraat-4155-amsterdam.json).
