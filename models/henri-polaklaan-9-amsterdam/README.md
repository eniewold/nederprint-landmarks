# De Burcht, Amsterdam

Dit model vervangt `NL.IMBAG.Pand.0363100012170603` in stadsdeel Centrum. Het lokale nulpunt ligt op RD (122560.95, 486794.88). X wijst naar het oosten en Y naar het noorden. De plaatsing gebruikt grondmetingen van de 3D Basisvoorziening, met een lokaal peil van circa NAP +0.34 m.

## Model

Het dak en de gevelvlakken volgen 3DBAG. Bij de Burcht zijn de hoekopbouw, de diepe toegangspoort, de zwaar gelede vakken van de voorgevel en de borstwering apart uitgewerkt. Het gemeentelijke straatbeeld is als referentie gebruikt. Bij onvoldoende zicht of contrast is de raamverdeling geschat uit de gevelmaten en het bouwjaar. Er zijn 6 gevelvlakken uitgewerkt. Het eerste vlak is 6.34 m breed en heeft 2 lagen met 1 raamassen. De ramen zijn blinde nissen met afgeschuinde bovendorpels. Fijne roeden, ornamenten en andere details onder de printmaat zijn weggelaten.

## Controle

`node scripts/generate-henri-polaklaan-9-amsterdam.mjs` genereert de GLB, het catalogusbestand en `henri-polaklaan-9-amsterdam-1-1000.stl` zonder netwerkverzoeken. Het model meet op 1:1000 circa 29 × 32.8 × 27.2 mm. De STL telt 2406 driehoeken. De twee exports zijn vergeleken op reproduceerbaarheid en gecontroleerd op gesloten randen en overhang. Manifold geeft `NoError`.

## Bronnen

Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). De BAG, de PDOK-luchtfoto en het AHN zijn gebruikt voor de ruimtelijke controle. De specifieke bronlinks staan in [henri-polaklaan-9-amsterdam.json](henri-polaklaan-9-amsterdam.json).
