# Karthuizersstraat 10, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012173426` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (120578.12, 488019.21). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.22 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 1 gevelvlakken uitgewerkt. Het eerste vlak is 3.95 m breed en heeft 4 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. De geveltop is vereenvoudigd als halsgevel. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-karthuizersstraat-10-amsterdam.mjs` genereert de GLB, het catalogusbestand en `karthuizersstraat-10-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 5.7 × 12 × 17.4 mm. De STL telt 296 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [karthuizersstraat-10-amsterdam.json](karthuizersstraat-10-amsterdam.json).
