# Westerdok 606–808, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012186003` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121307.64, 488797.89). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.34 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 10 gevelvlakken uitgewerkt. Het eerste vlak is 113.97 m breed en heeft 7 lagen met 30 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-westerdok-606808-amsterdam.mjs` genereert de GLB, het catalogusbestand en `westerdok-606808-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 85.1 × 120.4 × 38.5 mm. De STL telt 16012 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [westerdok-606808-amsterdam.json](westerdok-606808-amsterdam.json).
