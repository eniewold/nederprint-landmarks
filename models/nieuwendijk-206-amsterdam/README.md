# Nieuwendijk 206, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168050` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121337.78, 487466.99). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +2.46 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. De gevelverdeling is geschat uit de gemeten gevelbreedte, de dakvoet en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 5.81 m breed en heeft 4 lagen met 2 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-nieuwendijk-206-amsterdam.mjs` genereert de GLB, het catalogusbestand en `nieuwendijk-206-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 25 × 7.1 × 18.3 mm. De STL telt 268 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [nieuwendijk-206-amsterdam.json](nieuwendijk-206-amsterdam.json).
