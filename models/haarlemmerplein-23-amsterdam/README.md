# Haarlemmerplein 23, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012176890` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120689.44, 488600.08). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.81 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 7.22 m breed en heeft 3 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-haarlemmerplein-23-amsterdam.mjs` genereert de GLB, het catalogusbestand en `haarlemmerplein-23-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 26 × 26 × 16 mm. De STL telt 1068 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [haarlemmerplein-23-amsterdam.json](haarlemmerplein-23-amsterdam.json).
