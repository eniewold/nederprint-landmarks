# Taksteeg 10–22, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012168195` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (121228.53, 486945.02). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +1.39 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 2 gevelvlakken uitgewerkt. Het eerste vlak is 9.32 m breed en heeft 4 lagen met 3 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-taksteeg-1022-amsterdam.mjs` genereert de GLB, het catalogusbestand en `taksteeg-1022-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 28.6 × 19.3 × 16.2 mm. De STL telt 722 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [taksteeg-1022-amsterdam.json](taksteeg-1022-amsterdam.json).
