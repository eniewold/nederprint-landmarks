# Valckenierstraat 59, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012165552` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122653.77, 486180.05). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.28 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 3 gevelvlakken uitgewerkt. Het eerste vlak is 6.43 m breed en heeft 2 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-valckenierstraat-59-amsterdam.mjs` genereert de GLB, het catalogusbestand en `valckenierstraat-59-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 107.4 × 67.3 × 50.1 mm. De STL telt 706 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [valckenierstraat-59-amsterdam.json](valckenierstraat-59-amsterdam.json).
