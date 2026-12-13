# Roetersstraat 25–41, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170472` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122596.25, 486144.53). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.75 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 40.04 m breed en heeft 8 lagen met 14 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-roetersstraat-2541-amsterdam.mjs` genereert de GLB, het catalogusbestand en `roetersstraat-2541-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 28.9 × 43.4 × 27.3 mm. De STL telt 2724 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [roetersstraat-2541-amsterdam.json](roetersstraat-2541-amsterdam.json).
