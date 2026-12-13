# Keerpunt 2–26, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012175934` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121127.47, 488617.05). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.09 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 5 gevelvlakken uitgewerkt. Het eerste vlak is 7.8 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als tuitgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-keerpunt-226-amsterdam.mjs` genereert de GLB, het catalogusbestand en `keerpunt-226-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 25.3 × 20.1 × 17.5 mm. De STL telt 2104 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [keerpunt-226-amsterdam.json](keerpunt-226-amsterdam.json).
